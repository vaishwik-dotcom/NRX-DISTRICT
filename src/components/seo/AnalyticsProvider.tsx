"use client";

import React, { useEffect } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  trackConversionEvent,
  type ConversionEventName,
} from "@/lib/analytics";

export function AnalyticsProvider() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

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
      {/* Vercel Web Analytics & Real-User Core Web Vitals Speed Insights */}
      <Analytics />
      <SpeedInsights />

      {/* Google Tag Manager (loads afterInteractive only when NEXT_PUBLIC_GTM_ID is set) */}
      {gtmId && (
        <Script
          id="nrx-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
      )}

      {/* Google Analytics 4 (loads afterInteractive only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set) */}
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script
            id="nrx-ga4"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`,
            }}
          />
        </>
      )}
    </>
  );
}
