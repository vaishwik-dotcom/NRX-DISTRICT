"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { districtAudio } from "@/lib/audio";

/**
 * Lenis Smooth Scrolling Provider
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}

/**
 * Precision Architectural Custom Cursor (desktop pointer devices only)
 */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 32 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, select, textarea, [data-magnetic]")
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY, prefersReducedMotion, visible]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:flex items-center justify-center mix-blend-difference"
    >
      <motion.div
        animate={{
          width: hovering ? 42 : 16,
          height: hovering ? 42 : 16,
          rotate: hovering ? 45 : 0,
          borderColor: hovering ? "#B7F529" : "rgba(241, 240, 232, 0.55)",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="border flex items-center justify-center"
      >
        <span className="h-1 w-1 bg-[#B7F529]" />
      </motion.div>
    </motion.div>
  );
}

/**
 * Tactile Magnetic CTA Button / Link
 */
interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost" | "purple";
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    districtAudio.playHoverTick();
  };

  const baseStyles = cn(
    "group relative inline-flex items-center justify-center gap-3 px-7 py-4 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 select-none clip-diagonal-btn cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7F529]",
    variant === "primary" &&
      "bg-[#B7F529] text-[#111311] hover:bg-[#F1F0E8] hover:text-[#111311]",
    variant === "secondary" &&
      "border border-[#292D29] bg-[#111311]/90 text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529]",
    variant === "purple" &&
      "border border-[#6425E8] bg-[#6425E8]/20 text-[#F1F0E8] hover:bg-[#6425E8] hover:text-[#F1F0E8]",
    variant === "ghost" &&
      "text-[#858B83] hover:text-[#B7F529] px-4 py-2.5",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  return (
    <motion.div
      ref={ref}
      data-magnetic="true"
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="inline-block"
    >
      {href ? (
        <Link href={href} aria-label={ariaLabel} className={baseStyles} onClick={onClick}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseStyles}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

/**
 * Diagonal Geometric Masking Section / Image Reveal
 */
export function DiagonalReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
            }
          : {
              opacity: 1,
              y: 14,
              scale: 0.992,
            }
      }
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Precision Staggered Uppercase Headline Reveal
 * SSR-safe: renders visible text at opacity 1 in initial HTML for instant LCP and crawler indexing.
 */
export function StaggerHeadline({
  text,
  as: Tag = "h1",
  className,
  highlightWords = [],
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWords?: string[];
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");

  const highlightSet = new Set(highlightWords.map((w) => w.toUpperCase()));

  return (
    <div ref={ref}>
      <Tag className={cn("font-extrabold uppercase tracking-[-0.02em]", className)}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,]/g, "").toUpperCase();
          const isAcid = highlightSet.has(clean) || highlightSet.has(word.toUpperCase());
          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
            >
              <motion.span
                initial={false}
                animate={
                  prefersReducedMotion || Tag === "h1" || inView
                    ? { y: "0%", opacity: 1 }
                    : { y: "24%", opacity: 0.85 }
                }
                transition={{
                  duration: 0.55,
                  delay: delay + idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn("inline-block", isAcid && "text-[#B7F529]")}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </Tag>
    </div>
  );
}

/**
 * Viewport-Triggered Architectural Stat Counter
 */
export function AnimatedStat({
  value,
  suffix = "",
  prefix = "",
  label,
  sublabel,
  padZero = false,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
  padZero?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const duration = 1400;
    let rafId = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  const formatted = padZero
    ? String(display).padStart(2, "0")
    : display.toLocaleString("en-IN");

  return (
    <div
      ref={ref}
      className="group relative border border-[#292D29] bg-[#111311]/85 p-6 sm:p-7 transition-colors duration-500 hover:border-[#B7F529]/50"
    >
      <div className="absolute left-0 top-0 h-[2px] w-10 bg-[#B7F529] transition-all duration-500 group-hover:w-full" />
      <div className="font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#F1F0E8]">
        {prefix}
        <span className="text-[#B7F529]">{formatted}</span>
        {suffix && (
          <span className="ml-1.5 text-lg sm:text-xl font-bold text-[#F1F0E8]">
            {suffix}
          </span>
        )}
      </div>
      <div className="mt-3 text-xs font-bold uppercase tracking-[0.22em] text-[#F1F0E8]">
        {label}
      </div>
      {sublabel && (
        <div className="mt-1 text-xs text-[#858B83]">{sublabel}</div>
      )}
    </div>
  );
}

/**
 * Technical Section Eyebrow Marker (matches Brand PDF 01 / BRAND style)
 */
export function SectionEyebrow({
  index,
  label,
  accent = "green",
  className,
}: {
  index: string;
  label: string;
  accent?: "green" | "purple";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em]",
        accent === "green" ? "text-[#B7F529]" : "text-[#F1F0E8]",
        className
      )}
    >
      <span
        className={cn(
          "inline-block h-2 w-2",
          accent === "green" ? "bg-[#B7F529]" : "bg-[#6425E8]"
        )}
      />
      <span>
        {index} / {label}
      </span>
    </div>
  );
}
