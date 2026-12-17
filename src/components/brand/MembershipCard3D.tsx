"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { NrxSymbol } from "./NrxLogo";
import { cn } from "@/lib/utils";

interface MembershipCard3DProps {
  holderName?: string;
  preferredZone?: string;
  handle?: string;
  passId?: string;
  className?: string;
}

/**
 * Directly implements the NRX.DISTRICT Membership Card from Brand Guidelines PDF Page 10:
 * Charcoal Black (#111311) base, Acid Green (#B7F529) logo & wordmark, diagonal Acid Green beam
 * separating the Cyber Purple (#6425E8) right flank, with subtle 3D interactive tilt.
 */
export function MembershipCard3D({
  holderName = "FOUNDING PLAYER",
  preferredZone = "ALL DISTRICTS",
  handle,
  passId = "NRX-HYD-PRELAUNCH",
  className,
}: MembershipCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 20,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className={cn("w-full max-w-[460px] perspective-[1200px]", className)}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[1.586/1] w-full overflow-hidden border border-[#292D29] bg-[#111311] p-6 sm:p-7 select-none shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
      >
        {/* Carbon subtle texture */}
        <div className="pointer-events-none absolute inset-0 bg-carbon-weave opacity-60" />

        {/* Exact PDF Page 10 Diagonal Acid Green Slash + Cyber Purple Flank (kept pure & text-free) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[32%]"
        >
          {/* Cyber Purple Right Field */}
          <div
            className="absolute inset-0 bg-[#6425E8]"
            style={{
              clipPath: "polygon(36% 0%, 100% 0%, 100% 100%, 6% 100%)",
            }}
          />
          {/* Thin Charcoal Gap + Razor Acid Green Diagonal Beam */}
          <div
            className="absolute inset-0 bg-[#B7F529]"
            style={{
              clipPath: "polygon(24% 0%, 31% 0%, 1% 100%, -6% 100%)",
            }}
          />
        </div>

        {/* Left Charcoal Field Content (65% width — never crosses diagonal beam) */}
        <div className="relative z-10 flex h-full w-[65%] flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <NrxSymbol color="acid" className="h-7 sm:h-8 w-auto" />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#858B83]">
                {passId}
              </span>
            </div>
            <div className="mt-2 text-sm sm:text-base font-extrabold uppercase tracking-[0.08em] text-[#B7F529]">
              NRX.DISTRICT
            </div>
          </div>

          {/* Middle live personalization */}
          <div className="my-auto py-1">
            <div className="truncate text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#858B83]">
              {preferredZone}
            </div>
            <div className="mt-0.5 truncate text-sm sm:text-base font-bold uppercase tracking-[0.04em] text-[#F1F0E8]">
              {holderName.trim() || "FOUNDING MEMBER"}
            </div>
            {handle && handle.trim().length > 0 && (
              <div className="mt-0.5 truncate text-[11px] font-medium text-[#B7F529]">
                {handle.startsWith("@") ? handle : `@${handle}`}
              </div>
            )}
          </div>

          {/* Bottom Left Membership Label (exact PDF Page 10 copy) */}
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#F1F0E8]">
                MEMBERSHIP
              </div>
              <div className="text-[11px] text-[#858B83]">
                Enter the District.
              </div>
            </div>
            <div className="whitespace-nowrap text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#858B83]">
              HYD · 6,250 SQ.FT
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
