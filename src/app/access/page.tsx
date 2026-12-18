import type { Metadata } from "next";
import React from "react";
import { AccessClient } from "@/components/pages/AccessClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/access");

export default function AccessPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "FOUNDING ACCESS", path: "/access" }]} />
      <AccessClient />
    </>
  );
}
