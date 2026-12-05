"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface DisciplineItem {
  index: string;
  slug: string;
  title: string;
  tag: string;
  summary: string;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    index: "01",
    slug: "website-development",
    title: "Website Development",
    tag: "Web Systems",
    summary:
      "Modern, responsive web systems engineered for speed, clarity, and conversion.",
  },
  {
    index: "02",
    slug: "seo-services",
    title: "SEO Services",
    tag: "Search Authority",
    summary:
      "Technical & on-page search authority built for compounding organic traffic.",
  },
  {
    index: "03",
    slug: "google-ads-management",
    title: "Google Ads Management",
    tag: "Paid Acquisition",
    summary:
      "High-intent search and display campaigns structured for qualified customer leads.",
  },
  {
    index: "04",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    tag: "Brand Growth",
    summary:
      "Targeted campaigns & cohesive visual storytelling that expand your brand presence.",
  },
];

export function HeroCapabilityIndex() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DISCIPLINES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-2xl border border-white/12 bg-[#0e0c0e] overflow-hidden"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/12 bg-[#0a0a0b]">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[var(--brand-primary)]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
            Core Disciplines Index
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume discipline rotation" : "Pause discipline rotation"}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-white/75 hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:text-white transition-colors cursor-pointer"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>

      {/* 4 Solid Interactive Accordion Rows (Zero Gradients) */}
      <div className="divide-y divide-white/10">
        {DISCIPLINES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.slug}
              className={cn(
                "relative transition-colors duration-200",
                isActive ? "bg-[#151114]" : "bg-[#0e0c0e] hover:bg-[#120f12]"
              )}
            >
              {/* Solid Burgundy Active Indicator Bar */}
              {isActive && (
                <motion.span
                  layoutId="hero-cap-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-y-0 left-0 w-1 bg-[var(--brand-primary)]"
                />
              )}

              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={cn(
                      "font-mono text-xs font-bold tabular-nums transition-colors",
                      isActive
                        ? "text-[var(--brand-primary-bright)]"
                        : "text-white/40"
                    )}
                  >
                    {item.index}
                  </span>
                  <span
                    className={cn(
                      "text-base sm:text-lg font-bold truncate transition-colors",
                      isActive ? "text-white" : "text-white/75"
                    )}
                  >
                    {item.title}
                  </span>
                </div>

                <span
                  className={cn(
                    "shrink-0 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md border transition-colors",
                    isActive
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                      : "border-white/12 bg-white/5 text-white/55"
                  )}
                >
                  {item.tag}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pl-13 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed max-w-md">
                        {item.summary}
                      </p>
                      <Link
                        href={`/services#${item.slug}`}
                        data-cursor="Explore"
                        className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:text-[var(--brand-primary-bright)] transition-colors"
                      >
                        Explore
                        <ArrowRight className="size-3.5 text-[var(--brand-primary-bright)]" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
