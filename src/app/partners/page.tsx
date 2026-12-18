import type { Metadata } from "next";
import { PartnersClient } from "@/components/pages/PartnersClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/partners");

export default function PartnersPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "PARTNERS", path: "/partners" }]} />
      <PartnersClient />
    </>
  );
}
