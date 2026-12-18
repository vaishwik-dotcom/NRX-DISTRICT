import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG_ARTICLES } from "@/lib/blog";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/blog");

export default function BlogIndexPage() {
  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <Breadcrumbs items={[{ name: "EDITORIAL & GUIDES", path: "/blog" }]} />

      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#B7F529]">
            NRX EDITORIAL // HYDERABAD GAMING &amp; ESPORTS INTELLIGENCE
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            HYDERABAD GAMING, SIM RACING &amp;{" "}
            <span className="text-[#B7F529]">ESPORTS GUIDES.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#858B83]">
            Original guides and technical perspectives on competitive PC gaming, PlayStation 5 lounge sessions, motorsport simulators, private livestream studios, and Hyderabad&apos;s LAN community.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between border border-[#292D29] bg-[#141714] overflow-hidden transition-colors hover:border-[#B7F529]/70"
              >
                <div>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden bg-[#191C19]"
                  >
                    <Image
                      src={article.heroImage}
                      alt={article.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 border border-[#292D29] bg-[#111311]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#B7F529]">
                      {article.category}
                    </span>
                  </Link>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#B7F529]" />
                        {article.readingTime}
                      </span>
                      <span>·</span>
                      <time dateTime={article.publishedAt}>
                        {article.publishedAt}
                      </time>
                    </div>

                    <h2 className="mt-3 text-xl font-extrabold uppercase leading-snug tracking-[-0.01em] text-[#F1F0E8] group-hover:text-[#B7F529] transition-colors">
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#858B83]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#292D29] px-6 py-4 sm:px-7">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B7F529] group-hover:text-[#F1F0E8]"
                  >
                    <span>READ FULL GUIDE</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
