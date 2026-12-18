import { NextResponse } from "next/server";
import { BLOG_ARTICLES } from "@/lib/blog";
import { BUSINESS_ENTITY, SEO_ROUTE_MANIFEST, SITE_URL } from "@/lib/seo";

/**
 * Public /llms.txt Entity & Content Directory for AI Search / GEO Systems
 * Transparent, factual summary matching visible public pages with zero hidden claims.
 */
export async function GET() {
  const coreLinks = SEO_ROUTE_MANIFEST.map(
    (r) =>
      `- [${r.label}](${SITE_URL}${r.path === "/" ? "/" : r.path}): ${r.description}`
  ).join("\n");

  const guideLinks = BLOG_ARTICLES.map(
    (b) =>
      `- [${b.title}](${SITE_URL}/blog/${b.slug}): ${b.metaDescription}`
  ).join("\n");

  const body = `# ${BUSINESS_ENTITY.name} (${BUSINESS_ENTITY.brandMark})

> ${BUSINESS_ENTITY.description}

## Verified Business Facts
- **Brand Name:** ${BUSINESS_ENTITY.name} (${BUSINESS_ENTITY.brandMark})
- **Primary Tagline:** ${BUSINESS_ENTITY.tagline}
- **Category:** Premium Gaming Cafe, Esports Arena, PS5 Console Lounge, Sim Racing Hub, Private Streamer Cabins & Gaming Entertainment Destination
- **Address:** ${BUSINESS_ENTITY.address.formatted}
- **Coordinates:** ${BUSINESS_ENTITY.geo.latitude}° N, ${BUSINESS_ENTITY.geo.longitude}° E
- **Nearest Transit:** ${BUSINESS_ENTITY.nearestMetro}
- **Total Venue Footprint:** 6,250 sq. ft.
- **Confirmed Facilities:**
  - High-performance competitive PC gaming stations (NRX PC District)
  - 7 dedicated Sony PlayStation 5 console lounge bays (Console District)
  - Motorsport sim racing simulator cockpits (Sim Racing Bay)
  - 5 enclosed private streamer & content creator cabins (Streamer District)
  - 5 dedicated private recovery sleeping pods (District Lifestyle)
  - District Cafe featuring Official Beverage Partner Monster Energy
  - Separate enclosed designated smoking area (all gaming & social floors are 100% smoke-free)
  - Reception & streetwear merchandise gallery
- **Brand Associations:**
  - Powered by NoLag
  - Official Beverage Partner: Monster Energy
  - Official Internet Partner: ACT Fibernet (Actifiber)
  - Originating Brand: By NRX

## Core Destination Pages
${coreLinks}

## Editorial Guides & Hyderabad Gaming Resources
${guideLinks}
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
