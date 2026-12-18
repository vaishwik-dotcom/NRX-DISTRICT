import type { Metadata } from "next";
import { StoryClient } from "@/components/pages/StoryClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/story");

export default function StoryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "OUR STORY", path: "/story" }]} />
      <StoryClient />
    </>
  );
}
