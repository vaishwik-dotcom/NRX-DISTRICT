"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Official NRX.DISTRICT Geometric Symbol & Lockups
 * Strictly constructed from the NRX.DISTRICT Brand Guidelines PDF (Pages 1, 3, 8, 9, 10).
 * Never stretches, distorts, adds off-brand colours, or alters original proportions (132 : 100).
 */

export const NRX_SYMBOL_POLYGONS = {
  // Center primary diagonal beam (top-left to bottom-right)
  mainBeam: "0,0 132,75 132,100 0,25",
  // Lower-left parallel diagonal beam with horizontal baseline cut
  lowerBeam: "0,42 102.1,100 58.1,100 0,67",
  // Upper-right angular peak / '1' chevron sliced collinearly parallel to main beam
  upperPeak: "132,0 132,58 113,47.2 113,26.8 95,37 81,29",
} as const;

interface NrxSymbolProps {
  className?: string;
  color?: "acid" | "offwhite" | "charcoal";
  interactive?: boolean;
  animated?: boolean;
}

const COLOR_MAP = {
  acid: "#B7F529",
  offwhite: "#F1F0E8",
  charcoal: "#111311",
} as const;

export function NrxSymbol({
  className,
  color = "acid",
  interactive = false,
  animated = false,
}: NrxSymbolProps) {
  const ref = useRef<SVGSVGElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-ny * 16);
    rotateY.set(nx * 16);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const fill = COLOR_MAP[color];

  return (
    <motion.svg
      ref={ref}
      viewBox="0 0 132 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NRX.DISTRICT Official Symbol"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        interactive
          ? {
              rotateX: springX,
              rotateY: springY,
              transformPerspective: 600,
            }
          : undefined
      }
      className={cn("select-none shrink-0", className)}
    >
      {animated ? (
        <>
          <motion.polygon
            points={NRX_SYMBOL_POLYGONS.mainBeam}
            fill={fill}
            initial={{ opacity: 0, x: -16, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          />
          <motion.polygon
            points={NRX_SYMBOL_POLYGONS.lowerBeam}
            fill={fill}
            initial={{ opacity: 0, x: -14, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          />
          <motion.polygon
            points={NRX_SYMBOL_POLYGONS.upperPeak}
            fill={fill}
            initial={{ opacity: 0, x: 14, y: -12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          />
        </>
      ) : (
        <>
          <polygon points={NRX_SYMBOL_POLYGONS.mainBeam} fill={fill} />
          <polygon points={NRX_SYMBOL_POLYGONS.lowerBeam} fill={fill} />
          <polygon points={NRX_SYMBOL_POLYGONS.upperPeak} fill={fill} />
        </>
      )}
    </motion.svg>
  );
}

interface NrxLockupProps {
  className?: string;
  symbolClassName?: string;
  textClassName?: string;
  variant?: "offwhite-on-charcoal" | "acid-on-charcoal" | "charcoal-on-acid";
  interactive?: boolean;
  showSubArchitecture?: boolean;
}

export function NrxLockup({
  className,
  symbolClassName = "h-7 w-auto",
  textClassName = "text-lg",
  variant = "offwhite-on-charcoal",
  interactive = true,
  showSubArchitecture = false,
}: NrxLockupProps) {
  const symbolColor =
    variant === "charcoal-on-acid"
      ? "charcoal"
      : variant === "acid-on-charcoal"
        ? "acid"
        : "offwhite";

  const wordmarkClass =
    variant === "charcoal-on-acid"
      ? "text-[#111311]"
      : variant === "acid-on-charcoal"
        ? "text-[#B7F529]"
        : "text-[#F1F0E8]";

  return (
    <div className={cn("inline-flex items-center gap-3.5", className)}>
      <NrxSymbol
        color={symbolColor}
        interactive={interactive}
        className={symbolClassName}
      />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold uppercase tracking-[0.06em]",
            wordmarkClass,
            textClassName
          )}
        >
          NRX.DISTRICT
        </span>
        {showSubArchitecture && (
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#858B83]">
            POWERED BY NOLAG · BY NRX
          </span>
        )}
      </div>
    </div>
  );
}
