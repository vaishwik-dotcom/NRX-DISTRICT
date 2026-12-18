import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG_ARTICLES, getArticleBySlug } from "@/lib/blog";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBlogPostingJsonLd, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found | NRX DISTRICT",
      description: "The requested guide could not be located.",
      path: "/blog",
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    ogImage: article.heroImage,
    keywords: [article.primaryKeyword, ...article.keywords],
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <JsonLd
        data={buildBlogPostingJsonLd({
          headline: article.title,
          description: article.metaDescription,
          slug: article.slug,
          image: article.heroImage,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          authorName: article.author,
          keywords: [article.primaryKeyword, ...article.keywords],
        })}
      />

      <Breadcrumbs
        items={[
          { name: "EDITORIAL & GUIDES", path: "/blog" },
          { name: article.category, path: `/blog/${article.slug}` },
        ]}
      />

      <article className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#B7F529]">
          <span>{article.category}</span>
          <span className="text-[#292D29]">|</span>
          <span className="inline-flex items-center gap-1 text-[#858B83]">
            <Clock className="h-3.5 w-3.5 text-[#B7F529]" />
            {article.readingTime}
          </span>
          <span className="text-[#292D29]">|</span>
          <time dateTime={article.publishedAt} className="text-[#858B83]">
            PUBLISHED {article.publishedAt}
          </time>
        </div>

        <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] leading-[1.05] text-[#F1F0E8]">
          {article.title}
        </h1>

        <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#858B83]">
          {article.excerpt}
        </p>

        <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#858B83]">
          BY <strong className="text-[#F1F0E8]">{article.author}</strong> · SOMAJIGUDA, HYDERABAD
        </div>

        {/* Hero Visual */}
        <div className="mt-10 overflow-hidden border border-[#292D29] bg-[#141714]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={article.heroImage}
              alt={article.heroAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <div className="border-t border-[#292D29] bg-[#111311] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
            {article.heroAlt}
          </div>
        </div>

        {/* Article Body Sections */}
        <div className="mt-12 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.01em] text-[#F1F0E8]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-[#F1F0E8]/85"
                >
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="mt-4 space-y-2.5 border-l-2 border-[#B7F529] pl-5 text-sm leading-relaxed text-[#858B83]">
                  {sec.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Contextual Zone & Founding Access Conversion Box */}
        <div className="mt-14 border border-[#B7F529]/50 bg-[#141714] p-7 sm:p-9">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
            EXPERIENCE IT AT CENTRAL PLAZA, SOMAJIGUDA
          </div>
          <h2 className="mt-2 text-2xl font-extrabold uppercase text-[#F1F0E8]">
            READY TO STEP INSIDE NRX DISTRICT HYDERABAD?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#858B83]">
            Explore our 6,250 sq. ft. Somajiguda venue zones or claim your Founding Access Pass for priority pre-launch invitations.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/access"
              className="inline-flex items-center gap-2 bg-[#B7F529] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>GET FOUNDING EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={article.relatedZoneHref}
              className="inline-flex items-center gap-2 border border-[#292D29] bg-[#111311] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529] clip-diagonal-btn"
            >
              <span>{article.relatedZoneLabel.toUpperCase()}</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      <section className="border-t border-[#292D29] bg-[#131613] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-2xl font-extrabold uppercase">
            CONTINUE READING — MORE HYDERABAD GAMING GUIDES
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group border border-[#292D29] bg-[#111311] p-6 transition-colors hover:border-[#B7F529]"
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#B7F529]">
                  {rel.category} · {rel.readingTime}
                </div>
                <h3 className="mt-2 text-base font-extrabold uppercase text-[#F1F0E8] group-hover:text-[#B7F529]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#858B83]">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
