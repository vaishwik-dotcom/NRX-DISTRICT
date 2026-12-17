"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Zap, Network, Layers, Shield } from "lucide-react";
import { NrxSymbol } from "@/components/brand/NrxLogo";
import {
  DiagonalReveal,
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";

export function PartnersClient() {
  return (
    <div className="relative bg-[#111311]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="pointer-events-none absolute right-10 top-10 h-96 w-96 rounded-full bg-[#B7F529]/10 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="06" label="OFFICIAL BRAND ASSOCIATIONS" />
          <StaggerHeadline
            text="POWERED BY THE RIGHT ENERGY."
            as="h1"
            highlightWords={["RIGHT", "ENERGY."]}
            className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl leading-[0.98]"
          />
          <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            Building a 6,250 sq. ft. flagship gaming destination in Hyderabad requires partners defined by performance, culture, and infrastructure reliability.
          </p>
        </div>
      </section>

      {/* 01 — MONSTER ENERGY: OFFICIAL BEVERAGE PARTNER */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-24 sm:py-32">
        {/* Controlled energy-inspired dark lighting */}
        <div className="pointer-events-none absolute -left-20 top-1/3 h-96 w-96 rounded-full bg-[#B7F529]/12 blur-[160px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 border border-[#B7F529]/50 bg-[#B7F529]/10 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#B7F529]">
                <Zap className="h-3.5 w-3.5" />
                <span>OFFICIAL BEVERAGE PARTNER</span>
              </div>

              <h2 className="mt-5 text-4xl sm:text-6xl font-extrabold uppercase tracking-[0.04em] text-[#F1F0E8]">
                MONSTER ENERGY
              </h2>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#858B83]">
                Globally synonymous with esports competition, motorsport culture, and underground energy, Monster Energy anchors the beverage experience inside NRX.DISTRICT. From the illuminated District Café counter to community tournament nights, visitors fuel their sessions with the official beverage partner of the District.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border border-[#292D29] bg-[#141714] p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                    VENUE INTEGRATION
                  </div>
                  <div className="mt-1.5 text-sm font-extrabold uppercase text-[#F1F0E8]">
                    DISTRICT CAFÉ & ARENA NIGHTS
                  </div>
                </div>
                <div className="border border-[#292D29] bg-[#141714] p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                    PARTNERSHIP TIER
                  </div>
                  <div className="mt-1.5 text-sm font-extrabold uppercase text-[#F1F0E8]">
                    OFFICIAL BEVERAGE PARTNER
                  </div>
                </div>
              </div>
            </div>

            <DiagonalReveal className="lg:col-span-6">
              <div className="relative overflow-hidden border border-[#292D29] bg-[#141714] clip-diagonal-tr">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/zones/district-cafe.jpg"
                    alt="Conceptual Architectural Render — District Café featuring Monster Energy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111311] via-transparent to-transparent" />
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL RENDER — DISTRICT CAFÉ BEVERAGE BAR</span>
                  <span className="text-[#B7F529]">MONSTER ENERGY</span>
                </div>
              </div>
            </DiagonalReveal>
          </div>
        </div>
      </section>

      {/* 02 — ACTIFIBER: OFFICIAL INTERNET PARTNER */}
      <section className="relative overflow-hidden border-b border-[#292D29] bg-[#131613] py-24 sm:py-32">
        <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#6425E8]/18 blur-[160px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <DiagonalReveal className="order-2 lg:order-1 lg:col-span-6">
              <div className="border border-[#292D29] bg-[#111311] p-8 sm:p-12">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#858B83]">
                  INFRASTRUCTURE BACKBONE // SOMAJIGUDA
                </div>
                {/* Clean Fiber Matrix Graphic */}
                <div className="my-8 space-y-4">
                  {[
                    "NRX PC DISTRICT — COMPETITIVE STATIONS",
                    "STREAMER DISTRICT — 05 BROADCAST CABINS",
                    "CONSOLE DISTRICT — 07 PLAYSTATION 5 BAYS",
                    "SIM RACING — TELEMETRY & MULTIPLAYER GRIDS",
                  ].map((line, i) => (
                    <div
                      key={line}
                      className="flex items-center justify-between border border-[#292D29] bg-[#151815] px-4 py-3.5"
                    >
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F1F0E8]">
                        {line}
                      </span>
                      <span
                        className={
                          i % 2 === 0
                            ? "h-2 w-2 bg-[#B7F529]"
                            : "h-2 w-2 bg-[#6425E8]"
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#858B83]">
                  DEDICATED ENTERPRISE CONNECTIVITY ARCHITECTURE
                </div>
              </div>
            </DiagonalReveal>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 border border-[#6425E8] bg-[#6425E8]/15 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#F1F0E8]">
                <Network className="h-3.5 w-3.5 text-[#B7F529]" />
                <span>OFFICIAL INTERNET PARTNER</span>
              </div>

              <h2 className="mt-5 text-4xl sm:text-6xl font-extrabold uppercase tracking-[0.04em] text-[#F1F0E8]">
                ACTIFIBER
              </h2>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#858B83]">
                In competitive esports and live content broadcasting, infrastructure reliability defines everything. Actifiber powers NRX.DISTRICT as Official Internet Partner — delivering consistent, low-latency connectivity architecture engineered to support simultaneous multiplayer competition and five dedicated streamer cabins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 & 04 — BRAND ARCHITECTURE: POWERED BY NOLAG & BY NRX */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="03" label="BRAND ARCHITECTURE HIERARCHY" />
          <StaggerHeadline
            text="ONE MASTER IDENTITY. CLEAR FOUNDATIONS."
            as="h2"
            highlightWords={["IDENTITY.", "FOUNDATIONS."]}
            className="mt-4 max-w-4xl text-3xl sm:text-5xl leading-[1.04]"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Master Destination */}
            <div className="flex flex-col justify-between border border-[#B7F529] bg-[#141714] p-8 sm:p-10">
              <div>
                <NrxSymbol color="acid" className="h-10 w-auto" />
                <div className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                  01 // DESTINATION BRAND
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.06em] text-[#F1F0E8]">
                  NRX.DISTRICT
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  The flagship 6,250 sq. ft. urban gaming, esports, creator, and lifestyle destination at Central Plaza, Somajiguda, Hyderabad.
                </p>
              </div>
              <div className="mt-8 border-t border-[#292D29] pt-4 text-xs font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                PLAY BEYOND THE GRID.
              </div>
            </div>

            {/* Powered By NOLAG */}
            <div className="flex flex-col justify-between border border-[#292D29] bg-[#141714] p-8 sm:p-10">
              <div>
                <Layers className="h-9 w-9 text-[#B7F529]" />
                <div className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#858B83]">
                  02 // SUPPORTING IDENTITY
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.06em] text-[#F1F0E8]">
                  POWERED BY NOLAG
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  The operational gaming intelligence, competitive standards, and player-first performance ethos underpinning every station inside the District.
                </p>
              </div>
              <div className="mt-8 border-t border-[#292D29] pt-4 text-xs font-bold uppercase tracking-[0.24em] text-[#F1F0E8]">
                POWERED BY NOLAG
              </div>
            </div>

            {/* By NRX */}
            <div className="flex flex-col justify-between border border-[#292D29] bg-[#141714] p-8 sm:p-10">
              <div>
                <Shield className="h-9 w-9 text-[#6425E8]" />
                <div className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#858B83]">
                  03 // ORIGINATING ORGANISATION
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.06em] text-[#F1F0E8]">
                  BY NRX
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  Conceptualised and created by NRX — establishing a long-term gaming and esports community network starting in Hyderabad.
                </p>
              </div>
              <div className="mt-8 border-t border-[#292D29] pt-4 text-xs font-bold uppercase tracking-[0.24em] text-[#F1F0E8]">
                BY NRX
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <MagneticButton href="/access" variant="primary">
              <span>JOIN PRE-LAUNCH ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
