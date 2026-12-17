import { NextResponse } from "next/server";
import {
  createSupabaseServiceClient,
  verifyAdminSession,
} from "@/lib/supabase/server";
import {
  REGISTRATION_STATUSES,
  type RegistrationStatus,
} from "@/lib/registration";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return NextResponse.json(
      {
        ok: false,
        error:
          auth.status === 401
            ? "Authentication required."
            : "Administrator access denied.",
      },
      { status: auth.status }
    );
  }

  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid registration identifier." },
      { status: 400 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON body." },
      { status: 400 }
    );
  }

  const status = String(body.status ?? "").trim().toLowerCase();
  if (!(REGISTRATION_STATUSES as readonly string[]).includes(status)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Invalid status. Allowed values: ${REGISTRATION_STATUSES.join(", ")}.`,
      },
      { status: 400 }
    );
  }

  let supabase;
  try {
    supabase = createSupabaseServiceClient();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database configuration unavailable." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from("founding_access_registrations")
    .update({ status: status as RegistrationStatus })
    .eq("id", id)
    .select("*")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { ok: false, error: "Unable to update registration status." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    registration: data,
  });
}
