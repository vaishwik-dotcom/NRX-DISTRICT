import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BUSINESS_ENTITY,
  buildFaqJsonLd,
  buildServiceJsonLd,
  getRouteMetadata,
  type FaqItem,
} from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/gaming-cafe-hyderabad");

const HYDERABAD_FAQS: FaqItem[] = [
  {
    question: "What makes NRX DISTRICT a premium gaming cafe in Hyderabad?",
    answer:
      "NRX DISTRICT spans 6,250 sq. ft. at Central Plaza in Somajiguda, uniting high-end competitive PC gaming stations, 7 dedicated PlayStation 5 lounge bays, motorsport sim racing cockpits, 5 enclosed streamer cabins, 5 private sleeping pods, and District Cafe featuring Monster Energy under one architectural roof.",
  },
  {
    question: "Which areas of Hyderabad can easily reach NRX DISTRICT?",
    answer:
      "Situated centrally on Raj Bhavan Road in Somajiguda (500082), NRX DISTRICT is within quick reach of Banjara Hills, Panjagutta, Begumpet, Khairatabad, Ameerpet, Jubilee Hills, and Necklace Road, and sits roughly 1 km from Irrum Manzil Metro Station on the Red Line.",
  },
  {
    question: "Can groups and esports squads visit together?",
    answer:
      "Yes. NRX DISTRICT is designed for both solo players and coordinated 5-player esports squads, couch co-op groups on PS5, sim racing rivalries, and community viewing gatherings inside District Social.",
  },
  {
    question: "Is there food, beverages, and rest space inside the gaming lounge?",
    answer:
      "Yes. Visitors have access to District Cafe anchored by Official Beverage Partner Monster Energy, 5 dedicated sleeping pods for recovery between long sessions, and a physically separated designated smoking enclosure keeping all gaming zones 100% smoke-free.",
  },
];

