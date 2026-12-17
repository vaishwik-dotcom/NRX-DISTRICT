import type { Metadata } from "next";
import { StreamerClient } from "@/components/pages/StreamerClient";

export const metadata: Metadata = {
  title: "STREAMER DISTRICT — YOUR STAGE. YOUR AUDIENCE. YOUR DISTRICT.",
  description:
    "Discover the five exclusive private creator and livestreaming cabins at NRX.DISTRICT, Central Plaza, Somajiguda, Hyderabad.",
};

export default function StreamerDistrictPage() {
  return <StreamerClient />;
}
