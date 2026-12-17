import type { Metadata } from "next";
import React from "react";
import {
  createSupabaseServiceClient,
  verifyAdminSession,
} from "@/lib/supabase/server";
import { AdminLoginGate } from "@/components/admin/AdminLoginGate";
import { FoundingAccessDashboard } from "@/components/admin/FoundingAccessDashboard";
import type { FoundingAccessRecord } from "@/lib/registration";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FOUNDING ACCESS COMMAND | NRX.DISTRICT ADMIN",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminFoundingAccessPage() {
  const auth = await verifyAdminSession();

  if (!auth.authorized) {
    return (
      <AdminLoginGate
        unauthorizedEmail={
          auth.status === 403 ? auth.user?.email || "Authenticated User" : null
        }
      />
    );
  }

  let initialRegistrations: FoundingAccessRecord[] = [];
  try {
    const supabase = createSupabaseServiceClient();
    const { data } = await supabase
      .from("founding_access_registrations")
      .select("*")
      .order("created_at", { ascending: false });
    if (Array.isArray(data)) {
      initialRegistrations = data as FoundingAccessRecord[];
    }
  } catch {
    initialRegistrations = [];
  }

  return (
    <FoundingAccessDashboard
      initialRegistrations={initialRegistrations}
      adminEmail={auth.user?.email || "Administrator"}
    />
  );
}
