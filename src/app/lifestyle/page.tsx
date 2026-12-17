import type { Metadata } from "next";
import { LifestyleClient } from "@/components/pages/LifestyleClient";

export const metadata: Metadata = {
  title: "DISTRICT LIFESTYLE — GAME HARD. RESET. REPEAT.",
  description:
    "Explore the five premium sleeping pods, separate designated smoking facility, and District Social spaces at NRX.DISTRICT, Somajiguda, Hyderabad.",
};

export default function LifestylePage() {
  return <LifestyleClient />;
}
