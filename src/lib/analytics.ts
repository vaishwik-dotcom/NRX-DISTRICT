"use client";

import { track as vercelTrack } from "@vercel/analytics";

export type ConversionEventName =
  | "founding_access_submit"
  | "directions_click"
  | "phone_click"
  | "whatsapp_click"
  | "contact_click"
  | "booking_enquiry_click"
  | "zone_explore_click";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrAction: string | Date,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

let lastEventSignature = "";
let lastEventTime = 0;

/**
 * Fires deduplicated conversion events to GA4 (gtag), GTM (dataLayer), and Vercel Web Analytics.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === "undefined") return;

  // Prevent accidental double-firing within 400ms
  const now = Date.now();
  const sig = `${eventName}:${JSON.stringify(params)}`;
  if (sig === lastEventSignature && now - lastEventTime < 400) {
    return;
  }
  lastEventSignature = sig;
  lastEventTime = now;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
  } catch {
    // Non-blocking analytics guard
  }

  try {
    vercelTrack(eventName, params);
  } catch {
    // Non-blocking analytics guard
  }
}
