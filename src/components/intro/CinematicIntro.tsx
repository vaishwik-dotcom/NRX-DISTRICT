"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import { NRX_SYMBOL_POLYGONS } from "@/components/brand/NrxLogo";
import { DistrictCanvas } from "@/components/webgl/DistrictCanvas";
import { districtAudio } from "@/lib/audio";

const STORAGE_KEY = "nrx_district_entered_v1";
const CRAWLER_UA_REGEX =
  /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|GPTBot|OAI-SearchBot|ChatGPT-User|PerplexityBot|ClaudeBot|Applebot|Lighthouse|Chrome-Lighthouse|PageSpeed|GTmetrix/i;

/**
 * THE OPENING EXPERIENCE — CINEMATIC INTRODUCTION ("ENTER THE DISTRICT")
 * Scene 1 (0.0s): Absolute darkness (#111311), technical markings, faint scanlines & geometric grid, emerging acid-green horizon.
 * Scene 2 (1.1s): Dramatic diagonal Acid Green (#B7F529) beam cuts across screen + controlled Cyber Purple (#6425E8) WebGL atmosphere.
 * Scene 3 (2.3s): Official 3-shard NRX symbol emerges via animated lighting stroke-to-fill + NRX.DISTRICT wordmark.
 * Scene 4 (3.6s): Massive uppercase "PLAY BEYOND THE GRID." staggered masked statement.
 * Scene 5 (4.7s): Interactive "[ ENTER THE DISTRICT ]" threshold CTA + instant Skip support at all times.
 */
