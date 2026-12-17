"use client";

import React from "react";
import { NrxSymbol } from "./NrxLogo";
import { cn } from "@/lib/utils";

/**
 * Official Partner & Brand Architecture Marks
 * Clean asset-replacement ready components: drop authorised SVGs into /public/partners/
 * while maintaining strict brand integrity without inventing or distorting third-party marks.
 */

export function MonsterPartnerBadge({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-[#292D29] bg-[#111311] transition-colors duration-500 hover:border-[#B7F529]/60",
        size === "lg" ? "p-8 md:p-10" : size === "md" ? "p-6" : "px-4 py-3",
        className
      )}
    >
      {/* Subtle diagonal energy slash lighting */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-24 rotate-[18deg] bg-gradient-to-b from-[#B7F529]/20 via-[#B7F529]/5 to-transparent blur-xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[#B7F529]">
            <span className="inline-block h-1.5 w-1.5 bg-[#B7F529]" />
            OFFICIAL BEVERAGE PARTNER
          </div>
          <div
            className={cn(
              "mt-2 font-extrabold uppercase tracking-[0.14em] text-[#F1F0E8]",
              size === "lg"
                ? "text-2xl md:text-4xl"
                : size === "md"
                  ? "text-xl"
                  : "text-sm"
            )}
          >
            MONSTER ENERGY
          </div>
        </div>
        {/* Clean energy slash architectural motif (non-counterfeit mark; drop /public/partners/monster-energy.svg when supplied) */}
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 pr-1 opacity-85 transition-transform duration-500 group-hover:scale-105"
        >
          <span className="h-7 w-[3px] -skew-x-12 bg-[#B7F529]" />
          <span className="h-9 w-[3px] -skew-x-12 bg-[#B7F529]" />
          <span className="h-7 w-[3px] -skew-x-12 bg-[#B7F529]" />
        </div>
      </div>
    </div>
  );
}

export function ActifiberPartnerBadge({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-[#292D29] bg-[#111311] transition-colors duration-500 hover:border-[#6425E8]/70",
        size === "lg" ? "p-8 md:p-10" : size === "md" ? "p-6" : "px-4 py-3",
        className
      )}
    >
      <div className="pointer-events-none absolute -right-8 -bottom-8 h-36 w-36 bg-[#6425E8]/18 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[#858B83] group-hover:text-[#F1F0E8] transition-colors">
            <span className="inline-block h-1.5 w-1.5 bg-[#6425E8]" />
            OFFICIAL INTERNET PARTNER
          </div>
          <div
            className={cn(
              "mt-2 font-extrabold uppercase tracking-[0.16em] text-[#F1F0E8]",
              size === "lg"
                ? "text-2xl md:text-4xl"
                : size === "md"
                  ? "text-xl"
                  : "text-sm"
            )}
          >
            ACTIFIBER
          </div>
        </div>
        {/* Clean fiber node schematic icon */}
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8 text-[#B7F529] opacity-80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 26L14 16H22L32 6"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M4 30L16 18H26L32 12"
            stroke="#6425E8"
            strokeWidth="1.5"
          />
          <rect x="30" y="4" width="4" height="4" fill="#B7F529" />
          <rect x="2" y="24" width="4" height="4" fill="#F1F0E8" />
        </svg>
      </div>
    </div>
  );
}

export function BrandHierarchySignature({
  className,
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <div className="flex items-center gap-3.5">
        <NrxSymbol color="acid" className="h-8 w-auto" interactive />
        <span className="text-2xl font-extrabold uppercase tracking-[0.08em] text-[#F1F0E8]">
          NRX.DISTRICT
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em]">
        <span className="border border-[#292D29] bg-[#292D29]/50 px-3 py-1.5 text-[#F1F0E8]">
          POWERED BY <span className="text-[#B7F529]">NOLAG</span>
        </span>
        <span className="border border-[#292D29] px-3 py-1.5 text-[#858B83]">
          BY <span className="text-[#F1F0E8]">NRX</span>
        </span>
      </div>
    </div>
  );
}
