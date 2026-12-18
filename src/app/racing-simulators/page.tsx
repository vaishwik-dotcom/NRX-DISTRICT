import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gauge, Trophy, Compass, Flame } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFaqJsonLd,
  buildServiceJsonLd,
  getRouteMetadata,
  type FaqItem,
} from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/racing-simulators");

const SIM_FAQS: FaqItem[] = [
  {
    question: "Where can I try a car racing simulator in Hyderabad?",
    answer:
      "NRX DISTRICT features a dedicated Sim Racing bay at Central Plaza, Raj Bhavan Road, Somajiguda, Hyderabad — equipped with sculpted motorsport simulator cockpits inside an underground tunnel-lit racing zone.",
  },
  {
    question: "Do I need prior sim racing experience to drive at NRX DISTRICT?",
    answer:
      "No. Sim racing sessions at NRX DISTRICT welcome first-time drivers learning braking points and racing lines as well as seasoned virtual motorsport enthusiasts chasing leaderboard lap times.",
  },
  {
    question: "Where can I get notified when simulator rig models and lap challenges launch?",
    answer:
      "Register on /access with 'Sim Racing' selected to receive the pre-launch cockpit hardware reveal and inaugural Hyderabad hot-lap challenge invitations.",
  },
];

export default function RacingSimulatorsPage() {
  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "NRX Sim Racing — Motorsport Racing Simulators in Hyderabad",
            serviceType: "Sim Racing & Driving Simulator Experience",
            description:
              "Dedicated motorsport sim racing cockpits housed inside a dark tunnel-lit bay at NRX DISTRICT, Central Plaza, Somajiguda, Hyderabad.",
            path: "/racing-simulators",
            image: "/images/zones/sim-racing.jpg",
          }),
          buildFaqJsonLd(SIM_FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "EXPERIENCES", path: "/experiences" },
          { name: "RACING SIMULATORS HYDERABAD", path: "/racing-simulators" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#B7F529]">
            ZONE 03 // SIM RACING BAY · SOMAJIGUDA, HYDERABAD
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            RACING SIMULATORS &amp;{" "}
            <span className="text-[#B7F529]">SIM RACING IN HYDERABAD.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#858B83]">
            Experience authentic virtual motorsport without owning a dedicated rig at home. Inside NRX DISTRICT&apos;s Somajiguda facility, sculpted{" "}
            <strong className="text-[#F1F0E8]">sim racing cockpits</strong> put you in a true motorsport driving posture built for apex accuracy, endurance stints, and head-to-head Hyderabad lap rivalries.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/access?zone=Sim%20Racing"
              className="inline-flex items-center gap-3 bg-[#B7F529] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>JOIN SIM RACING EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog/sim-racing-hyderabad-beginners-guide"
              className="inline-flex items-center gap-3 border border-[#292D29] bg-[#141714] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529] clip-diagonal-btn"
            >
              <span>READ BEGINNER&apos;S SIM RACING GUIDE</span>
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
                    src="/images/zones/sim-racing.jpg"
                    alt="Motorsport sim racing cockpit bays inside NRX DISTRICT, Somajiguda, Hyderabad"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — SIM RACING BAY</span>
                  <span className="text-[#B7F529]">MOTORSPORT COCKPITS</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {[
                {
                  icon: Gauge,
                  title: "SCULPTED COCKPIT POSTURE",
                  body: "Rigid seating and pedal/wheel ergonomics designed so braking modulation and steering inputs feel planted lap after lap.",
                },
                {
                  icon: Trophy,
                  title: "HOT-LAP LEADERBOARDS",
                  body: "Compete in weekly circuit time-attacks and head-to-head sprint challenges with Hyderabad's racing community.",
                },
                {
                  icon: Compass,
                  title: "TUNNEL BLADE OPTICS",
                  body: "Linear overhead acid-green light blades inside a darkened bay heighten peripheral speed cues without screen glare.",
                },
                {
                  icon: Flame,
                  title: "NEWCOMER TO ENTHUSIAST",
                  body: "Accessible driving assists for first-time drivers alongside raw manual precision for experienced sim racers.",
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
            SIM RACING IN HYDERABAD — FAQS
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SIM_FAQS.map((faq) => (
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