export default function GamingCafeHyderabadPage() {
  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "NRX DISTRICT — Premium Gaming Cafe & Esports Lounge in Hyderabad",
            serviceType: "Premium Gaming Cafe & Esports Entertainment Centre",
            description:
              "6,250 sq. ft. flagship gaming cafe and esports arena in Somajiguda, Hyderabad featuring competitive PCs, 7 PS5 consoles, sim racing cockpits, 5 streamer cabins, and 5 sleeping pods.",
            path: "/gaming-cafe-hyderabad",
            image: "/images/zones/district-social.jpg",
          }),
          buildFaqJsonLd(HYDERABAD_FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "GAMING CAFE HYDERABAD", path: "/gaming-cafe-hyderabad" },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="inline-flex items-center gap-2.5 border border-[#292D29] bg-[#141714] px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
            <MapPin className="h-3.5 w-3.5" />
            <span>CENTRAL PLAZA · SOMAJIGUDA · HYDERABAD 500082</span>
          </div>

          <h1 className="mt-6 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            A NEW STANDARD FOR{" "}
            <span className="text-[#B7F529]">GAMING CAFES IN HYDERABAD.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#858B83]">
            Hyderabad&apos;s gaming community has outgrown cramped dark rooms and noisy cyber cafes.{" "}
            <strong className="text-[#F1F0E8]">NRX DISTRICT</strong> brings a{" "}
            <strong className="text-[#F1F0E8]">6,250 sq. ft.</strong> internationally styled gaming lounge, esports arena, creator studio complex, and recovery destination to Central Plaza, Somajiguda — Powered by NoLag and connected by ACT Fibernet.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/access"
              className="inline-flex items-center gap-3 bg-[#B7F529] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] transition-colors hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>CLAIM FOUNDING EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/gaming-cafe-somajiguda"
              className="inline-flex items-center gap-3 border border-[#292D29] bg-[#141714] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529] clip-diagonal-btn"
            >
              <span>SOMAJIGUDA DIRECTIONS & MAP</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Architectural Visual + 6 Pillars Grid */}
      <section className="border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#292D29] bg-[#141714]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/zones/district-social.jpg"
                    alt="NRX DISTRICT 6,250 sq. ft. Gaming Cafe and Esports Social Atrium in Somajiguda, Hyderabad"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — NRX DISTRICT HYDERABAD</span>
                  <span className="text-[#B7F529]">6,250 SQ. FT.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                01 / ONE DESTINATION · EVERY DISCIPLINE
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em]">
                MORE THAN A GAMING CAFE. AN ENTIRE GAMING DISTRICT.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#858B83]">
                Whether you queue competitive 5v5 ranked matches on PC, host weekend PS5 couch tournaments with friends, push lap times in a racing simulator cockpit, or broadcast live to an audience, every discipline has a purpose-built zone in Somajiguda.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Competitive PC Stations", href: "/pc-gaming" },
                  { label: "07 Dedicated PS5 Consoles", href: "/ps5-gaming" },
                  { label: "Motorsport Sim Racing Bays", href: "/racing-simulators" },
                  { label: "05 Private Streamer Cabins", href: "/streamer-district" },
                  { label: "05 Recovery Sleeping Pods", href: "/lifestyle" },
                  { label: "Monster Energy District Cafe", href: "/partners" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between border border-[#292D29] bg-[#141714] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529]"
                    >
                      <span className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#B7F529]" />
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Matrix: Conventional Cyber Cafe vs NRX DISTRICT */}
      <section className="border-b border-[#292D29] bg-[#131613] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
              02 / THE ARCHITECTURAL DIFFERENCE
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em]">
              WHY PLAYERS IN HYDERABAD ARE STEPPING BEYOND ORDINARY GAMING CAFES.
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto border border-[#292D29] bg-[#111311]">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#292D29] bg-[#161916] font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
                  <th className="px-6 py-4 text-[#858B83]">EXPERIENCE DIMENSION</th>
                  <th className="px-6 py-4 text-[#858B83]">ORDINARY GAMING CAFE</th>
                  <th className="px-6 py-4 text-[#B7F529]">NRX DISTRICT (SOMAJIGUDA)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292D29]">
                {[
                  [
                    "Spatial Footprint",
                    "Compact single-room desk rows",
                    "6,250 sq. ft. multi-zone underground architectural layout",
                  ],
                  [
                    "Console Gaming",
                    "Shared open-floor TV screens",
                    "7 dedicated PlayStation 5 bays in sunken dark-room lounges",
                  ],
                  [
                    "Content Creation",
                    "Open floor with crowd background noise",
                    "5 enclosed private streamer cabins with camera-ready lighting",
                  ],
                  [
                    "Endurance & Rest",
                    "No dedicated rest areas",
                    "5 private recovery sleeping pods + Monster Energy District Cafe",
                  ],
                  [
                    "Air Quality & Comfort",
                    "Mixed or unseparated spaces",
                    "100% smoke-free gaming floors with separate enclosed smoking facility",
                  ],
                  [
                    "Network & Operations",
                    "Consumer broadband lines",
                    "Official ACT Fibernet connectivity & Powered by NoLag",
                  ],
                ].map(([dim, std, nrx]) => (
                  <tr key={dim} className="hover:bg-[#151815]">
                    <td className="px-6 py-4 font-bold uppercase tracking-[0.06em] text-[#F1F0E8]">
                      {dim}
                    </td>
                    <td className="px-6 py-4 text-[#858B83]">{std}</td>
                    <td className="px-6 py-4 font-semibold text-[#F1F0E8]">{nrx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Central Hyderabad Access */}
      <section className="border-b border-[#292D29] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                03 / CENTRAL HYDERABAD CONNECTIVITY
              </div>
              <h2 className="mt-3 text-3xl font-extrabold uppercase">
                POSITIONED AT THE HEART OF THE CITY.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#858B83]">
                {BUSINESS_ENTITY.address.formatted}. Situated on Raj Bhavan Road near Yashoda Hospital and ~1 km from Irrum Manzil Metro Station, players across central and western Hyderabad can reach the District without crossing outer-ring traffic.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B7F529] hover:text-[#F1F0E8]"
                >
                  <span>VIEW INTERACTIVE MAP & DIRECTIONS</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {BUSINESS_ENTITY.neighborhoodsServed.map((hood) => (
                <div
                  key={hood}
                  className="flex flex-col justify-between border border-[#292D29] bg-[#141714] p-4"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B7F529]">
                    HYDERABAD
                  </span>
                  <span className="mt-2 text-sm font-extrabold uppercase text-[#F1F0E8]">
                    {hood}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Bottom CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-3xl font-extrabold uppercase">
            HYDERABAD GAMING LOUNGE FAQS
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {HYDERABAD_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="border border-[#292D29] bg-[#141714] p-6"
              >
                <h3 className="text-base font-extrabold uppercase text-[#F1F0E8]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#858B83]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#B7F529]/50 bg-[#141714] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                <ShieldCheck className="h-4 w-4" />
                <span>FOUNDING ACCESS LIST NOW OPEN</span>
              </div>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase">
                RESERVE YOUR FOUNDING PASS BEFORE LAUNCH.
              </h3>
            </div>
            <Link
              href="/access"
              className="inline-flex items-center gap-3 bg-[#B7F529] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>REGISTER FOR EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
