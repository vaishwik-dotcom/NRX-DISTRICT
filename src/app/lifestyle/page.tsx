import type { Metadata } from "next";
import { LifestyleClient } from "@/components/pages/LifestyleClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceJsonLd, getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/lifestyle");

export default function LifestylePage() {
  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: "NRX District Lifestyle — 5 Recovery Sleeping Pods & Social Lounge",
          serviceType: "Gaming Lounge Recovery Sleeping Pods & Community Space",
          description:
            "Five dedicated sleeping pods for rest between gaming marathons, an expansive social atrium, and a separate designated smoking enclosure at NRX DISTRICT Somajiguda, Hyderabad.",
          path: "/lifestyle",
          image: "/images/zones/sleeping-pods.jpg",
        })}
      />
      <Breadcrumbs
        items={[{ name: "DISTRICT LIFESTYLE", path: "/lifestyle" }]}
      />
      <LifestyleClient />
    </>
  );
}
