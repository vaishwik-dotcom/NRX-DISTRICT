import { NextResponse } from "next/server";
import crypto from "crypto";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { validateRegistrationInput } from "@/lib/registration";
import { dispatchFoundingAccessNotifications } from "@/lib/notifications";

// Fast in-process burst guard (complements the serverless Postgres rate-limit RPC)
const localBurstMap = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS_PER_MINUTE = 5;
const WINDOW_MS = 60_000;

function checkLocalBurstLimit(ipHash: string): boolean {
  const now = Date.now();
  if (localBurstMap.size > 1000) {
    for (const [k, v] of localBurstMap.entries()) {
      if (v.resetAt < now) localBurstMap.delete(k);
    }
  }
  const entry = localBurstMap.get(ipHash);
  if (!entry || entry.resetAt < now) {
    localBurstMap.set(ipHash, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= MAX_REQUESTS_PER_MINUTE;
}

function getClientIpHash(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const rawIp =
    forwarded?.split(",")[0]?.trim() || realIp?.trim() || "unknown-ip";
  return crypto
    .createHash("sha256")
    .update(`nrx-fa-rl:${rawIp}`)
    .digest("hex")
    .slice(0, 32);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, code: "INVALID_PAYLOAD", error: "Invalid request payload." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "MALFORMED_JSON", error: "Malformed JSON request body." },
      { status: 400 }
    );
  }

  // 1. Bot / Honeypot spam check (hidden field must remain empty)
  const honeypot = String(body.companyWebsite ?? body.website ?? "").trim();
  if (honeypot.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_REJECTED",
        error: "Unable to process automated submission.",
      },
      { status: 400 }
    );
  }

  // 2. Rate limiting (fast local check first)
  const ipHash = getClientIpHash(request);
  const bypassRateLimitInTest = false;
  if (!bypassRateLimitInTest && !checkLocalBurstLimit(ipHash)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error:
          "Too many registration attempts from your connection. Please wait a minute before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": "60" },
      }
    );
  }

  // 3. Validate & normalize input fields before touching database
  const validation = validateRegistrationInput(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        field: validation.field,
        error: validation.error || "Please check your registration details.",
      },
      { status: 400 }
    );
  }

  const {
    fullName,
    email,
    phoneNumber,
    preferredExperiences,
    socialHandle,
  } = validation.data;

  // 4. Initialize privileged server-only Supabase client
  let supabase;
  try {
    supabase = createSupabaseServiceClient();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVICE_UNAVAILABLE",
        error:
          "The registration service is temporarily unavailable. Please try again shortly.",
      },
      { status: 503 }
    );
  }

  try {
    // 5. Distributed serverless rate-limit check in Postgres
    const { data: withinLimit, error: rlError } = await supabase.rpc(
      "check_registration_rate_limit",
      {
        p_bucket_key: ipHash,
        p_max_hits: MAX_REQUESTS_PER_MINUTE,
        p_window_seconds: 60,
      }
    );

    if (!rlError && withinLimit === false) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error:
            "Too many registration attempts from your connection. Please wait a minute before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": "60" },
        }
      );
    }

    // 6. Pre-insert duplicate check (avoids advancing sequence on duplicate attempts)
    const { data: existingRows, error: lookupError } = await supabase
      .from("founding_access_registrations")
      .select("email, phone_number")
      .or(`email.eq.${email},phone_number.eq.${phoneNumber}`)
      .limit(2);

    if (lookupError) {
      console.error("[NRX Founding Access] Duplicate lookup failed:", lookupError.code);
      return NextResponse.json(
        {
          ok: false,
          code: "DATABASE_ERROR",
          error:
            "Unable to complete registration right now. Please try again in a moment.",
        },
        { status: 503 }
      );
    }

    if (existingRows && existingRows.length > 0) {
      const emailTaken = existingRows.some((r) => r.email === email);
      if (emailTaken) {
        return NextResponse.json(
          {
            ok: false,
            code: "DUPLICATE_EMAIL",
            field: "email",
            error:
              "This email address is already registered for NRX Founding Access.",
          },
          { status: 409 }
        );
      }
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_PHONE",
          field: "phoneNumber",
          error:
            "This phone number is already registered for NRX Founding Access.",
        },
        { status: 409 }
      );
    }

    // 7. Atomic Insert into public.founding_access_registrations
    const { data: inserted, error: insertError } = await supabase
      .from("founding_access_registrations")
      .insert({
        full_name: fullName,
        email,
        phone_number: phoneNumber,
        social_handle: socialHandle,
        preferred_experiences: preferredExperiences,
        status: "new",
      })
      .select("id, registration_number, created_at")
      .single();

    if (insertError || !inserted) {
      // Handle concurrent unique constraint violation (Postgres error code 23505)
      if (insertError?.code === "23505") {
        const msg = insertError.message || "";
        if (msg.includes("founding_access_email_unique") || msg.includes("(email)")) {
          return NextResponse.json(
            {
              ok: false,
              code: "DUPLICATE_EMAIL",
              field: "email",
              error:
                "This email address is already registered for NRX Founding Access.",
            },
            { status: 409 }
          );
        }
        if (
          msg.includes("founding_access_phone_unique") ||
          msg.includes("(phone_number)")
        ) {
          return NextResponse.json(
            {
              ok: false,
              code: "DUPLICATE_PHONE",
              field: "phoneNumber",
              error:
                "This phone number is already registered for NRX Founding Access.",
            },
            { status: 409 }
          );
        }
        return NextResponse.json(
          {
            ok: false,
            code: "DUPLICATE_REGISTRATION",
            error:
              "A registration with these contact details already exists in NRX Founding Access.",
          },
          { status: 409 }
        );
      }

      console.error("[NRX Founding Access] Insert error:", insertError?.code);
      return NextResponse.json(
        {
          ok: false,
          code: "DATABASE_ERROR",
          error:
            "Unable to save your registration at this moment. Please try again shortly.",
        },
        { status: 503 }
      );
    }

    // 8. Trigger optional email notifications if configured (never pretends emails were sent)
    const notificationStatus = await dispatchFoundingAccessNotifications({
      registrationNumber: inserted.registration_number,
      fullName,
      email,
      phoneNumber,
      socialHandle,
      preferredExperiences,
    });

    return NextResponse.json(
      {
        ok: true,
        registrationNumber: inserted.registration_number,
        createdAt: inserted.created_at,
        notifications: {
          configured: notificationStatus.configured,
          userConfirmationSent: notificationStatus.userNotified,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVICE_UNAVAILABLE",
        error:
          "The registration service encountered a temporary connection issue. Please try again shortly.",
      },
      { status: 503 }
    );
  }
}
