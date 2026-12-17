import type { Metadata } from "next";
import { StoryClient } from "@/components/pages/StoryClient";

export const metadata: Metadata = {
  title: "OUR STORY — BUILT FOR PLAYERS. DRIVEN BY COMPETITION. CONNECTED BY CULTURE.",
  description:
    "The vision, mission, and promise behind NRX.DISTRICT — Hyderabad's 6,250 sq. ft. premium urban gaming destination at Central Plaza, Somajiguda.",
};

export default function StoryPage() {
  return <StoryClient />;
}
