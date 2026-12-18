"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Play } from "lucide-react";
import { NrxSymbol } from "@/components/brand/NrxLogo";
import { BrandHierarchySignature } from "@/components/brand/PartnerMarks";
import { DISTRICT_ROUTES, VENUE_FACTS } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/MotionPrimitives";

export function SiteFooter({
  onReplayIntro,
}: {
  onReplayIntro: () => void;
}) {
  return (
    <footer className="relative overflow-hidden border-t border-[#292D29] bg-[#111311] text-[#F1F0E8]">
      {/* Subtle architectural background grid + diagonal accent */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#6425E8]/12 blur-[140px]" />

      {/* Top Pre-Launch Footer Conversion Banner */}
      <div className="relative z-10 border-b border-[#292D29]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:px-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.28em] text-[#B7F529]">
              PRE-LAUNCH REGISTRATION · SOMAJIGUDA, HYDERABAD
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
              BE THERE BEFORE THE DOORS OPEN.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href="/access" variant="primary">
              <span>GET EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2.5 border border-[#292D29] px-5 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#858B83] transition-colors hover:border-[#B7F529] hover:text-[#F1F0E8] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 text-[#B7F529]" />
              <span>REPLAY INTRO</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Brand Architecture, Navigation & Official Partners Grid */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-16 pb-24 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Full Brand Signature (NRX.DISTRICT / POWERED BY NOLAG / BY NRX) */}
          <div className="lg:col-span-5">
            <BrandHierarchySignature />
            <p className="mt-6 max-w-md text-sm font-semibold uppercase tracking-[0.22em] text-[#B7F529]">
              {VENUE_FACTS.primaryTagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#858B83]">
              A 6,250 sq. ft. premium urban gaming, esports, creator, and lifestyle destination engineered for Hyderabad&apos;s competitive and creative community.
            </p>

            <div className="mt-6 flex items-start gap-3 border border-[#292D29] bg-[#111311]/90 p-4 max-w-md">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F529]" />
              <div className="text-xs uppercase tracking-[0.18em]">
                <Link href="/contact" className="font-bold text-[#F1F0E8] hover:text-[#B7F529] transition-colors">
                  CENTRAL PLAZA · RAJ BHAVAN RD · SOMAJIGUDA
                </Link>
                <div className="mt-1 text-[#858B83]">
                  HYDERABAD · TELANGANA 500082 · INDIA
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: All District Pages & Hyderabad Gaming Hubs */}
          <div className="lg:col-span-4">
            <div className="text-xs font-bold uppercase tracking-[0.28em] text-[#858B83]">
              DISTRICT DIRECTORY
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {DISTRICT_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="group inline-flex items-center gap-2 py-0.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F1F0E8]/85 transition-colors hover:text-[#B7F529]"
                  >
                    <span className="font-mono text-[10px] text-[#858B83] group-hover:text-[#B7F529]">
                      {route.index}
                    </span>
                    <span>{route.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#292D29] pt-5 text-xs font-bold uppercase tracking-[0.28em] text-[#858B83]">
              HYDERABAD GAMING HUBS
            </div>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs font-semibold uppercase tracking-[0.14em]">
              <li>
                <Link href="/gaming-cafe-hyderabad" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  Gaming Cafe Hyderabad
                </Link>
              </li>
              <li>
                <Link href="/gaming-cafe-somajiguda" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  Somajiguda Location
                </Link>
              </li>
              <li>
                <Link href="/pc-gaming" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  PC Gaming Arena
                </Link>
              </li>
              <li>
                <Link href="/ps5-gaming" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  PS5 Gaming Lounge
                </Link>
              </li>
              <li>
                <Link href="/racing-simulators" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  Racing Simulators
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  Esports &amp; Gaming Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#858B83] hover:text-[#B7F529] transition-colors">
                  Map &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Partnerships & Pre-Launch Status */}
          <div className="lg:col-span-3">
            <div className="text-xs font-bold uppercase tracking-[0.28em] text-[#858B83]">
              OFFICIAL PARTNERSHIPS
            </div>
            <div className="mt-5 space-y-3">
              <Link
                href="/partners"
                className="block border border-[#292D29] bg-[#292D29]/25 p-4 transition-colors hover:border-[#B7F529]/60"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                  OFFICIAL BEVERAGE PARTNER
                </div>
                <div className="mt-1 text-sm font-extrabold uppercase tracking-[0.16em] text-[#F1F0E8]">
                  MONSTER ENERGY
                </div>
              </Link>

              <Link
                href="/partners"
                className="block border border-[#292D29] bg-[#292D29]/25 p-4 transition-colors hover:border-[#6425E8]/70"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#858B83]">
                  OFFICIAL INTERNET PARTNER
                </div>
                <div className="mt-1 text-sm font-extrabold uppercase tracking-[0.16em] text-[#F1F0E8]">
                  ACTIFIBER
                </div>
              </Link>
            </div>

            <div className="mt-5 border-t border-[#292D29] pt-4 text-[11px] uppercase tracking-[0.2em] text-[#858B83]">
              <div>STATUS: PRE-LAUNCH PHASE</div>
              <div className="mt-1 text-[#F1F0E8]">
                SOCIAL CHANNELS ANNOUNCING SOON
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Signature Row with Animated Geometric NRX Symbol */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#292D29] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <NrxSymbol color="acid" className="h-6 w-auto" />
            </motion.div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#858B83]">
              © {new Date().getFullYear()} NRX.DISTRICT · SOMAJIGUDA · HYDERABAD · INDIA
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[11px] font-bold uppercase tracking-[0.24em]">
            <span className="text-[#F1F0E8]">POWERED BY NOLAG</span>
            <span className="text-[#292D29]">/</span>
            <span className="text-[#B7F529]">BY NRX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
