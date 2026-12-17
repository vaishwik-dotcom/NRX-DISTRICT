import type { Metadata } from "next";
import { ExperiencesClient } from "@/components/pages/ExperiencesClient";

export const metadata: Metadata = {
  title: "EXPERIENCES — ONE DISTRICT. INFINITE EXPERIENCES.",
  description:
    "Explore NRX PC District, Console District (7 PS5 consoles), Sim Racing, District Social, District Café featuring Monster Energy, and Reception & Merchandise at Somajiguda, Hyderabad.",
};

export default function ExperiencesPage() {
  return <ExperiencesClient />;
}