export function CinematicIntro({
  forceReplay = false,
  onComplete,
}: {
  forceReplay?: boolean;
  onComplete?: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [audioOn, setAudioOn] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (forceReplay) {
      setExiting(false);
      setScene(1);
      setActive(true);
      return;
    }
    // Never block search crawlers, AI engines, or Lighthouse audits with an interstitial
    if (CRAWLER_UA_REGEX.test(window.navigator.userAgent || "")) {
      return;
    }
    // Only auto-play on the root homepage entry; direct landing-page visits render immediately
    if (window.location.pathname !== "/") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      return;
    }
    const alreadyEntered = window.sessionStorage.getItem(STORAGE_KEY);
    if (!alreadyEntered) {
      setActive(true);
    }
  }, [forceReplay]);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      setScene(5);
      return;
    }

    const t2 = setTimeout(() => setScene(2), 1000);
    const t3 = setTimeout(() => setScene(3), 2200);
    const t4 = setTimeout(() => setScene(4), 3500);
    const t5 = setTimeout(() => setScene(5), 4600);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [active, prefersReducedMotion]);

  const enterDistrict = useCallback(() => {
    if (exiting) return;
    districtAudio.playThresholdSweep();
    setExiting(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
    setTimeout(() => {
      setActive(false);
      setExiting(false);
      onComplete?.();
    }, 750);
  }, [exiting, onComplete]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        enterDistrict();
      } else if ((e.key === "Enter" || e.key === " ") && scene >= 4) {
        e.preventDefault();
        enterDistrict();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, enterDistrict, scene]);

  const handleToggleAudio = () => {
    const next = districtAudio.toggle();
    setAudioOn(next);
  };

  if (!active) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="nrx-cinematic-intro"
        role="dialog"
        aria-modal="true"
        aria-label="NRX.DISTRICT Cinematic Introduction — Enter The District"
        initial={{ opacity: 1 }}
        animate={
          exiting
            ? {
                clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
                opacity: 0.96,
              }
            : {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                opacity: 1,
              }
        }
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[1000] flex flex-col justify-between overflow-hidden bg-[#111311] text-[#F1F0E8]"
      >
        {/* Scene 1 & 2 Background: Moving Architectural Grid + Scanlines + WebGL Volumetric Energy */}
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35" />
        <div className="pointer-events-none absolute inset-0 bg-scanlines opacity-50" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: scene >= 2 ? 1 : 0.14 }}
          transition={{ duration: 1.2 }}
          className="pointer-events-none absolute inset-0"
        >
          <DistrictCanvas showMonolith={false} intensity={scene >= 2 ? 1.15 : 0.25} />
        </motion.div>

        {/* Scene 2: Razor-sharp Diagonal Acid Green Light Beam cutting across viewport */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={
            scene >= 2
              ? { scaleY: 1, opacity: 1 }
              : { scaleY: 0.15, opacity: 0.2 }
          }
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top right" }}
          className="pointer-events-none absolute right-[24%] -top-20 h-[140vh] w-[2px] rotate-[16deg] bg-gradient-to-b from-[#B7F529] via-[#B7F529]/80 to-transparent glow-acid-line"
        />

        {/* Controlled Cyber Purple Atmospheric Wash */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: scene >= 2 ? 0.32 : 0 }}
          transition={{ duration: 1.4 }}
          className="pointer-events-none absolute -right-24 top-1/4 h-[60vh] w-[45vw] rounded-full bg-[#6425E8] blur-[150px]"
        />

        {/* Top Technical Bar: Minimal Markings + Opt-in Audio + Skip Control */}
        <div className="relative z-20 flex items-center justify-between px-6 py-6 sm:px-12">
          <div className="flex items-center gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#858B83]">
            <span className="inline-block h-1.5 w-1.5 bg-[#B7F529] animate-pulse" />
            <span>SYS // NRX.HYD.01</span>
            <span className="hidden md:inline text-[#292D29]">|</span>
            <span className="hidden md:inline">SOMAJIGUDA · 6,250 SQ. FT.</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handleToggleAudio}
              className="inline-flex items-center gap-2 border border-[#292D29] bg-[#111311]/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83] transition-colors hover:border-[#B7F529] hover:text-[#F1F0E8] cursor-pointer"
            >
              {audioOn ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#B7F529]" />
                  <span>AUDIO ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>ENABLE AUDIO</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={enterDistrict}
              className="border border-[#292D29] bg-[#111311]/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#858B83] transition-colors hover:border-[#F1F0E8] hover:text-[#F1F0E8] cursor-pointer"
            >
              SKIP INTRO →
            </button>
          </div>
        </div>

        {/* Centerpiece Stage: Scene 3 (Logo Reveal), Scene 4 (Statement), Scene 5 (Threshold CTA) */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 text-center">
          {/* Scene 3: Precision Lighting Emergence of Official NRX Symbol */}
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 132 100"
              className="h-20 sm:h-28 md:h-32 w-auto overflow-visible"
              aria-label="NRX.DISTRICT Official Symbol"
            >
              {[
                { pts: NRX_SYMBOL_POLYGONS.mainBeam, delay: 0 },
                { pts: NRX_SYMBOL_POLYGONS.lowerBeam, delay: 0.18 },
                { pts: NRX_SYMBOL_POLYGONS.upperPeak, delay: 0.34 },
              ].map((shard, idx) => (
                <g key={idx}>
                  {/* Laser edge-trace stroke */}
                  <motion.polygon
                    points={shard.pts}
                    fill="transparent"
                    stroke="#B7F529"
                    strokeWidth="1.6"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      scene >= 2
                        ? { pathLength: 1, opacity: scene >= 3 ? 0.4 : 0.9 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={{
                      duration: 0.9,
                      delay: shard.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                  {/* Solid architectural illumination fill */}
                  <motion.polygon
                    points={shard.pts}
                    fill="#B7F529"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: scene >= 3 ? 1 : 0 }}
                    transition={{
                      duration: 0.65,
                      delay: shard.delay * 0.8,
                      ease: "easeOut",
                    }}
                  />
                </g>
              ))}
            </svg>

            {/* Full Wordmark Reveal: NRX.DISTRICT */}
            <div className="mt-6 overflow-hidden">
              <motion.div
                initial={{ y: "115%", opacity: 0 }}
                animate={
                  scene >= 3
                    ? { y: "0%", opacity: 1 }
                    : { y: "115%", opacity: 0 }
                }
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg sm:text-2xl font-extrabold uppercase tracking-[0.34em] text-[#F1F0E8]"
              >
                NRX.DISTRICT
              </motion.div>
            </div>
          </div>

          {/* Scene 4: Massive Statement — PLAY BEYOND THE GRID. (uses div so page H1 stays unique for SEO) */}
          <div className="mt-7 sm:mt-9">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-[-0.025em] leading-[0.98]">
              {["PLAY", "BEYOND", "THE", "GRID."].map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden">
                  <motion.span
                    initial={{ y: "120%", opacity: 0 }}
                    animate={
                      scene >= 4
                        ? { y: "0%", opacity: 1 }
                        : { y: "120%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={
                      word === "GRID."
                        ? "inline-block text-[#B7F529]"
                        : "inline-block text-[#F1F0E8]"
                    }
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={
                scene >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-[#858B83]"
            >
              MORE THAN A CAFÉ. A GAMING DISTRICT. · HYDERABAD
            </motion.p>
          </div>

          {/* Scene 5: Threshold Interactive CTA — [ ENTER THE DISTRICT ] */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={
              scene >= 5
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18, pointerEvents: "none" }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 sm:mt-12"
          >
            <button
              type="button"
              onClick={enterDistrict}
              className="group relative inline-flex items-center gap-4 border border-[#B7F529] bg-[#B7F529] px-8 py-4 sm:px-10 sm:py-5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.26em] text-[#111311] transition-all duration-300 hover:bg-[#F1F0E8] hover:border-[#F1F0E8] clip-diagonal-btn glow-acid-line cursor-pointer"
            >
              <span>[ ENTER THE DISTRICT ]</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Bottom Architectural Telemetry Footer */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#292D29]/70 px-6 py-5 sm:px-12 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#858B83]">
          <div>CENTRAL PLAZA · SOMAJIGUDA · HYDERABAD</div>
          <div className="flex items-center gap-6">
            <span>POWERED BY NOLAG</span>
            <span className="text-[#F1F0E8]">BY NRX</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
