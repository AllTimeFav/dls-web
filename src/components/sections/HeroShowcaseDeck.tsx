"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Megaphone,
  Pause,
  Play,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedBorderBeam } from "@/components/motion/AnimatedBorderBeam";
import { DecryptedText } from "@/components/motion/DecryptedText";

interface SlideItem {
  id: string;
  eyebrow: string;
  title: string;
  metricLabel: string;
  metricValue: string;
  summary: string;
  highlights: string[];
  icon: "search" | "trending" | "globe" | "megaphone";
  bars: number[];
}

const SLIDES: SlideItem[] = [
  {
    id: "seo-authority",
    eyebrow: "01 / Organic Search Engine",
    title: "SEO & Technical Authority",
    metricLabel: "Search Architecture",
    metricValue: "98 / 100",
    summary:
      "Structured schema, fast Core Web Vitals, and search-intent roadmaps engineered for compounding organic traffic.",
    highlights: ["Technical Audit", "On-Page Hierarchy", "Local & Map Signals"],
    icon: "search",
    bars: [38, 52, 61, 74, 86, 98],
  },
  {
    id: "paid-performance",
    eyebrow: "02 / Precision Acquisition",
    title: "Google Ads & Paid Growth",
    metricLabel: "Intent Targeting",
    metricValue: "High-Intent",
    summary:
      "Keyword-mapped Search and Display campaigns paired with conversion-aligned landing flows that capture active buyers.",
    highlights: ["Negative Keyword Control", "Conversion Tracking", "Bid Optimization"],
    icon: "trending",
    bars: [45, 58, 66, 79, 88, 94],
  },
  {
    id: "web-engineering",
    eyebrow: "03 / Modern Web Systems",
    title: "Website Development",
    metricLabel: "Stack & Speed",
    metricValue: "Next-Gen UI",
    summary:
      "Responsive, conversion-oriented websites built with clean architecture, sharp typography, and purposeful motion.",
    highlights: ["Mobile-First Layout", "Accessible UX", "Lead Routing"],
    icon: "globe",
    bars: [55, 68, 75, 84, 92, 99],
  },
  {
    id: "social-growth",
    eyebrow: "04 / Brand Momentum",
    title: "Social Media Marketing & Management",
    metricLabel: "Channel Presence",
    metricValue: "Full-Funnel",
    summary:
      "Cohesive creative calendars, targeted social reach campaigns, and active community management under one roof.",
    highlights: ["Content Calendars", "Campaign Creatives", "Audience Engagement"],
    icon: "megaphone",
    bars: [42, 60, 70, 82, 90, 95],
  },
];

function SlideIcon({ type }: { type: SlideItem["icon"] }) {
  switch (type) {
    case "search":
      return <Search className="size-5 text-[var(--brand-primary-bright)]" />;
    case "trending":
      return <TrendingUp className="size-5 text-[var(--brand-primary-bright)]" />;
    case "globe":
      return <Globe className="size-5 text-[var(--brand-primary-bright)]" />;
    case "megaphone":
      return <Megaphone className="size-5 text-[var(--brand-primary-bright)]" />;
  }
}

export function HeroShowcaseDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  const current = SLIDES[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const tiltX = useSpring(0, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(0, { stiffness: 220, damping: 24 });

  function handleDeckMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 7);
    tiltY.set(px * 7);
  }

  function handleDeckLeave() {
    tiltX.set(0);
    tiltY.set(0);
    setPaused(false);
  }

  return (
    <div
      style={{ perspective: 1100 }}
      className="relative flex items-center gap-3 sm:gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseMove={handleDeckMove}
      onMouseLeave={handleDeckLeave}
    >
      {/* Main Interactive 3D Showcase Card */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
        }
        className="relative flex-1 rounded-2xl border border-white/12 bg-gradient-to-br from-[#161115] via-[#0e0c0e] to-[#1a0d14] p-5 sm:p-7 shadow-[0_24px_80px_-20px_rgba(138,55,81,0.45)] overflow-hidden will-change-transform"
      >
        <AnimatedBorderBeam />
        {/* Top Burgundy Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[var(--brand-primary)]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 size-56 rounded-full bg-[var(--brand-deep)]/60 blur-3xl"
        />

        {/* Window Chrome + Controls */}
        <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[var(--brand-primary-bright)]" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-xs text-[var(--ink-on-dark-muted)]">
              dls-growth-engine.tsx
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play showcase slides" : "Pause showcase slides"}
              className="inline-flex items-center justify-center size-7 rounded-full border border-white/15 bg-white/5 text-white/75 hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:text-white transition-colors"
            >
              {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
            </button>
            <button
              type="button"
              onClick={handleNext}
              data-cursor="Next"
              aria-label="Next showcase slide"
              className="inline-flex items-center justify-center size-7 rounded-full border border-white/15 bg-white/5 text-white hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-colors"
            >
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Animated Slide Content */}
        <div className="relative z-10 pt-5 min-h-[295px] sm:min-h-[310px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.98, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -14, scale: 0.98, filter: "blur(4px)" }
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {/* Slide Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--brand-sand)]">
                    <Sparkles className="size-3 text-[var(--brand-primary-bright)]" />
                    <DecryptedText text={current.eyebrow} />
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {current.title}
                  </h3>
                </div>
                <div className="shrink-0 size-11 rounded-xl border border-[var(--brand-primary)]/45 bg-[var(--brand-primary)]/15 flex items-center justify-center">
                  <SlideIcon type={current.icon} />
                </div>
              </div>

              {/* Summary */}
              <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                {current.summary}
              </p>

              {/* Animated Visual Metric Bar Chart */}
              <div className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-white/75">
                    <BarChart3 className="size-3.5 text-[var(--brand-primary-bright)]" />
                    {current.metricLabel}
                  </span>
                  <span className="font-mono font-semibold text-white">
                    {current.metricValue}
                  </span>
                </div>
                <div className="flex items-end gap-2 h-14 pt-1">
                  {current.bars.map((height, idx) => (
                    <motion.div
                      key={`${current.id}-bar-${idx}`}
                      initial={{ height: prefersReducedMotion ? `${height}%` : "15%" }}
                      animate={{ height: `${height}%` }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "flex-1 rounded-t-md transition-colors",
                        idx === current.bars.length - 1
                          ? "bg-gradient-to-t from-[var(--brand-primary)] to-[var(--brand-primary-bright)]"
                          : "bg-white/15 hover:bg-[var(--brand-primary)]/70"
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Capability Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {current.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/90"
                  >
                    <CheckCircle2 className="size-3 text-[var(--brand-primary-bright)]" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Right-Edge Vertical Progress Dots (inspired by func.media video) */}
      <div
        className="hidden sm:flex flex-col items-center gap-2.5 py-2"
        role="tablist"
        aria-label="Showcase slides"
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className="group p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)] rounded-full"
            >
              <span
                className={cn(
                  "block w-1.5 rounded-full transition-all duration-300",
                  isActive
                    ? "h-7 bg-[var(--brand-primary-bright)] shadow-[0_0_10px_var(--brand-primary)]"
                    : "h-2 bg-white/25 group-hover:bg-white/60"
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
