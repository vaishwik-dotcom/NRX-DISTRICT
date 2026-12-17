"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Radio,
  Lock,
  VolumeX,
  Sparkles,
  Users,
} from "lucide-react";
import {
  DiagonalReveal,
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

interface CabinProfile {
  id: string;
  code: string;
  name: string;
  focus: string;
  summary: string;
  environmentNotes: string[];
}

const STREAMER_CABINS: CabinProfile[] = [
  {
    id: "cabin-01",
    code: "CABIN 01 // SOLO BROADCAST",
    name: "CREATOR SUITE 01",
    focus: "DEDICATED SOLO LIVESTREAM PRODUCTION",
    summary:
      "Engineered for uninterrupted daily broadcasts and marathon competitive grinds inside a private enclosed studio footprint.",
    environmentNotes: [
      "Enclosed dark architectural glass & baffle geometry",
      "Controlled studio background framing with acid-green edge trim",
      "Direct Actifiber Official Internet Partner line routing",
    ],
  },
  {
    id: "cabin-02",
    code: "CABIN 02 // COMPETITIVE POV",
    name: "CREATOR SUITE 02",
    focus: "RANKED & TOURNAMENT STREAMING",
    summary:
      "Built for competitive players broadcasting high-stakes matches in distraction-free isolation away from the main floor.",
    environmentNotes: [
      "Privacy-first sightline separation from public walkways",
      "Anti-glare matte charcoal interior surface treatment",
      "Broadcast hardware suite revealing ahead of launch",
    ],
  },
  {
    id: "cabin-03",
    code: "CABIN 03 // STUDIO ATMOSPHERE",
    name: "CREATOR SUITE 03",
    focus: "VARIETY & FULL-CAMERA CONTENT",
    summary:
      "Sculpted three-dimensional dark acoustic wall reliefs with indirect Cyber Purple studio wash tailored for on-camera presence.",
    environmentNotes: [
      "Signature NRX dark sculptural wall relief backdrop",
      "Controlled indirect Cyber Purple & Acid Green accent lighting",
      "Ergonomic cantilevered studio desk architecture",
    ],
  },
  {
    id: "cabin-04",
    code: "CABIN 04 // WATCH-PARTY & CAST",
    name: "CREATOR SUITE 04",
    focus: "ESPORTS CO-STREAMING & COMMENTARY",
    summary:
      "Positioned for live tournament co-streams, community watch-alongs, and match commentary from inside Hyderabad's gaming district.",
    environmentNotes: [
      "Isolated environment designed for clean vocal focus",
      "Seamless access to District Café & Monster Energy refuels",
      "Hardware manifest scheduled for pre-launch announcement",
    ],
  },
  {
    id: "cabin-05",
    code: "CABIN 05 // CREATOR RESIDENCY",
    name: "CREATOR SUITE 05",
    focus: "EXTENDED CREATOR SESSIONS & COLLABORATIONS",
    summary:
      "Designed for visiting creators, residency drops, and special broadcast events hosted out of Central Plaza, Somajiguda.",
    environmentNotes: [
      "Adjacent access to District lifestyle & recovery amenities",
      "Distinctive underground architectural visual signature",
      "Priority booking access for registered founding creators",
    ],
  },
];

export function StreamerClient() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const cabin = STREAMER_CABINS[selectedIdx];

  return (
    <div className="relative overflow-hidden bg-[#111311]">
      {/* Dramatic Cyber Purple Studio Key-Light Atmosphere */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full bg-[#6425E8]/22 blur-[170px]" />
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />

      {/* Hero Section */}
      <section className="relative border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="inline-flex items-center gap-3 border border-[#6425E8]/60 bg-[#6425E8]/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#F1F0E8]">
            <span className="h-2 w-2 rounded-full bg-[#B7F529] animate-pulse" />
            <span>04 / STREAMER DISTRICT · FIVE PRIVATE CREATOR SPACES</span>
          </div>

          <StaggerHeadline
            text="YOUR STAGE. YOUR AUDIENCE. YOUR DISTRICT."
            as="h1"
            highlightWords={["STAGE.", "DISTRICT."]}
            className="mt-6 max-w-5xl text-4xl sm:text-6xl lg:text-7xl leading-[0.97]"
          />

          <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            Content creation demands more than a corner desk. NRX.DISTRICT introduces five dedicated, enclosed streamer cabins engineered with privacy-oriented dark architecture, controlled studio lighting, and reliable Actifiber connectivity.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="/access?zone=Streamer%20Cabins" variant="primary">
              <span>APPLY FOR CREATOR EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/the-setup" variant="purple">
              <span>INSPECT DISTRICT INFRASTRUCTURE</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Main Architectural Studio Visual + 5-Cabin Interactive Console */}
      <section className="relative border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Large Studio Cabin Render */}
            <DiagonalReveal className="lg:col-span-7">
              <div className="relative overflow-hidden border border-[#292D29] bg-[#141714]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src="/images/zones/streamer-cabin.jpg"
                    alt="Conceptual Architectural Render — NRX.DISTRICT Exclusive Streamer Cabin"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111311] via-transparent to-transparent" />

                  {/* Studio Tally HUD */}
                  <div className="absolute left-5 top-5 flex items-center gap-2.5 border border-[#6425E8] bg-[#111311]/90 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#F1F0E8]">
                    <Radio className="h-3.5 w-3.5 text-[#B7F529]" />
                    <span>{cabin.code}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#292D29] bg-[#111311] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — STREAMER CABIN INTERIOR</span>
                  <span className="text-[#B7F529]">05 CONFIRMED CABINS</span>
                </div>
              </div>
            </DiagonalReveal>

            {/* Right Interactive 5-Cabin Selector */}
            <div className="flex flex-col justify-between border border-[#292D29] bg-[#141714] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B7F529]">
                  SELECT CABIN ARCHITECTURE (01 — 05)
                </div>

                <div className="mt-4 grid grid-cols-5 gap-2">
                  {STREAMER_CABINS.map((item, idx) => {
                    const active = idx === selectedIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={cn(
                          "border py-3 font-mono text-xs font-extrabold uppercase tracking-[0.14em] transition-all cursor-pointer",
                          active
                            ? "border-[#B7F529] bg-[#B7F529] text-[#111311]"
                            : "border-[#292D29] bg-[#111311] text-[#F1F0E8] hover:border-[#6425E8]"
                        )}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={cabin.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="mt-7"
                  >
                    <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#858B83]">
                      {cabin.focus}
                    </div>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold uppercase text-[#F1F0E8]">
                      {cabin.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                      {cabin.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#292D29] pt-5">
                      {cabin.environmentNotes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-xs font-medium text-[#F1F0E8]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B7F529]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Honest Hardware Lock Notice */}
              <div className="mt-8 flex items-start gap-3 border border-[#292D29] bg-[#111311] p-4">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F529]" />
                <div className="text-[11px] leading-relaxed text-[#858B83]">
                  <strong className="uppercase tracking-[0.16em] text-[#F1F0E8]">
                    EQUIPMENT MANIFEST LOCKED:
                  </strong>{" "}
                  Exact capture, audio, camera, and PC specifications for all five cabins will be published upon final pre-launch commissioning.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creator Design Pillars */}
      <section className="border-b border-[#292D29] bg-[#131613] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow
            index="02"
            label="CREATOR DESIGN PRINCIPLES"
            accent="purple"
          />
          <StaggerHeadline
            text="DESIGNED AROUND SOUND, PRIVACY AND PRESENCE."
            as="h2"
            highlightWords={["PRIVACY", "PRESENCE."]}
            className="mt-4 max-w-4xl text-3xl sm:text-5xl leading-[1.04]"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="border border-[#292D29] bg-[#111311] p-7 sm:p-8">
              <VolumeX className="h-6 w-6 text-[#B7F529]" />
              <h3 className="mt-5 text-xl font-extrabold uppercase text-[#F1F0E8]">
                ENCLOSED PRIVACY
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                Separated from the main competitive floor so creators can speak, cast, and engage their chat without crowd bleed or background distraction.
              </p>
            </div>

            <div className="border border-[#292D29] bg-[#111311] p-7 sm:p-8">
              <Sparkles className="h-6 w-6 text-[#6425E8]" />
              <h3 className="mt-5 text-xl font-extrabold uppercase text-[#F1F0E8]">
                CAMERA-READY ARCHITECTURE
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                Every angle inside the cabin reflects the NRX.DISTRICT identity — dark faceted surfaces, controlled purple wash, and razor-thin acid-green architectural light lines.
              </p>
            </div>

            <div className="border border-[#292D29] bg-[#111311] p-7 sm:p-8">
              <Users className="h-6 w-6 text-[#B7F529]" />
              <h3 className="mt-5 text-xl font-extrabold uppercase text-[#F1F0E8]">
                CREATOR COMMUNITY
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                Step outside your cabin directly into Hyderabad&apos;s gaming community — collaborate with fellow streamers, host community lobbies, and recharge at District Café.
              </p>
            </div>
          </div>

          {/* Creator Early Access Banner */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-[#6425E8]/60 bg-gradient-to-r from-[#111311] via-[#171324] to-[#111311] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                HYDERABAD CREATOR ROSTER · PRE-LAUNCH
              </div>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase text-[#F1F0E8]">
                CLAIM PRIORITY STREAMER CABIN ACCESS.
              </h3>
            </div>
            <MagneticButton href="/access?zone=Streamer%20Cabins" variant="primary">
              <span>REGISTER AS CREATOR</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
