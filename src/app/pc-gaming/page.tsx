import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cpu, Network, Users, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFaqJsonLd,
  buildServiceJsonLd,
  getRouteMetadata,
  type FaqItem,
} from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/pc-gaming");

const PC_FAQS: FaqItem[] = [
  {
    question: "Where can I find a competitive PC gaming cafe in Hyderabad?",
    answer:
      "NRX PC DISTRICT at Central Plaza, Somajiguda, Hyderabad offers high-end desktop battle stations engineered for solo ranked grinds and 5-player esports squad sessions, backed by enterprise ACT Fibernet connectivity and Powered by NoLag.",
  },
  {
    question: "Is the PC gaming floor suitable for 5v5 LAN practice and squad scrims?",
    answer:
      "Yes. Desk geometry in NRX PC DISTRICT is organized for side-by-side 5-player communication, concealed cable routing, anti-glare overhead lighting, and distraction-free competitive sightlines.",
  },
  {
    question: "When will exact GPU, CPU, and monitor refresh rate specifications be published?",
    answer:
      "Official hardware tier specifications for NRX PC DISTRICT will be published during the pre-launch hardware briefing. Founding Access registrants on /access receive the full specification drop first.",
  },
];

export default function PcGamingPage() {
  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "NRX PC DISTRICT — Competitive PC Gaming & Esports Arena Hyderabad",
            serviceType: "PC Gaming Cafe & Esports LAN Arena",
            description:
              "High-performance competitive PC gaming stations at NRX DISTRICT Somajiguda, Hyderabad, routed over Official Internet Partner ACT Fibernet and Powered by NoLag.",
            path: "/pc-gaming",
            image: "/images/zones/pc-district.jpg",
          }),
          buildFaqJsonLd(PC_FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "EXPERIENCES", path: "/experiences" },
          { name: "PC GAMING HYDERABAD", path: "/pc-gaming" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#B7F529]">
            ZONE 01 // NRX PC DISTRICT · SOMAJIGUDA, HYDERABAD
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            HIGH-PERFORMANCE{" "}
            <span className="text-[#B7F529]">PC GAMING &amp; ESPORTS ARENA</span>{" "}
            IN HYDERABAD.
          </h1>
          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#858B83]">
            Built for players who refuse dropped packets, cramped mouse space, and harsh overhead glare. NRX PC DISTRICT delivers cantilevered matte-black battle stations inside our 6,250 sq. ft. Somajiguda flagship —{" "}
            <strong className="text-[#F1F0E8]">Powered by NoLag</strong> with{" "}
            <strong className="text-[#F1F0E8]">ACT Fibernet</strong> enterprise backbone routing.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/access?zone=NRX%20PC%20District"
              className="inline-flex items-center gap-3 bg-[#B7F529] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>RESERVE PC DISTRICT EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/the-setup"
              className="inline-flex items-center gap-3 border border-[#292D29] bg-[#141714] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529] clip-diagonal-btn"
            >
              <span>INSPECT TECHNICAL INFRASTRUCTURE</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#292D29] bg-[#141714]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/zones/pc-district.jpg"
                    alt="High-end PC gaming stations inside NRX PC DISTRICT at Central Plaza, Somajiguda, Hyderabad"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — NRX PC DISTRICT</span>
                  <span className="text-[#B7F529]">COMPETITIVE LAN FLOOR</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {[
                {
                  icon: Cpu,
                  title: "COMPETITIVE RIG ARCHITECTURE",
                  body: "Custom high-performance desktop configurations paired with tournament-oriented peripherals and generous low-DPI mouse surface area.",
                },
                {
                  icon: Network,
                  title: "ACT FIBERNET BACKBONE",
                  body: "Official Internet Partner connectivity engineered for packet stability across simultaneous ranked lobbies and tournament servers.",
                },
                {
                  icon: Users,
                  title: "5-STACK SQUAD ALIGNMENT",
                  body: "Side-by-side station geometry built for tactical shooter scrims, MOBA team coordination, and Hyderabad community brackets.",
                },
                {
                  icon: Shield,
                  title: "ANTI-GLARE DARK OPTICS",
                  body: "Indirect architectural linear lighting eliminates monitor reflections and eye fatigue across multi-hour competitive sessions.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="border border-[#292D29] bg-[#141714] p-6"
                  >
                    <Icon className="h-5 w-5 text-[#B7F529]" />
                    <h2 className="mt-4 text-base font-extrabold uppercase">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#858B83]">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Guides & Zones + FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-3xl font-extrabold uppercase">
            PC GAMING IN HYDERABAD — FAQS
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PC_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="border border-[#292D29] bg-[#141714] p-6"
              >
                <h3 className="text-base font-extrabold uppercase text-[#F1F0E8]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#292D29] pt-8 text-xs font-bold uppercase tracking-[0.18em]">
            <span className="text-[#858B83]">ALSO EXPLORE AT NRX DISTRICT:</span>
            <div className="flex flex-wrap gap-5 text-[#B7F529]">
              <Link href="/streamer-district" className="hover:text-[#F1F0E8]">
                05 PRIVATE STREAMER CABINS →
              </Link>
              <Link href="/ps5-gaming" className="hover:text-[#F1F0E8]">
                07 PS5 CONSOLE BAYS →
              </Link>
              <Link
                href="/blog/pc-gaming-vs-ps5-console-lounge-experience"
                className="hover:text-[#F1F0E8]"
              >
                PC VS PS5 GUIDE →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
