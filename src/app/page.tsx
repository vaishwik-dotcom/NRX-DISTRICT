"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Layers,
  Radio,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { DistrictCanvas } from "@/components/webgl/DistrictCanvas";
import { NrxSymbol } from "@/components/brand/NrxLogo";
import {
  MonsterPartnerBadge,
  ActifiberPartnerBadge,
} from "@/components/brand/PartnerMarks";
import { MembershipCard3D } from "@/components/brand/MembershipCard3D";
import {
  MagneticButton,
  DiagonalReveal,
  StaggerHeadline,
  AnimatedStat,
  SectionEyebrow,
} from "@/components/ui/MotionPrimitives";
import {
  EXPERIENCE_ZONES,
  BRAND_PERSONALITY,
  VENUE_FACTS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

const CONFIRMED_FACILITIES_TICKER = [
  "HIGH-END PC GAMING STATIONS",
  "07 PLAYSTATION 5 CONSOLES",
  "SIM RACING SIMULATORS",
  "05 EXCLUSIVE STREAMER CABINS",
  "05 PREMIUM SLEEPING PODS",
  "DESIGNATED SMOKING FACILITY",
  "DISTRICT CAFÉ × MONSTER ENERGY",
  "ACTIFIBER OFFICIAL CONNECTIVITY",
  "COMMUNITY & SOCIAL ARENA",
  "RECEPTION & MERCHANDISE",
];

export default function HomePage() {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const activeZone = EXPERIENCE_ZONES[activeZoneIdx];

  return (
    <div className="relative overflow-hidden bg-[#111311]">
      {/* =====================================================================
          HERO SECTION — FULL-SCREEN 3D ARCHITECTURAL MONOLITH & SHADER STAGE
      ===================================================================== */}
      <section className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden border-b border-[#292D29]">
        {/* Interactive 3D WebGL Monolith & Volumetric Diagonal Energy Beam */}
        <DistrictCanvas showMonolith intensity={1.05} />

        {/* Architectural Grid + Signature PDF Page 1 Diagonal Framing Accent */}
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[26%] lg:block"
        >
          <div
            className="absolute inset-0 bg-[#6425E8]/14"
            style={{
              clipPath: "polygon(34% 0%, 100% 0%, 100% 100%, 4% 100%)",
            }}
          />
          <div
            className="absolute inset-0 bg-[#B7F529]/75"
            style={{
              clipPath: "polygon(31.5% 0%, 32.5% 0%, 2.5% 100%, 1.5% 100%)",
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-16 sm:px-10 lg:px-12">
          <div className="max-w-4xl">
            {/* Location & Pre-Launch Telemetry Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-wrap items-center gap-3 border border-[#292D29] bg-[#111311]/85 px-4 py-2 backdrop-blur-sm"
            >
              <span className="inline-block h-2 w-2 bg-[#B7F529]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                PRE-LAUNCH · {VENUE_FACTS.venueAreaDisplay}
              </span>
              <span className="text-[#292D29]">|</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F1F0E8]">
                <MapPin className="h-3.5 w-3.5 text-[#B7F529]" />
                SOMAJIGUDA, HYDERABAD
              </span>
            </motion.div>

            {/* Primary Brand Headline */}
            <div className="mt-7">
              <StaggerHeadline
                text="PLAY BEYOND THE GRID."
                as="h1"
                highlightWords={["GRID."]}
                className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.4rem] leading-[0.95]"
              />
            </div>

            {/* Supporting Brand Statement */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 max-w-2xl text-base sm:text-xl font-semibold uppercase tracking-[0.18em] text-[#F1F0E8]"
            >
              MORE THAN A CAFÉ. A GAMING DISTRICT.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#858B83]"
            >
              6,250 sq. ft. of underground competitive architecture arriving at Central Plaza, Somajiguda. High-end PC stations, seven PS5 consoles, sim racing cockpits, five private streamer cabins, and five sleeping pods under one roof.
            </motion.p>

            {/* Primary Conversion & Exploration CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="/access" variant="primary">
                <span>GET EARLY ACCESS</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton href="/experiences" variant="secondary">
                <span>EXPLORE EXPERIENCES</span>
                <ChevronRight className="h-4 w-4" />
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom Hero Architecture Strip */}
        <div className="relative z-10 border-t border-[#292D29]/80 bg-[#111311]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-12 text-[11px] font-bold uppercase tracking-[0.24em]">
            <div className="flex items-center gap-3 text-[#F1F0E8]">
              <NrxSymbol color="acid" className="h-4 w-auto" />
              <span>CENTRAL PLAZA · SOMAJIGUDA · HYDERABAD</span>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-[#858B83]">
              <span>
                OFFICIAL BEVERAGE:{" "}
                <strong className="text-[#B7F529]">MONSTER ENERGY</strong>
              </span>
              <span className="hidden sm:inline text-[#292D29]">|</span>
              <span>
                OFFICIAL INTERNET:{" "}
                <strong className="text-[#F1F0E8]">ACTIFIBER</strong>
              </span>
              <span className="hidden md:inline text-[#292D29]">|</span>
              <span className="text-[#F1F0E8]">POWERED BY NOLAG</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ARCHITECTURAL TICKER — ALL 10 CONFIRMED VENUE EXPERIENCES
      ===================================================================== */}
      <div className="overflow-hidden border-b border-[#292D29] bg-[#161916] py-3.5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...CONFIRMED_FACILITIES_TICKER, ...CONFIRMED_FACILITIES_TICKER].map(
            (item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.26em] text-[#858B83]"
              >
                <span>{item}</span>
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#B7F529]" />
              </div>
            )
          )}
        </motion.div>
      </div>

      {/* =====================================================================
          SECTION 02 — 6,250 SQ. FT. SCALE & VERIFIED VENUE TELEMETRY
      ===================================================================== */}
      <section className="relative border-b border-[#292D29] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow index="01" label="SCALE & AMBITION" />
              <StaggerHeadline
                text="6,250 SQ. FT. OF SOMETHING DIFFERENT."
                as="h2"
                highlightWords={["6,250", "SQ.", "FT."]}
                className="mt-4 text-3xl sm:text-5xl lg:text-6xl leading-[1.02]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#858B83]">
                THE CITY PLAYS DIFFERENT HERE. Situated at Central Plaza in the heart of Somajiguda, NRX.DISTRICT replaces cramped gaming rooms with an expansive, purpose-engineered underground district uniting competitive play, broadcast studios, rest architecture, and community culture.
              </p>
            </div>
          </div>

          {/* Animated Verified Venue Counters */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatedStat
              value={6250}
              suffix="SQ. FT."
              label="TOTAL VENUE FOOTPRINT"
              sublabel="Central Plaza, Somajiguda, Hyderabad"
            />
            <AnimatedStat
              value={7}
              padZero
              label="PLAYSTATION 5 CONSOLES"
              sublabel="Dedicated sunken console lounge bays"
            />
            <AnimatedStat
              value={5}
              padZero
              label="EXCLUSIVE STREAMER CABINS"
              sublabel="Private creator & broadcast studios"
            />
            <AnimatedStat
              value={5}
              padZero
              label="PREMIUM SLEEPING PODS"
              sublabel="Dedicated rest & recovery capsules"
            />
          </div>

          {/* 7 Brand Personality Pillars from Brand Guidelines PDF Page 2 */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
              POSITIONING:
            </span>
            {BRAND_PERSONALITY.map((trait) => (
              <span
                key={trait}
                className="border border-[#292D29] bg-[#111311] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — INTERACTIVE DIRECTIONAL WAYFINDING & EXPERIENCE ZONES
          (Inspired directly by Brand Guidelines PDF Page 6 & Page 9)
      ===================================================================== */}
      <section className="relative border-b border-[#292D29] bg-[#131613] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow index="02" label="VENUE & EXPERIENCE ZONES" />
              <StaggerHeadline
                text="ONE DESIGN LANGUAGE. SIX SIGNATURE ZONES."
                as="h2"
                highlightWords={["SIX", "ZONES."]}
                className="mt-4 text-3xl sm:text-5xl leading-[1.04]"
              />
            </div>
            <MagneticButton href="/experiences" variant="secondary">
              <span>VIEW ALL EXPERIENCES</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          {/* Interactive Architectural Wayfinding Console */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            {/* Left Directional Signage Selector (PDF Page 9 Wayfinding homage) */}
            <div className="flex flex-col justify-between border border-[#292D29] bg-[#111311] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#858B83]">
                  DIRECTIONAL SIGNAGE // SELECT ZONE
                </div>
                <div className="mt-5 divide-y divide-[#292D29]">
                  {EXPERIENCE_ZONES.map((zone, idx) => {
                    const selected = idx === activeZoneIdx;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setActiveZoneIdx(idx)}
                        onMouseEnter={() => setActiveZoneIdx(idx)}
                        className={cn(
                          "group flex w-full items-center justify-between py-4 text-left transition-colors cursor-pointer",
                          selected
                            ? "text-[#B7F529]"
                            : "text-[#F1F0E8] hover:text-[#B7F529]"
                        )}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="font-mono text-xs font-bold text-[#858B83] group-hover:text-[#B7F529]">
                            {zone.number}
                          </span>
                          <span className="text-base sm:text-lg font-extrabold uppercase tracking-[0.06em]">
                            {zone.title}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "font-mono text-lg transition-transform duration-300",
                            selected
                              ? "translate-x-1 text-[#B7F529]"
                              : "text-[#858B83]"
                          )}
                        >
                          {zone.directionArrow}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 border-t border-[#292D29] pt-5 text-[11px] uppercase tracking-[0.2em] text-[#858B83]">
                INTERIOR DIRECTION: INDUSTRIAL ARCHITECTURE · MATTE BLACK SURFACES · GRAPHITE FLOORING · ACID GREEN ACCENTS · CONTROLLED PURPLE LIGHTING
              </div>
            </div>

            {/* Right Animated Visual Viewport with Diagonal Masking */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone.id}
                  initial={{
                    opacity: 0,
                    clipPath: "polygon(6% 0%, 100% 0%, 100% 100%, 0% 100%)",
                  }}
                  animate={{
                    opacity: 1,
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col justify-between border border-[#292D29] bg-[#111311] overflow-hidden"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#191C19]">
                    <Image
                      src={activeZone.image}
                      alt={activeZone.visualCaption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      priority={activeZoneIdx === 0}
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111311] via-[#111311]/25 to-transparent" />

                    {/* Top-left & Bottom-right architectural frame labels */}
                    <div className="absolute left-4 top-4 border border-[#292D29] bg-[#111311]/88 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                      {activeZone.code}
                    </div>
                    <div className="absolute bottom-3 right-4 bg-[#111311]/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                      {activeZone.visualCaption}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="text-xs font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                      {activeZone.subtitle}
                    </div>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.01em] text-[#F1F0E8]">
                      {activeZone.headline}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#858B83]">
                      {activeZone.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292D29] pt-5">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F1F0E8]">
                        {activeZone.statusNote}
                      </span>
                      <Link
                        href={activeZone.ctaHref}
                        className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#B7F529] hover:text-[#F1F0E8] transition-colors"
                      >
                        <span>{activeZone.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — CREATOR CABINS & RECOVERY PODS DUAL SPOTLIGHT
      ===================================================================== */}
      <section className="relative border-b border-[#292D29] py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6425E8]/14 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow
            index="03"
            label="BEYOND CONVENTIONAL GAMING"
            accent="purple"
          />
          <StaggerHeadline
            text="BUILT FOR CREATORS. ENGINEERED FOR ENDURANCE."
            as="h2"
            highlightWords={["CREATORS.", "ENDURANCE."]}
            className="mt-4 text-3xl sm:text-5xl leading-[1.04] max-w-4xl"
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* Streamer District Feature */}
            <DiagonalReveal className="group flex flex-col justify-between border border-[#292D29] bg-[#141714] overflow-hidden transition-colors hover:border-[#6425E8]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/zones/streamer-cabin.jpg"
                  alt="Conceptual Architectural Render — Five Exclusive Streamer Cabins"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141714] via-transparent to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 border border-[#6425E8]/70 bg-[#111311]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F1F0E8]">
                  <Radio className="h-3.5 w-3.5 text-[#B7F529]" />
                  <span>05 EXCLUSIVE STREAMER CABINS</span>
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <div className="text-xs font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                  PAGE 04 // STREAMER DISTRICT
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase text-[#F1F0E8]">
                  FIVE PRIVATE CREATOR SPACES.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  Dedicated broadcast-oriented creator cabins designed around privacy, studio lighting discipline, and uninterrupted livestream production inside the District.
                </p>
                <div className="mt-7">
                  <MagneticButton href="/streamer-district" variant="purple">
                    <span>ENTER STREAMER DISTRICT</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </DiagonalReveal>

            {/* Sleeping Pods & Lifestyle Feature */}
            <DiagonalReveal
              delay={0.12}
              className="group flex flex-col justify-between border border-[#292D29] bg-[#141714] overflow-hidden transition-colors hover:border-[#B7F529]/60"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/zones/sleeping-pods.jpg"
                  alt="Conceptual Architectural Render — Five Premium Sleeping Pods"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141714] via-transparent to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 border border-[#292D29] bg-[#111311]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                  <Layers className="h-3.5 w-3.5 text-[#B7F529]" />
                  <span>05 PREMIUM SLEEPING PODS</span>
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <div className="text-xs font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                  PAGE 05 // DISTRICT LIFESTYLE
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase text-[#F1F0E8]">
                  GAME HARD. RESET. REPEAT.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  Five dedicated recovery sleeping pods, an enclosed designated smoking facility kept strictly separate from gaming floors, and social lounge zones built for extended stays.
                </p>
                <div className="mt-7">
                  <MagneticButton href="/lifestyle" variant="secondary">
                    <span>EXPLORE DISTRICT LIFESTYLE</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </DiagonalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — OFFICIAL PARTNERSHIPS & BRAND ARCHITECTURE
      ===================================================================== */}
      <section className="relative border-b border-[#292D29] bg-[#131613] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow index="04" label="OFFICIAL ALLIANCES" />
              <StaggerHeadline
                text="POWERED BY THE RIGHT ENERGY."
                as="h2"
                highlightWords={["ENERGY."]}
                className="mt-4 text-3xl sm:text-5xl leading-[1.04]"
              />
            </div>
            <MagneticButton href="/partners" variant="secondary">
              <span>PARTNERSHIP SHOWCASE</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <MonsterPartnerBadge size="lg" />
            <ActifiberPartnerBadge size="lg" />
          </div>

          {/* Master Brand Architecture Strip */}
          <div className="mt-6 grid gap-6 border border-[#292D29] bg-[#111311] p-7 sm:grid-cols-3 sm:p-9">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                DESTINATION IDENTITY
              </div>
              <div className="mt-1.5 text-xl font-extrabold uppercase tracking-[0.08em] text-[#F1F0E8]">
                NRX.DISTRICT
              </div>
            </div>
            <div className="border-t border-[#292D29] pt-4 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#858B83]">
                OPERATIONAL ENGINE
              </div>
              <div className="mt-1.5 text-xl font-extrabold uppercase tracking-[0.08em] text-[#F1F0E8]">
                POWERED BY <span className="text-[#B7F529]">NOLAG</span>
              </div>
            </div>
            <div className="border-t border-[#292D29] pt-4 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#858B83]">
                MASTER ORGANISATION
              </div>
              <div className="mt-1.5 text-xl font-extrabold uppercase tracking-[0.08em] text-[#F1F0E8]">
                BY <span className="text-[#B7F529]">NRX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — PRE-LAUNCH ANNOUNCEMENT & EARLY-ACCESS MEMBERSHIP CTA
      ===================================================================== */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 border border-[#292D29] bg-[#141714] p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border border-[#B7F529]/40 bg-[#B7F529]/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>PRE-LAUNCH PHASE · LAUNCH DATE ANNOUNCING SOON</span>
              </div>

              <StaggerHeadline
                text="THE NEXT LEVEL IS A PLACE."
                as="h2"
                highlightWords={["PLACE."]}
                className="mt-5 text-3xl sm:text-5xl lg:text-6xl leading-[1.02]"
              />

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#858B83]">
                Official opening date countdown activates upon final venue lock at Central Plaza, Somajiguda. Register on the Founding Access List to receive priority entry invitations, first-wave creator cabin bookings, and pre-launch updates.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href="/access" variant="primary">
                  <span>GET ON THE LIST</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="/story" variant="secondary">
                  <span>READ OUR VISION</span>
                </MagneticButton>
              </div>
            </div>

            {/* Interactive 3D Membership Card Preview (from Brand PDF Page 10) */}
            <div className="flex justify-center lg:col-span-5">
              <MembershipCard3D />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
