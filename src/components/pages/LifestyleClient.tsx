"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, BedDouble, DoorClosed, Users } from "lucide-react";
import {
  DiagonalReveal,
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";

export function LifestyleClient() {
  return (
    <div className="relative bg-[#111311]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="05" label="DISTRICT LIFESTYLE" />
          <StaggerHeadline
            text="GAME HARD. RESET. REPEAT."
            as="h1"
            highlightWords={["RESET.", "REPEAT."]}
            className="mt-5 max-w-4xl text-4xl sm:text-6xl lg:text-7xl leading-[0.98]"
          />
          <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            NRX.DISTRICT is conceived for how players actually spend time together — intense competitive runs balanced by dedicated recovery architecture, social lounges, and thoughtfully separated visitor facilities across 6,250 sq. ft.
          </p>
        </div>
      </section>

      {/* Section 1: Five Premium Sleeping Pods */}
      <section className="border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <DiagonalReveal className="lg:col-span-7">
              <div className="overflow-hidden border border-[#292D29] bg-[#141714]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/zones/sleeping-pods.jpg"
                    alt="Conceptual Architectural Render — Five Premium Sleeping Pods at NRX.DISTRICT"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111311]/85 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 border border-[#292D29] bg-[#111311]/90 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                    <BedDouble className="h-3.5 w-3.5" />
                    <span>05 EXCLUSIVE RECOVERY PODS</span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — SLEEPING POD CORRIDOR</span>
                  <span className="text-[#B7F529]">REST & RECOVERY ZONE</span>
                </div>
              </div>
            </DiagonalReveal>

            <div className="lg:col-span-5">
              <SectionEyebrow index="01" label="THE SLEEPING PODS" />
              <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
                FIVE DEDICATED RECOVERY PODS.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#858B83]">
                Extended gaming sessions, tournament weekends, and late-night creator broadcasts demand real recovery. NRX.DISTRICT features five dedicated sleeping pods recessed inside a quiet, low-luminance architectural corridor so visitors can rest and reset without leaving the venue.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-[#292D29] pt-6">
                <div className="border border-[#292D29] bg-[#141714] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                    CONFIRMED CAPACITY
                  </div>
                  <div className="mt-1 text-lg font-extrabold uppercase text-[#B7F529]">
                    05 PODS
                  </div>
                </div>
                <div className="border border-[#292D29] bg-[#141714] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                    POD SPECIFICATIONS
                  </div>
                  <div className="mt-1 text-sm font-extrabold uppercase text-[#F1F0E8]">
                    ANNOUNCING SOON
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: District Social — More Than A Place To Play */}
      <section className="border-b border-[#292D29] bg-[#131613] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionEyebrow
                index="02"
                label="DISTRICT SOCIAL"
                accent="purple"
              />
              <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
                FIND YOUR PEOPLE. FIND YOUR GAME.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#858B83]">
                NRX.DISTRICT is built around real human connection. Between District Social and District Café featuring Monster Energy, visitors have dedicated communal spaces to debrief after matches, watch international esports broadcasts, meet teammates offline, and build lasting community in Hyderabad.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <MagneticButton href="/access" variant="primary">
                  <span>JOIN THE COMMUNITY LIST</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            <DiagonalReveal className="lg:col-span-7">
              <div className="overflow-hidden border border-[#292D29] bg-[#111311]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/zones/district-social.jpg"
                    alt="Conceptual Architectural Render — District Social & Community Space"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 border border-[#6425E8] bg-[#111311]/90 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#F1F0E8]">
                    <Users className="h-3.5 w-3.5 text-[#B7F529]" />
                    <span>COMMUNITY & SOCIAL ATRIUM</span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL ARCHITECTURAL RENDER — DISTRICT SOCIAL</span>
                  <span className="text-[#F1F0E8]">YOUR GAME. YOUR COMMUNITY.</span>
                </div>
              </div>
            </DiagonalReveal>
          </div>
        </div>
      </section>

      {/* Section 3: Separate Designated Smoking Area (Sober, Factual Facility Notice — Zero Glamorisation) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="border border-[#292D29] bg-[#141714] p-8 sm:p-10 lg:p-12">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#858B83]">
                  <DoorClosed className="h-4 w-4 text-[#858B83]" />
                  <span>03 / VENUE FACILITY SPECIFICATION</span>
                </div>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold uppercase text-[#F1F0E8]">
                  DESIGNATED SMOKING AREA
                </h2>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm sm:text-base leading-relaxed text-[#858B83]">
                  To maintain clean air quality and comfort across all gaming floors, streamer cabins, sleeping pods, and social lounges, NRX.DISTRICT includes a strictly separate, enclosed designated smoking area within the facility plan. All gaming, café, and community zones remain completely smoke-free.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83]">
                  <span className="border border-[#292D29] bg-[#111311] px-3 py-1.5">
                    PHYSICALLY SEPARATED ENCLOSURE
                  </span>
                  <span className="border border-[#292D29] bg-[#111311] px-3 py-1.5">
                    100% SMOKE-FREE GAMING & SOCIAL ZONES
                  </span>
                  <span className="border border-[#292D29] bg-[#111311] px-3 py-1.5">
                    ADULT VISITOR FACILITY COMPLIANCE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
