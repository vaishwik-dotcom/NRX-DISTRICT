"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BRAND_PERSONALITY } from "@/lib/constants";
import { MembershipCard3D } from "@/components/brand/MembershipCard3D";
import {
  DiagonalReveal,
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";

export function StoryClient() {
  return (
    <div className="relative bg-[#111311]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#6425E8]/18 blur-[160px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="07" label="BRAND FOUNDATION & MANIFESTO" />
          <StaggerHeadline
            text="BUILT FOR PLAYERS. DRIVEN BY COMPETITION. CONNECTED BY CULTURE."
            as="h1"
            highlightWords={["PLAYERS.", "COMPETITION.", "CULTURE."]}
            className="mt-5 max-w-6xl text-4xl sm:text-6xl lg:text-7xl leading-[0.98]"
          />
          <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            NRX.DISTRICT was born from a clear conviction: Hyderabad&apos;s gaming community deserves an architectural landmark — a destination with the gravity, craft, and cultural pulse of an international arena.
          </p>
        </div>
      </section>

      {/* Brand Foundation Pillars (Exact Vision, Mission, Promise from PDF Page 2) */}
      <section className="border-b border-[#292D29] bg-[#131613] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="01" label="BRAND FOUNDATION" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "VISION",
                copy: "Make NRX.DISTRICT a recognisable gaming and esports destination, starting in Hyderabad and growing into a larger community network.",
              },
              {
                title: "MISSION",
                copy: "Create accessible, premium and engaging gaming experiences while building a strong community around gaming and esports.",
              },
              {
                title: "PROMISE",
                copy: "A place where gaming becomes an experience, competition becomes a culture and communities find their home.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="relative border border-[#292D29] bg-[#292D29]/35 p-8 sm:p-10"
              >
                {/* Exact PDF Page 2 Top Acid-Green Bar */}
                <div className="absolute inset-x-0 top-0 h-[3px] bg-[#B7F529]" />
                <h2 className="text-2xl font-extrabold uppercase tracking-[0.04em] text-[#F1F0E8]">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F1F0E8]/85">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>

          {/* Positioning & 7 Personality Badges (Exact PDF Page 2 layout) */}
          <div className="mt-12 border border-[#292D29] bg-[#111311] p-7 sm:p-9">
            <div className="text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
              POSITIONING: PREMIUM URBAN GAMING DESTINATION
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {BRAND_PERSONALITY.map((pill) => (
                <span
                  key={pill}
                  className="border border-[#858B83]/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1F0E8]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Merchandise, Membership & Streetwear Culture (PDF Page 7 & Page 10) */}
      <section className="border-b border-[#292D29] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <DiagonalReveal className="lg:col-span-6">
              <div className="overflow-hidden border border-[#292D29] bg-[#141714]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/zones/reception-merch.jpg"
                    alt="Conceptual Architectural Render — NRX.DISTRICT Reception & Streetwear Gallery"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292D29] bg-[#111311] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CONCEPTUAL RENDER — RECEPTION & MERCHANDISE</span>
                  <span className="text-[#B7F529]">WELCOME TO THE DISTRICT.</span>
                </div>
              </div>
            </DiagonalReveal>

            <div className="lg:col-span-6">
              <SectionEyebrow index="02" label="CULTURE & IDENTITY" />
              <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold uppercase text-[#F1F0E8]">
                A STREETWEAR & MEMBERSHIP ECOSYSTEM.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#858B83]">
                From minimal matte-black hoodies, tees, caps, and team jerseys to limited tournament drops and physical + digital District Membership cards, NRX.DISTRICT extends beyond the screen into an unmistakable urban identity.
              </p>

              <div className="mt-8 flex justify-start">
                <MembershipCard3D />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Monument — Central Plaza, Somajiguda */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 border border-[#B7F529]/50 bg-[#141714] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                <MapPin className="h-4 w-4" />
                <span>THE DESTINATION ADDRESS</span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold uppercase text-[#F1F0E8]">
                CENTRAL PLAZA, SOMAJIGUDA, HYDERABAD
              </h2>
              <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#858B83]">
                TELANGANA, INDIA · 6,250 SQ. FT. · POWERED BY NOLAG · BY NRX
              </p>
            </div>
            <MagneticButton href="/access" variant="primary">
              <span>ENTER THE FOUNDING LIST</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
