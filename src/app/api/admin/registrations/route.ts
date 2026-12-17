import { NextResponse } from "next/server";
import {
  createSupabaseServiceClient,
  verifyAdminSession,
} from "@/lib/supabase/server";
import {
  ALLOWED_GAMING_EXPERIENCES,
  REGISTRATION_STATUSES,
  type FoundingAccessRecord,
} from "@/lib/registration";

function escapeCsvCell(raw: unknown): string {
  let str = String(raw ?? "");
  // Prevent spreadsheet formula injection (=, +, -, @, tab, CR)
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildRegistrationsCsv(rows: FoundingAccessRecord[]): string {
  const headers = [
    "Registration ID",
    "Full Name",
    "Email",
    "Phone Number",
    "Social Handle",
    "Preferred Gaming Experiences",
    "Status",
    "Created At",
    "Updated At",
    "UUID",
  ];

  const lines = [headers.join(",")];
  for (const r of rows) {
    lines.push(
      [
        escapeCsvCell(r.registration_number),
        escapeCsvCell(r.full_name),
        escapeCsvCell(r.email),
        escapeCsvCell(r.phone_number),
        escapeCsvCell(r.social_handle ?? ""),
        escapeCsvCell((r.preferred_experiences || []).join("; ")),
        escapeCsvCell(r.status),
        escapeCsvCell(r.created_at),
        escapeCsvCell(r.updated_at),
        escapeCsvCell(r.id),
      ].join(",")
    );
  }
  return lines.join("\r\n");
}

export async function GET(request: Request) {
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

  let supabase;
  try {
    supabase = createSupabaseServiceClient();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database configuration unavailable." },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const search = (searchParams.get("q") || "").trim();
  const statusFilter = (searchParams.get("status") || "").trim().toLowerCase();
  const experienceFilter = (searchParams.get("experience") || "").trim();
  const sortOrder = searchParams.get("sort") === "asc" ? true : false;
  const format = searchParams.get("format");

  let query = supabase
    .from("founding_access_registrations")
    .select("*")
    .order("created_at", { ascending: sortOrder });

  if (
    statusFilter &&
    (REGISTRATION_STATUSES as readonly string[]).includes(statusFilter)
  ) {
    query = query.eq("status", statusFilter);
  }

  if (
    experienceFilter &&
    (ALLOWED_GAMING_EXPERIENCES as readonly string[]).includes(experienceFilter)
  ) {
    query = query.contains("preferred_experiences", [experienceFilter]);
  }

  const { data, error } = await query;

  if (error || !data) {
    return NextResponse.json(
      { ok: false, error: "Failed to load registrations." },
      { status: 503 }
    );
  }

  let rows = data as FoundingAccessRecord[];

  if (search) {
    const q = search.toLowerCase();
    rows = rows.filter(
      (r) =>
        r.full_name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone_number.toLowerCase().includes(q) ||
        r.registration_number.toLowerCase().includes(q) ||
        (r.social_handle && r.social_handle.toLowerCase().includes(q))
    );
  }

  if (format === "csv") {
    const csv = buildRegistrationsCsv(rows);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const suffix =
      search || statusFilter || experienceFilter ? "filtered" : "all";
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="nrx-founding-access-${suffix}-${dateStamp}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json(
    {
      ok: true,
      registrations: rows,
    },
    {
      headers: { "Cache-Control": "no-store" },
    }
  );
}
