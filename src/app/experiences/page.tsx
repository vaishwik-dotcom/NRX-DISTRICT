import type { Metadata } from "next";
import { ExperiencesClient } from "@/components/pages/ExperiencesClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceJsonLd, getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/experiences");

export default function ExperiencesPage() {
  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: "NRX DISTRICT Multi-Zone Gaming & Esports Destination",
          serviceType: "Premium Gaming Lounge & Esports Entertainment",
          description:
            "Six signature gaming and social zones across 6,250 sq. ft. at Central Plaza, Somajiguda, Hyderabad: PC District, 7 PS5 consoles, Sim Racing, District Social, Monster Energy Cafe, and Merch Gallery.",
          path: "/experiences",
          image: "/images/zones/district-social.jpg",
        })}
      />
      <Breadcrumbs items={[{ name: "EXPERIENCES", path: "/experiences" }]} />
      <ExperiencesClient />
    </>
  );
}
