import type { Metadata } from "next";
import React, { Suspense } from "react";
import { AccessClient } from "@/components/pages/AccessClient";

export const metadata: Metadata = {
  title: "EARLY ACCESS — THE DISTRICT IS COMING.",
  description:
    "Register for exclusive early access to NRX.DISTRICT at Central Plaza, Somajiguda, Hyderabad. Get on the founding player and creator list.",
};

export default function AccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#111311] px-6 py-28 text-center font-mono text-xs uppercase tracking-[0.26em] text-[#858B83]">
          INITIALISING ACCESS TERMINAL...
        </div>
      }
    >
      <AccessClient />
    </Suspense>
  );
}
