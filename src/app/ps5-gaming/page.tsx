import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gamepad2, Users, Sparkles, Tv } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFaqJsonLd,
  buildServiceJsonLd,
  getRouteMetadata,
  type FaqItem,
} from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/ps5-gaming");

const PS5_FAQS: FaqItem[] = [
  {
    question: "How many PlayStation 5 consoles are available at NRX DISTRICT Hyderabad?",
    answer:
      "NRX DISTRICT features 7 confirmed dedicated Sony PlayStation 5 console stations housed inside sunken dark-graphite lounge bays at Central Plaza, Somajiguda, Hyderabad.",
  },
  {
    question: "Can friends play local multiplayer and couch co-op PS5 games together?",
    answer:
      "Yes. Console District is purpose-built for 1v1 and 2v2 sports rivalries, fighting game brackets, split-screen co-op campaigns, and cinematic single-player sessions in comfortable modular lounge seating.",
  },
  {
    question: "How do I reserve a PS5 lounge bay at NRX DISTRICT?",
    answer:
      "Join the Founding Access list on /access and select 'Console District (PS5)' to receive early booking access and launch schedule notifications.",
  },
];

export default function Ps5GamingPage() {
  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "NRX Console District — 7 PlayStation 5 Gaming Lounge Bays Hyderabad",
            serviceType: "PS5 Gaming Cafe & Console Lounge",
            description:
              "Seven dedicated PlayStation 5 consoles in sunken architectural lounge bays at NRX DISTRICT, Central Plaza, Somajiguda, Hyderabad.",
            path: "/ps5-gaming",
            image: "/images/zones/console-district.jpg",
          }),
          buildFaqJsonLd(PS5_FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "EXPERIENCES", path: "/experiences" },
          { name: "PS5 GAMING HYDERABAD", path: "/ps5-gaming" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#6425E8]/18 blur-[160px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#B7F529]">
            ZONE 02 // CONSOLE DISTRICT · 07 CONFIRMED PS5 STATIONS
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            PS5 GAMING LOUNGE IN HYDERABAD —{" "}
            <span className="text-[#B7F529]">SEVEN DEDICATED BAYS.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#858B83]">
            Console gaming deserves better than cramped plastic chairs in a bright hallway. At Central Plaza, Somajiguda,{" "}
            <strong className="text-[#F1F0E8]">NRX Console District</strong> frames{" "}
            <strong className="text-[#F1F0E8]">seven dedicated PlayStation 5 stations</strong> inside sunken dark-graphite lounge pods engineered for big-screen contrast, acoustic separation, and effortless squad energy.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/access?zone=Console%20District%20(PS5)"
              className="inline-flex items-center gap-3 bg-[#B7F529] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>RESERVE PS5 LOUNGE EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog/ps5-couch-coop-multiplayer-games-hyderabad"
              className="inline-flex items-center gap-3 border border-[#6425E8] bg-[#6425E8]/20 px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F1F0E8] hover:bg-[#6425E8] clip-diagonal-btn"
            >
              <span>BEST PS5 CO-OP GAMES GUIDE</span>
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
                    src="/images/zones/console-district.jpg"
                    alt="PlayStation 5 sunken lounge bays inside NRX Console District, Somajiguda, Hyderabad"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — CONSOLE DISTRICT</span>
                  <span className="text-[#B7F529]">07 PLAYSTATION 5 BAYS</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {[
                {
                  icon: Gamepad2,
                  title: "07 DEDICATED PS5 BAYS",
                  body: "Seven independent PlayStation 5 stations reducing weekend bottleneck waits for solo players, duos, and friend groups.",
                },
                {
                  icon: Users,
                  title: "COUCH RIVALRIES & CO-OP",
                  body: "Modular architectural lounge seating tailored for head-to-head football matches, fighting brackets, and co-op story runs.",
                },
                {
                  icon: Tv,
                  title: "DARK-ROOM CONTRAST",
                  body: "Matte charcoal monolith framing and indirect cove lighting preserve deep blacks and crisp HDR clarity.",
                },
                {
                  icon: Sparkles,
                  title: "CAFE REFUELS STEPS AWAY",
                  body: "Order refreshments from District Cafe featuring Official Beverage Partner Monster Energy right between matches.",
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

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-3xl font-extrabold uppercase">
            PS5 GAMING LOUNGE HYDERABAD — FAQS
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PS5_FAQS.map((faq) => (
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
        </div>
      </section>
    </div>
  );
}
