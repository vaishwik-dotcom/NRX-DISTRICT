"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Gamepad2,
  Gauge,
  Headphones,
  Network,
  Armchair,
  Lock,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import {
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

interface SystemModule {
  id: string;
  code: string;
  title: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  confirmedStatus: string;
  architectureSummary: string;
  confirmedItems: { label: string; value: string }[];
  pendingSlots: { slot: string; status: string }[];
}

const SYSTEM_MODULES: SystemModule[] = [
  {
    id: "pc-infra",
    code: "SYS.01 // PC-ARRAY",
    title: "HIGH-END PC GAMING INFRASTRUCTURE",
    category: "COMPETITIVE COMPUTE FLOOR",
    icon: Cpu,
    confirmedStatus: "CONFIRMED ZONE — NRX PC DISTRICT",
    architectureSummary:
      "Purpose-built competitive desktop stations arranged for both solo ranked play and coordinated 5-player squad alignment, routed over structured low-latency networking.",
    confirmedItems: [
      { label: "ZONE DESIGNATION", value: "NRX PC DISTRICT" },
      { label: "DESK ARCHITECTURE", value: "CANTILEVERED MATTE-DARK STATIONS" },
      { label: "NETWORK ROUTING", value: "ACTIFIBER DEDICATED BACKBONE" },
      { label: "OPERATIONAL STACK", value: "POWERED BY NOLAG" },
    ],
    pendingSlots: [
      { slot: "PROCESSOR & GPU TIER", status: "REVEALING PRE-LAUNCH" },
      { slot: "DISPLAY PANEL MANIFEST", status: "REVEALING PRE-LAUNCH" },
      { slot: "STATION COUNT & TIERS", status: "REVEALING PRE-LAUNCH" },
    ],
  },
  {
    id: "ps5-array",
    code: "SYS.02 // CNS-PS5",
    title: "SEVEN PLAYSTATION 5 CONSOLES",
    category: "CONSOLE ENTERTAINMENT BAY",
    icon: Gamepad2,
    confirmedStatus: "07 CONFIRMED PS5 CONSOLE STATIONS",
    architectureSummary:
      "Seven dedicated PlayStation 5 installations set within dark acoustic lounge bays designed for zero screen glare and high-contrast visual immersion.",
    confirmedItems: [
      { label: "PLATFORM", value: "SONY PLAYSTATION 5" },
      { label: "CONFIRMED QUANTITY", value: "07 DEDICATED CONSOLES" },
      { label: "ENVIRONMENT", value: "SUNKEN DARK GRAPHITE LOUNGE BAYS" },
      { label: "PLAY FORMATS", value: "SOLO · CO-OP · HEAD-TO-HEAD" },
    ],
    pendingSlots: [
      { slot: "DISPLAY DIAGONAL & AUDIO", status: "REVEALING PRE-LAUNCH" },
      { slot: "LAUNCH TITLE LIBRARY", status: "REVEALING PRE-LAUNCH" },
    ],
  },
  {
    id: "sim-rigs",
    code: "SYS.03 // SIM-BAY",
    title: "SIM RACING INFRASTRUCTURE",
    category: "MOTORSPORT SIMULATION",
    icon: Gauge,
    confirmedStatus: "CONFIRMED ZONE — SIM RACING DISTRICT",
    architectureSummary:
      "Dedicated motorsport simulation rigs positioned inside a dark tunnel-lit bay engineered for precision pedal/wheel ergonomics and competitive time-trial culture.",
    confirmedItems: [
      { label: "ZONE DESIGNATION", value: "SIM RACING BAY" },
      { label: "LIGHTING DISCIPLINE", value: "LINEAR ACID-GREEN BLADE OPTICS" },
      { label: "EXPERIENCE FOCUS", value: "COCKPIT MOTORSPORT IMMERSION" },
    ],
    pendingSlots: [
      { slot: "WHEELBASE & PEDAL HARDWARE", status: "COMING SOON" },
      { slot: "CHASSIS & COCKPIT MODEL", status: "COMING SOON" },
      { slot: "DISPLAY CONFIGURATION", status: "COMING SOON" },
    ],
  },
  {
    id: "peripherals",
    code: "SYS.04 // IO-GEAR",
    title: "GAMING PERIPHERALS & AUDIO",
    category: "TACTILE HUMAN INTERFACE",
    icon: Headphones,
    confirmedStatus: "COMPETITIVE GRADE INTERFACE STANDARD",
    architectureSummary:
      "Every touchpoint between player and machine is selected for competitive consistency, durability, and hygienic maintenance across extended sessions.",
    confirmedItems: [
      { label: "DESIGN STANDARD", value: "TOURNAMENT-ORIENTED ERGONOMICS" },
      { label: "CABLE MANAGEMENT", value: "CONCEALED SUB-DESK CHANNELS" },
      { label: "CREATOR ISOLATION", value: "05 PRIVATE STREAMER CABINS" },
    ],
    pendingSlots: [
      { slot: "MOUSE & KEYBOARD LINEUP", status: "REVEALING PRE-LAUNCH" },
      { slot: "HEADSET & STUDIO AUDIO", status: "REVEALING PRE-LAUNCH" },
    ],
  },
  {
    id: "ergonomics",
    code: "SYS.05 // ENV-6250",
    title: "SEATING & ARCHITECTURAL ENVIRONMENT",
    category: "6,250 SQ. FT. SPATIAL ENGINEERING",
    icon: Armchair,
    confirmedStatus: "6,250 SQ. FT. — CENTRAL PLAZA, SOMAJIGUDA",
    architectureSummary:
      "Industrial matte-black surfaces, graphite flooring, calibrated sightlines, five dedicated sleeping pods for rest, and a strictly separate designated smoking area.",
    confirmedItems: [
      { label: "TOTAL VENUE AREA", value: "6,250 SQ. FT." },
      { label: "RECOVERY INFRASTRUCTURE", value: "05 PREMIUM SLEEPING PODS" },
      { label: "SMOKING FACILITY", value: "SEPARATE DESIGNATED ENCLOSURE" },
      { label: "REFRESHMENT FUEL", value: "DISTRICT CAFÉ × MONSTER ENERGY" },
    ],
    pendingSlots: [
      { slot: "COMPETITIVE SEATING SERIES", status: "REVEALING PRE-LAUNCH" },
    ],
  },
  {
    id: "connectivity",
    code: "SYS.06 // NET-ACT",
    title: "ACTIFIBER CONNECTIVITY BACKBONE",
    category: "OFFICIAL INTERNET PARTNER",
    icon: Network,
    confirmedStatus: "OFFICIAL PARTNER — ACTIFIBER",
    architectureSummary:
      "Competitive gaming and live broadcasting rely on unwavering packet stability. Actifiber serves as Official Internet Partner, anchored by NOLAG operational engineering.",
    confirmedItems: [
      { label: "OFFICIAL INTERNET PARTNER", value: "ACTIFIBER" },
      { label: "OPERATIONAL ARCHITECTURE", value: "POWERED BY NOLAG" },
      { label: "PRIORITY ROUTING ZONES", value: "PC · CONSOLE · SIM · 5 CABINS" },
    ],
    pendingSlots: [
      { slot: "COMMISSIONED CIRCUIT TELEMETRY", status: "PUBLISHED AT LAUNCH" },
    ],
  },
];

export function SetupClient() {
  const [activeId, setActiveId] = useState<string>(SYSTEM_MODULES[0].id);
  const current =
    SYSTEM_MODULES.find((m) => m.id === activeId) || SYSTEM_MODULES[0];
  const Icon = current.icon;

  return (
    <div className="relative min-h-screen bg-[#111311]">
      <div className="pointer-events-none absolute inset-0 bg-micro-grid opacity-55" />

      {/* Technical Header */}
      <section className="relative border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <SectionEyebrow index="03" label="SYSTEMS & INFRASTRUCTURE" />
          <StaggerHeadline
            text="ENGINEERED FOR THE GAME."
            as="h1"
            highlightWords={["ENGINEERED", "GAME."]}
            className="mt-5 max-w-4xl text-4xl sm:text-6xl lg:text-7xl leading-[0.98]"
          />
          <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            An interactive technical schematic of NRX.DISTRICT&apos;s confirmed systems architecture. Hardware specification slots are structured for transparent pre-launch disclosure — zero inflated claims, zero placeholder numbers.
          </p>
        </div>
      </section>

      {/* Animated SVG District Architecture Topology Schematic */}
      <section className="relative border-b border-[#292D29] bg-[#131613] py-14">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#858B83]">
            <span>SCHEMATIC // NRX.DISTRICT INFRASTRUCTURE TOPOLOGY</span>
            <span className="text-[#B7F529]">
              ACTIFIBER BACKBONE × POWERED BY NOLAG
            </span>
          </div>

          <div className="overflow-x-auto border border-[#292D29] bg-[#111311] p-6">
            <svg
              viewBox="0 0 1100 210"
              className="w-full min-w-[760px] h-auto"
              fill="none"
              aria-label="NRX.DISTRICT Technical Systems Topology Diagram"
            >
              {/* Grid lines */}
              <line x1="40" y1="105" x2="1060" y2="105" stroke="#292D29" strokeWidth="1.5" />
              <motion.line
                x1="40"
                y1="105"
                x2="1060"
                y2="105"
                stroke="#B7F529"
                strokeWidth="2"
                strokeDasharray="14 220"
                animate={{ strokeDashoffset: [0, -468] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              {/* Backbone Node */}
              <g transform="translate(40, 65)">
                <rect width="200" height="80" fill="#151815" stroke="#6425E8" strokeWidth="1.5" />
                <text x="18" y="32" fill="#858B83" fontSize="10" fontFamily="monospace" letterSpacing="2">
                  CONNECTIVITY CORE
                </text>
                <text x="18" y="56" fill="#F1F0E8" fontSize="14" fontWeight="800" letterSpacing="1.5">
                  ACTIFIBER
                </text>
              </g>

              {/* Operational Layer Node */}
              <g transform="translate(295, 65)">
                <rect width="210" height="80" fill="#151815" stroke="#B7F529" strokeWidth="1.5" />
                <text x="18" y="32" fill="#B7F529" fontSize="10" fontFamily="monospace" letterSpacing="2">
                  OPERATIONAL ENGINE
                </text>
                <text x="18" y="56" fill="#F1F0E8" fontSize="14" fontWeight="800" letterSpacing="1.5">
                  POWERED BY NOLAG
                </text>
              </g>

              {/* Branch lines to 4 Endpoint Arrays */}
              <path d="M505 105 L575 38 L820 38" stroke="#292D29" strokeWidth="1.5" />
              <path d="M505 105 L575 82 L820 82" stroke="#292D29" strokeWidth="1.5" />
              <path d="M505 105 L575 128 L820 128" stroke="#292D29" strokeWidth="1.5" />
              <path d="M505 105 L575 172 L820 172" stroke="#292D29" strokeWidth="1.5" />

              {[
                { y: 20, label: "NRX PC DISTRICT", tag: "HIGH-END STATIONS", col: "#B7F529" },
                { y: 64, label: "CONSOLE DISTRICT", tag: "07 × PS5 CONSOLES", col: "#6425E8" },
                { y: 110, label: "SIM RACING BAY", tag: "COCKPIT RIGS", col: "#B7F529" },
                { y: 154, label: "STREAMER DISTRICT", tag: "05 × PRIVATE CABINS", col: "#6425E8" },
              ].map((node) => (
                <g key={node.label} transform={`translate(620, ${node.y})`}>
                  <rect width="430" height="34" fill="#151815" stroke="#292D29" />
                  <rect width="4" height="34" fill={node.col} />
                  <text x="20" y="21" fill="#F1F0E8" fontSize="12" fontWeight="700" letterSpacing="1.5">
                    {node.label}
                  </text>
                  <text x="270" y="21" fill="#858B83" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
                    {node.tag}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Interactive Specification Matrix Console */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left System Selector Rail */}
            <div className="space-y-2.5 lg:col-span-4">
              <div className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                SELECT INFRASTRUCTURE MODULE
              </div>
              {SYSTEM_MODULES.map((mod) => {
                const ModIcon = mod.icon;
                const selected = mod.id === activeId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveId(mod.id)}
                    className={cn(
                      "group flex w-full items-center justify-between border p-4 sm:p-5 text-left transition-all cursor-pointer",
                      selected
                        ? "border-[#B7F529] bg-[#181C18]"
                        : "border-[#292D29] bg-[#111311] hover:border-[#858B83]"
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <ModIcon
                        className={cn(
                          "h-5 w-5 shrink-0",
                          selected ? "text-[#B7F529]" : "text-[#858B83]"
                        )}
                      />
                      <div>
                        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83]">
                          {mod.code}
                        </div>
                        <div className="mt-0.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.06em] text-[#F1F0E8]">
                          {mod.title}
                        </div>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "h-2 w-2",
                        selected ? "bg-[#B7F529]" : "bg-[#292D29]"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Specification Diagnostic Readout */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32 }}
                  className="border border-[#292D29] bg-[#141714] p-7 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292D29] pb-6">
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                        {current.code} · {current.category}
                      </div>
                      <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold uppercase text-[#F1F0E8]">
                        {current.title}
                      </h2>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center border border-[#292D29] bg-[#111311]">
                      <Icon className="h-6 w-6 text-[#B7F529]" />
                    </div>
                  </div>

                  <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#858B83]">
                    {current.architectureSummary}
                  </p>

                  {/* Confirmed Architecture Parameters */}
                  <div className="mt-8">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>CONFIRMED ARCHITECTURE PARAMETERS</span>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {current.confirmedItems.map((item) => (
                        <div
                          key={item.label}
                          className="border border-[#292D29] bg-[#111311] p-4"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                            {item.label}
                          </div>
                          <div className="mt-1.5 text-sm font-extrabold uppercase tracking-[0.08em] text-[#F1F0E8]">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pre-Launch Hardware Manifest Slots (Ready to populate when specs lock) */}
                  <div className="mt-8 border-t border-[#292D29] pt-7">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#858B83]">
                      <Lock className="h-3.5 w-3.5 text-[#6425E8]" />
                      <span>HARDWARE SPECIFICATION SLOTS (AWAITING OFFICIAL DROP)</span>
                    </div>
                    <div className="mt-4 divide-y divide-[#292D29] border border-[#292D29] bg-[#111311]">
                      {current.pendingSlots.map((slot) => (
                        <div
                          key={slot.slot}
                          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 font-mono text-xs"
                        >
                          <span className="font-semibold uppercase tracking-[0.16em] text-[#F1F0E8]">
                            {slot.slot}
                          </span>
                          <span className="border border-[#292D29] bg-[#181B18] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B7F529]">
                            [ {slot.status} ]
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#292D29] pt-6">
                    <span className="text-xs text-[#858B83]">
                      Receive the full hardware & specification briefing directly upon pre-launch unlock.
                    </span>
                    <MagneticButton href="/access" variant="primary">
                      <span>GET HARDWARE BRIEFING</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
