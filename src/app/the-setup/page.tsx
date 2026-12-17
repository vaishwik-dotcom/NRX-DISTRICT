import type { Metadata } from "next";
import { SetupClient } from "@/components/pages/SetupClient";

export const metadata: Metadata = {
  title: "THE SETUP — ENGINEERED FOR THE GAME.",
  description:
    "Inspect the technical architecture of NRX.DISTRICT: High-end PC infrastructure, 7 PS5 consoles, Sim Racing bays, ergonomic peripherals, and Official Internet Partner Actifiber.",
};

export default function SetupPage() {
  return <SetupClient />;
}
