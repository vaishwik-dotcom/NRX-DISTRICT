import { NextResponse } from "next/server";
import { BLOG_ARTICLES } from "@/lib/blog";
import {
  BUSINESS_ENTITY,
  SEO_ROUTE_MANIFEST,
  SITE_URL,
  buildGlobalGraphJsonLd,
} from "@/lib/seo";

/**
 * Automated Technical SEO Health & Monitoring Endpoint (GET /api/seo/health)
 * Audits metadata uniqueness, length bounds, anti-cannibalization keyword assignments,
 * canonical HTTPS consistency, JSON-LD graph validity, and analytics/search verification readiness.
 */
export async function GET() {
  const issues: { severity: "critical" | "warning"; route: string; detail: string }[] = [];

  const seenTitles = new Map<string, string>();
  const seenDescriptions = new Map<string, string>();
  const seenPrimaryKeywords = new Map<string, string>();

  const allAuditedPages = [
    ...SEO_ROUTE_MANIFEST.map((r) => ({
      path: r.path,
      title: r.title,
      description: r.description,
      primaryKeyword: r.primaryKeyword,
      intent: r.intent,
    })),
    ...BLOG_ARTICLES.map((b) => ({
      path: `/blog/${b.slug}`,
      title: b.seoTitle,
      description: b.metaDescription,
      primaryKeyword: b.primaryKeyword,
      intent: "Informational" as const,
    })),
  ];

  if (!SITE_URL.startsWith("https://")) {
    issues.push({
      severity: "critical",
      route: "GLOBAL",
      detail: "SITE_URL must enforce HTTPS.",
    });
  }

  for (const page of allAuditedPages) {
    // 1. Title checks
    if (!page.title || page.title.length < 25 || page.title.length > 72) {
      issues.push({
        severity: "warning",
        route: page.path,
        detail: `Title length (${page.title.length} chars) outside 25–72 optimal range.`,
      });
    }
    const normTitle = page.title.toLowerCase();
    if (seenTitles.has(normTitle)) {
      issues.push({
        severity: "critical",
        route: page.path,
        detail: `Duplicate title shared with ${seenTitles.get(normTitle)}.`,
      });
    } else {
      seenTitles.set(normTitle, page.path);
    }

    // 2. Meta description checks
    if (
      !page.description ||
      page.description.length < 90 ||
      page.description.length > 175
    ) {
      issues.push({
        severity: "warning",
        route: page.path,
        detail: `Meta description length (${page.description.length} chars) outside 90–175 optimal range.`,
      });
    }
    const normDesc = page.description.toLowerCase();
    if (seenDescriptions.has(normDesc)) {
      issues.push({
        severity: "critical",
        route: page.path,
        detail: `Duplicate meta description shared with ${seenDescriptions.get(normDesc)}.`,
      });
    } else {
      seenDescriptions.set(normDesc, page.path);
    }

    // 3. Anti-cannibalization primary keyword check
    const normKw = page.primaryKeyword.toLowerCase();
    if (seenPrimaryKeywords.has(normKw)) {
      issues.push({
        severity: "critical",
        route: page.path,
        detail: `Keyword cannibalization: "${page.primaryKeyword}" also assigned to ${seenPrimaryKeywords.get(normKw)}.`,
      });
    } else {
      seenPrimaryKeywords.set(normKw, page.path);
    }
  }

  // 4. Schema graph validation check
  const graph = buildGlobalGraphJsonLd();
  const schemaValid =
    graph["@context"] === "https://schema.org" &&
    Array.isArray(graph["@graph"]) &&
    graph["@graph"].length === 3;

  if (!schemaValid) {
    issues.push({
      severity: "critical",
      route: "GLOBAL_SCHEMA",
      detail: "Global JSON-LD @graph failed structural validation.",
    });
  }

  const criticalCount = issues.filter((i) => i.severity === "critical").length;
  const warningCount = issues.filter((i) => i.severity === "warning").length;
  const score = Math.max(0, 100 - criticalCount * 20 - warningCount * 4);

  return NextResponse.json(
    {
      ok: criticalCount === 0,
      checkedAt: new Date().toISOString(),
      canonicalOrigin: SITE_URL,
      score,
      summary: {
        totalIndexablePages: allAuditedPages.length,
        coreRoutes: SEO_ROUTE_MANIFEST.length,
        editorialArticles: BLOG_ARTICLES.length,
        criticalIssues: criticalCount,
        warnings: warningCount,
        schemaGraphValid: schemaValid,
      },
      endpoints: {
        sitemapUrl: `${SITE_URL}/sitemap.xml`,
        robotsUrl: `${SITE_URL}/robots.txt`,
        llmsTxtUrl: `${SITE_URL}/llms.txt`,
      },
      integrations: {
        vercelWebAnalytics: true,
        vercelSpeedInsights: true,
        ga4Configured: Boolean(
          process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-DB815TKLGT"
        ),
        gtmConfigured: Boolean(process.env.NEXT_PUBLIC_GTM_ID || "GTM-N4PVVXS2"),
        gscVerificationTagConfigured: Boolean(
          process.env.NEXT_PUBLIC_GSC_VERIFICATION
        ),
        bingVerificationTagConfigured: Boolean(
          process.env.NEXT_PUBLIC_BING_VERIFICATION
        ),
        businessPhoneConfigured: Boolean(BUSINESS_ENTITY.telephone),
      },
      keywordMapping: allAuditedPages.map((p) => ({
        path: p.path,
        canonical: `${SITE_URL}${p.path === "/" ? "/" : p.path}`,
        primaryKeyword: p.primaryKeyword,
        intent: p.intent,
        titleLength: p.title.length,
        descriptionLength: p.description.length,
      })),
      issues,
    },
    {
      headers: { "Cache-Control": "no-store" },
    }
  );
}
