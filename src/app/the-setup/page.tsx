import type { Metadata } from "next";
import { SetupClient } from "@/components/pages/SetupClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/the-setup");

export default function SetupPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "THE SETUP", path: "/the-setup" }]} />
      <SetupClient />
    </>
  );
}
