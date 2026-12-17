"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { SmoothScrollProvider, CustomCursor } from "@/components/ui/MotionPrimitives";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [replayCounter, setReplayCounter] = useState(0);
  const isAdminRoute = pathname?.startsWith("/admin");

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      {!isAdminRoute && (
        <CinematicIntro
          key={replayCounter}
          forceReplay={replayCounter > 0}
        />
      )}
      <SiteHeader onReplayIntro={() => setReplayCounter((c) => c + 1)} />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen pt-20"
      >
        {children}
      </motion.main>
      <SiteFooter onReplayIntro={() => setReplayCounter((c) => c + 1)} />
    </SmoothScrollProvider>
  );
}
