"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { EXPERIENCE_ZONES } from "@/lib/constants";
import {
  DiagonalReveal,
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function ExperiencesClient() {
  return (
    <div className="relative bg-[#111311]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 bg-[#6425E8]/15 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="02" label="EXPERIENCE ARCHITECTURE" />
          <StaggerHeadline
            text="ONE DISTRICT. INFINITE EXPERIENCES."
            as="h1"
            highlightWords={["INFINITE", "EXPERIENCES."]}
            className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl leading-[0.98]"
          />
          <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            Across 6,250 sq. ft. at Central Plaza, Somajiguda, every zone in NRX.DISTRICT is engineered with a single cohesive architectural language — matte charcoal steel, graphite stone, precision acid-green sightlines, and zero visual clutter.
          </p>

          {/* Sticky / Quick Jump Wayfinding Strip */}
          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {EXPERIENCE_ZONES.map((zone) => (
              <a
                key={zone.id}
                href={`#${zone.id}`}
                className="group flex items-center justify-between border border-[#292D29] bg-[#141714] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529]"
              >
                <span>
                  <span className="mr-1.5 font-mono text-[10px] text-[#858B83] group-hover:text-[#B7F529]">
                    {zone.number}
                  </span>
                  {zone.title.replace("NRX ", "")}
                </span>
                <span className="font-mono text-[#B7F529]">
                  {zone.directionArrow}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Full-Width Chapters for All 6 Experience Zones */}
      <div className="divide-y divide-[#292D29]">
        {EXPERIENCE_ZONES.map((zone, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={zone.id}
              id={zone.id}
              className="relative scroll-mt-24 py-20 sm:py-28"
            >
              <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Architectural Render Panel */}
                  <DiagonalReveal
                    className={cn(
                      "lg:col-span-7",
                      reversed && "lg:order-2"
                    )}
                  >
                    <div className="group relative overflow-hidden border border-[#292D29] bg-[#161916] clip-diagonal-tr">
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src={zone.image}
                          alt={zone.visualCaption}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111311]/90 via-transparent to-transparent" />
                      </div>

                      {/* Top Technical Marker */}
                      <div className="absolute left-5 top-5 flex items-center gap-3 border border-[#292D29] bg-[#111311]/90 px-3.5 py-1.5">
                        <span
                          className={cn(
                            "h-2 w-2",
                            zone.accent === "green"
                              ? "bg-[#B7F529]"
                              : "bg-[#6425E8]"
                          )}
                        />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#F1F0E8]">
                          {zone.code}
                        </span>
                      </div>

                      {/* Honest Conceptual Architectural Label */}
                      <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                        <span>{zone.visualCaption}</span>
                        <span className="text-[#B7F529]">6,250 SQ. FT. MASTERPLAN</span>
                      </div>
                    </div>
                  </DiagonalReveal>

                  {/* Zone Narrative & Verified Highlights */}
                  <div
                    className={cn(
                      "lg:col-span-5",
                      reversed && "lg:order-1"
                    )}
                  >
                    <div className="inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                      <span>ZONE {zone.number}</span>
                      <span className="text-[#292D29]">/</span>
                      <span className="text-[#858B83]">{zone.subtitle}</span>
                    </div>

                    <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
                      {zone.title}
                    </h2>

                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[#B7F529]">
                      {zone.headline}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#858B83]">
                      {zone.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#292D29] pt-6">
                      {zone.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-xs sm:text-sm font-medium text-[#F1F0E8]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F529]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border border-[#292D29] bg-[#151815] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#858B83]">
                      {zone.statusNote}
                    </div>

                    <div className="mt-7">
                      <MagneticButton
                        href={zone.ctaHref}
                        variant={zone.accent === "purple" ? "purple" : "primary"}
                      >
                        <span>{zone.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
