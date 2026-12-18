"use client";

import React, { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  trackConversionEvent,
  type ConversionEventName,
} from "@/lib/analytics";

export function AnalyticsProvider() {
  // Delegated click listener for [data-track-event] links & buttons across Server/Client pages
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const tracked = target?.closest("[data-track-event]") as HTMLElement | null;
      if (!tracked) return;

      const eventName = tracked.getAttribute(
        "data-track-event"
      ) as ConversionEventName | null;
      if (!eventName) return;

      const label = tracked.getAttribute("data-track-label") || "";
      trackConversionEvent(eventName, {
        page_path: window.location.pathname,
        ...(label ? { label } : {}),
      });
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
