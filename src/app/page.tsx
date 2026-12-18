import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeClient } from "@/components/pages/HomeClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqJsonLd, getRouteMetadata, type FaqItem } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/");

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "Where is NRX DISTRICT located in Hyderabad?",
    answer:
      "NRX DISTRICT is located at Central Plaza on Raj Bhavan Road, Durga Nagar Colony, Somajiguda, Hyderabad, Telangana 500082 — approximately 1 km from Irrum Manzil Metro Station (Red Line) and minutes from Banjara Hills, Panjagutta, Begumpet, Khairatabad, and Jubilee Hills.",
  },
  {
    question: "What gaming experiences are available at NRX DISTRICT?",
    answer:
      "Across 6,250 sq. ft., NRX DISTRICT brings together high-performance competitive PC gaming stations, 7 dedicated PlayStation 5 console lounge bays, motorsport sim racing cockpits, 5 enclosed private streamer cabins, 5 private recovery sleeping pods, District Cafe featuring Official Beverage Partner Monster Energy, and an enclosed separate designated smoking area.",
  },
  {
    question: "How is NRX DISTRICT different from a regular gaming cafe in Hyderabad?",
    answer:
      "Unlike cramped neighbourhood cyber cafes, NRX DISTRICT is engineered as a 6,250 sq. ft. architectural gaming and esports destination — combining competitive LAN stations powered by NoLag and ACT Fibernet connectivity with private creator broadcast studios, rest capsules, and community tournament spaces.",
  },
  {
    question: "How do I book or get early access to NRX DISTRICT?",
    answer:
      "Visitors, esports squads, and livestream creators can register right now on the Founding Access page (/access) to receive an official NRX-FA registration ID, priority opening invitations, and first-wave booking notifications.",
  },
];

const SPECIALIZED_HUB_LINKS = [
  {
    href: "/gaming-cafe-hyderabad",
    eyebrow: "CITY FLAGSHIP",
    title: "Gaming Cafe & Lounge in Hyderabad",
    desc: "Why Hyderabad players are upgrading to a 6,250 sq. ft. competitive & social gaming destination.",
  },
  {
    href: "/gaming-cafe-somajiguda",
    eyebrow: "LOCAL DESTINATION",
    title: "Gaming Cafe in Somajiguda",
    desc: "Central Plaza directions from Banjara Hills, Panjagutta, Begumpet, Ameerpet & Irrum Manzil Metro.",
  },
  {
    href: "/pc-gaming",
    eyebrow: "COMPETITIVE LAN",
    title: "PC Gaming & Esports Arena",
    desc: "High-performance desktop battle stations routed over enterprise ACT Fibernet & Powered by NoLag.",
  },
  {
    href: "/ps5-gaming",
    eyebrow: "07 CONSOLE BAYS",
    title: "PS5 Gaming Lounge Hyderabad",
    desc: "Seven dedicated PlayStation 5 consoles inside sunken dark-room lounges built for co-op & couch rivalries.",
  },
  {
    href: "/racing-simulators",
    eyebrow: "MOTORSPORT BAY",
    title: "Racing Simulators Hyderabad",
    desc: "Sculpted sim racing cockpits engineered for time-attack laps, telemetry precision & grid battles.",
  },
  {
    href: "/blog",
    eyebrow: "EDITORIAL GUIDES",
    title: "Hyderabad Gaming & Esports Blog",
    desc: "Guides on sim racing, PS5 multiplayer sessions, creator studios, and Hyderabad's LAN culture.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(HOMEPAGE_FAQS)} />
      <HomeClient />

      {/* Server-Rendered Discoverability Hub & GEO Direct-Answer FAQ */}
      <section className="border-b border-[#292D29] bg-[#131613] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                05 / EXPLORE BY GAMING EXPERIENCE
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
                DEDICATED GAMING ZONES IN HYDERABAD.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#B7F529] hover:text-[#F1F0E8] transition-colors"
            >
              <span>DIRECTIONS TO CENTRAL PLAZA, SOMAJIGUDA</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALIZED_HUB_LINKS.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="group flex flex-col justify-between border border-[#292D29] bg-[#111311] p-6 transition-colors hover:border-[#B7F529]/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                      {hub.eyebrow}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#858B83] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B7F529]" />
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold uppercase tracking-[0.03em] text-[#F1F0E8] group-hover:text-[#B7F529] transition-colors">
                    {hub.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#858B83]">
                    {hub.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Server-Rendered Verified FAQ for Search & AI Overviews (GEO) */}
      <section className="bg-[#111311] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
              06 / FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
              EVERYTHING TO KNOW ABOUT NRX DISTRICT HYDERABAD.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {HOMEPAGE_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="border border-[#292D29] bg-[#141714] p-6 sm:p-7"
              >
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-[0.02em] text-[#F1F0E8]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
