import type { Metadata } from "next";
import { StreamerClient } from "@/components/pages/StreamerClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceJsonLd, getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/streamer-district");

export default function StreamerDistrictPage() {
  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: "NRX Streamer District — 5 Private Creator & Livestreaming Cabins",
          serviceType: "Private Gaming Content Creation & Livestreaming Studios",
          description:
            "Five enclosed private streamer cabins at Central Plaza, Somajiguda, Hyderabad, engineered for gaming creators, livestreamers, and esports casters with ACT Fibernet connectivity.",
          path: "/streamer-district",
          image: "/images/zones/streamer-cabin.jpg",
        })}
      />
      <Breadcrumbs
        items={[{ name: "STREAMER DISTRICT", path: "/streamer-district" }]}
      />
      <StreamerClient />
    </>
  );
}
