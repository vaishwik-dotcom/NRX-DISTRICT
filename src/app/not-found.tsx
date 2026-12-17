import React from "react";
import { ArrowUpRight } from "lucide-react";
import { NrxSymbol } from "@/components/brand/NrxLogo";
import { MagneticButton } from "@/components/ui/MotionPrimitives";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-[#111311] px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35" />
      <NrxSymbol color="acid" className="h-14 w-auto" />
      <div className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#B7F529]">
        SIGNAL OUTSIDE THE DISTRICT // 404
      </div>
      <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
        SECTOR NOT FOUND.
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#858B83]">
        The requested coordinate does not exist within the NRX.DISTRICT architecture. Return to the main grid.
      </p>
      <div className="mt-8">
        <MagneticButton href="/" variant="primary">
          <span>RETURN TO THE DISTRICT</span>
          <ArrowUpRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </div>
  );
}
