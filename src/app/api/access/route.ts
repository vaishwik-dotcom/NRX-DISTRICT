import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export interface RegistrationRecord {
  passId: string;
  name: string;
  email: string;
  phone: string;
  preferredExperience: string;
  socialHandle: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "early-access-registrations.json");

const ALLOWED_EXPERIENCES = new Set([
  "NRX PC District",
  "Console District (PS5)",
  "Sim Racing",
  "Streamer Cabins",
  "Sleeping Pods & Lifestyle",
  "Community & Esports",
]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const phone = String(body?.phone ?? "").trim();
    const preferredExperience = String(body?.preferredExperience ?? "").trim();
    const socialHandle = String(body?.socialHandle ?? "").trim();

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (2–80 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/[^\d]/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10–15 digit phone number." },
        { status: 400 }
      );
    }

    if (!ALLOWED_EXPERIENCES.has(preferredExperience)) {
      return NextResponse.json(
        { ok: false, error: "Please select a preferred gaming experience." },
        { status: 400 }
      );
    }

    await fs.mkdir(DATA_DIR, { recursive: true });

    let existing: RegistrationRecord[] = [];
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    const existingIdx = existing.findIndex((r) => r.email === email);
    const shortHash = crypto
      .createHash("sha256")
      .update(email)
      .digest("hex")
      .slice(0, 6)
      .toUpperCase();
    const passId = `NRX-HYD-${shortHash}`;

    const record: RegistrationRecord = {
      passId,
      name,
      email,
      phone,
      preferredExperience,
      socialHandle,
      createdAt: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      existing[existingIdx] = record;
    } else {
      existing.push(record);
    }

    await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json({
      ok: true,
      passId,
      updated: existingIdx >= 0,
      savedAt: record.createdAt,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Registration storage is temporarily unavailable in this environment. No record was saved.",
      },
      { status: 500 }
    );
  }
}
