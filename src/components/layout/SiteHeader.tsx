"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Menu,
  X,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Play,
  Compass,
} from "lucide-react";
import { NrxLockup, NrxSymbol } from "@/components/brand/NrxLogo";
import { DISTRICT_ROUTES } from "@/lib/constants";
import { districtAudio } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function SiteHeader({
  onReplayIntro,
}: {
  onReplayIntro: () => void;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const currentDistrict =
    DISTRICT_ROUTES.find((r) => r.href === pathname) || DISTRICT_ROUTES[0];
  const currentIdx = DISTRICT_ROUTES.findIndex((r) => r.href === pathname);
  const nextDistrict =
    DISTRICT_ROUTES[(currentIdx + 1) % DISTRICT_ROUTES.length];

  const toggleAudio = () => {
    setAudioOn(districtAudio.toggle());
  };

  return (
    <>
      {/* Fixed Architectural Header */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-all duration-300",
          scrolled
            ? "border-b border-[#292D29] bg-[#111311]/92 backdrop-blur-md"
            : "border-b border-[#292D29]/40 bg-[#111311]/65 backdrop-blur-sm"
        )}
      >
        {/* Scroll-responsive Acid Green laser progress hairline */}
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="h-[2px] w-full bg-[#B7F529]"
        />

        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Master Lockup */}
          <Link
            href="/"
            aria-label="NRX.DISTRICT Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7F529]"
          >
            <NrxLockup
              symbolClassName="h-7 w-auto"
              textClassName="text-base sm:text-lg"
              interactive
            />
          </Link>

          {/* Desktop Numbered District Navigation */}
          <nav
            aria-label="Primary District Navigation"
            className="hidden 2xl:flex items-center gap-0.5 whitespace-nowrap"
          >
            {DISTRICT_ROUTES.slice(0, 7).map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => districtAudio.playHoverTick()}
                  className={cn(
                    "group relative whitespace-nowrap px-2.5 py-2 text-[10.5px] font-bold uppercase tracking-[0.15em] transition-colors",
                    active
                      ? "text-[#B7F529]"
                      : "text-[#858B83] hover:text-[#F1F0E8]"
                  )}
                >
                  <span className="mr-1 font-mono text-[9.5px] text-[#858B83] group-hover:text-[#B7F529]">
                    {item.index}
                  </span>
                  <span>{item.shortLabel}</span>
                  {active && (
                    <motion.span
                      layoutId="nrx-active-nav-bar"
                      className="absolute inset-x-2.5 -bottom-[21px] h-[2px] bg-[#B7F529]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Audio, Replay Intro, Primary 08 Access CTA, Full District Index Drawer */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={audioOn ? "Mute environmental audio" : "Enable environmental audio"}
              title={audioOn ? "Audio On" : "Enable Audio"}
              className={cn(
                "hidden sm:inline-flex h-10 w-10 items-center justify-center border transition-colors cursor-pointer",
                audioOn
                  ? "border-[#B7F529]/60 bg-[#B7F529]/10 text-[#B7F529]"
                  : "border-[#292D29] bg-[#111311] text-[#858B83] hover:border-[#F1F0E8] hover:text-[#F1F0E8]"
              )}
            >
              {audioOn ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/access"
              onMouseEnter={() => districtAudio.playHoverTick()}
              className={cn(
                "hidden sm:inline-flex whitespace-nowrap items-center gap-2 px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] transition-all clip-diagonal-btn",
                pathname === "/access"
                  ? "bg-[#F1F0E8] text-[#111311]"
                  : "bg-[#B7F529] text-[#111311] hover:bg-[#F1F0E8]"
              )}
            >
              <span>08 — ACCESS</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle District Command Menu"
              className="inline-flex h-10 items-center gap-2 border border-[#292D29] bg-[#111311] px-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529] cursor-pointer"
            >
              {menuOpen ? (
                <>
                  <X className="h-4 w-4 text-[#B7F529]" />
                  <span className="hidden md:inline">CLOSE</span>
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4 text-[#B7F529]" />
                  <span className="hidden md:inline">INDEX</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Distinctive Floating District Navigation Indicator (HUD) */}
      {!pathname?.startsWith("/admin") && (
      <aside
        aria-label="Current District Indicator"
        className="fixed bottom-5 right-5 z-[90] hidden md:flex items-center gap-3 border border-[#292D29] bg-[#111311]/92 px-4 py-2.5 backdrop-blur-md shadow-2xl"
      >
        <Compass className="h-3.5 w-3.5 text-[#B7F529]" />
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em]">
          <span className="text-[#B7F529]">{currentDistrict.index} / 08</span>
          <span className="text-[#292D29]">|</span>
          <span className="text-[#F1F0E8]">{currentDistrict.label}</span>
        </div>
        <Link
          href={nextDistrict.href}
          title={`Next: ${nextDistrict.label}`}
          className="ml-2 border-l border-[#292D29] pl-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#858B83] transition-colors hover:text-[#B7F529]"
        >
          NEXT: {nextDistrict.index} →
        </Link>
      </aside>
      )}

      {/* Full-Screen Architectural District Command Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="district-command-overlay"
            initial={{
              opacity: 0,
              clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            }}
            animate={{
              opacity: 1,
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            }}
            exit={{
              opacity: 0,
              clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[98] flex flex-col justify-between overflow-y-auto bg-[#111311] pt-24 pb-10 px-6 sm:px-12"
          >
            <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-40" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#6425E8]/15 to-transparent" />

            <div className="relative z-10 mx-auto grid w-full max-w-[1360px] gap-10 lg:grid-cols-12 my-auto py-6">
              {/* Left 8-Page Architectural Directory */}
              <div className="lg:col-span-8">
                <div className="mb-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#B7F529]">
                  NRX.DISTRICT // COMPLETE NAVIGATION DIRECTORY
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {DISTRICT_ROUTES.map((route, i) => {
                    const active = pathname === route.href;
                    return (
                      <motion.div
                        key={route.href}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * i, duration: 0.4 }}
                      >
                        <Link
                          href={route.href}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            "group flex flex-col justify-between border p-5 transition-all duration-300",
                            active
                              ? "border-[#B7F529] bg-[#292D29]/45"
                              : "border-[#292D29] bg-[#111311]/85 hover:border-[#B7F529]/60 hover:bg-[#292D29]/25"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold tracking-[0.24em] text-[#B7F529]">
                              {route.index} — {route.code}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-[#858B83] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B7F529]" />
                          </div>
                          <div className="mt-3 text-xl sm:text-2xl font-extrabold uppercase tracking-[0.04em] text-[#F1F0E8] group-hover:text-[#B7F529] transition-colors">
                            {route.label}
                          </div>
                          <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#858B83]">
                            {route.tagline}
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Right Venue Brief & Controls */}
              <div className="flex flex-col justify-between border border-[#292D29] bg-[#111311]/90 p-7 lg:col-span-4">
                <div>
                  <NrxSymbol color="acid" className="h-10 w-auto" />
                  <div className="mt-5 text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                    CENTRAL PLAZA · SOMAJIGUDA
                  </div>
                  <div className="mt-2 text-2xl font-extrabold uppercase text-[#F1F0E8]">
                    6,250 SQ. FT. GAMING DESTINATION
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                    High-end PC stations, seven PlayStation 5 consoles, sim racing bays, five private streamer cabins, five sleeping pods, and District Café featuring Monster Energy.
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-[#292D29] pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onReplayIntro();
                    }}
                    className="flex w-full items-center justify-between border border-[#292D29] px-4 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529] cursor-pointer"
                  >
                    <span>REPLAY CINEMATIC INTRO</span>
                    <Play className="h-3.5 w-3.5 text-[#B7F529]" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleAudio}
                    className="flex w-full items-center justify-between border border-[#292D29] px-4 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#858B83] transition-colors hover:border-[#F1F0E8] hover:text-[#F1F0E8] cursor-pointer"
                  >
                    <span>
                      ENVIRONMENTAL AUDIO: {audioOn ? "ACTIVE" : "MUTED"}
                    </span>
                    {audioOn ? (
                      <Volume2 className="h-3.5 w-3.5 text-[#B7F529]" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <div className="pt-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#858B83]">
                    POWERED BY NOLAG · BY NRX
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
