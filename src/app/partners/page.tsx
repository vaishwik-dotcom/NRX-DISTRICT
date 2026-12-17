import type { Metadata } from "next";
import { PartnersClient } from "@/components/pages/PartnersClient";

export const metadata: Metadata = {
  title: "THE PARTNERS — POWERED BY THE RIGHT ENERGY.",
  description:
    "Official partnerships powering NRX.DISTRICT Hyderabad: Monster Energy (Official Beverage Partner), Actifiber (Official Internet Partner), Powered by NOLAG, By NRX.",
};

export default function PartnersPage() {
  return <PartnersClient />;
}
