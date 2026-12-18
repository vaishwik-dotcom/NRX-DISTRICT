"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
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
      <main id="main-content" className="min-h-screen pt-20">
        {children}
      </main>
      <SiteFooter onReplayIntro={() => setReplayCounter((c) => c + 1)} />
    </SmoothScrollProvider>
  );
}
