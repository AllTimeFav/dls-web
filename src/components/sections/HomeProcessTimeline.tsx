"use client";

import React, { useId, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { PROCESS_STEPS } from "@/data/site";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { StaggerGrid, StaggerGridItem } from "@/components/motion/StaggerGrid";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";
import { cn } from "@/lib/utils";

const STEP_THRESHOLDS = [0.05, 0.35, 0.65, 0.9] as const;

export function HomeProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gradId = useId();
  const { prefersReducedMotion } = useMotionEnvironment();
  const [litStep, setLitStep] = useState(prefersReducedMotion ? 3 : 0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });
  const staticProgress = useMotionValue(1);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    let next = -1;
    STEP_THRESHOLDS.forEach((threshold, idx) => {
      if (latest >= threshold) next = idx;
    });
    setLitStep(next);
  });

  return (
    <div ref={containerRef} className="relative pt-4">
      {/* Scroll-Scrubbed SVG Path Connector (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-[34px] left-[12.5%] right-[12.5%] h-6"
      >
        <svg
          viewBox="0 0 1000 24"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2c131e" />
              <stop offset="50%" stopColor="#8a3751" />
              <stop offset="100%" stopColor="#a84565" />
            </linearGradient>
          </defs>
          {/* Base architectural track */}
          <path
            d="M 0 12 L 1000 12"
            fill="none"
            stroke="var(--line-subtle)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Scrubbed burgundy SVG pathLength */}
          <motion.path
            d="M 0 12 L 1000 12"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? staticProgress : smoothProgress }}
          />
        </svg>
      </div>

      {/* Scroll-Scrubbed Vertical SVG Connector (Single-column mobile) */}
      <div
        aria-hidden="true"
        className="sm:hidden pointer-events-none absolute top-10 bottom-10 left-[40px] w-4"
      >
        <svg
          viewBox="0 0 16 1000"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <path
            d="M 8 0 L 8 1000"
            fill="none"
            stroke="var(--line-subtle)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <motion.path
            d="M 8 0 L 8 1000"
            fill="none"
            stroke="#8a3751"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? staticProgress : smoothProgress }}
          />
        </svg>
      </div>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STEPS.map((item, idx) => {
          const isLit = prefersReducedMotion || idx <= litStep;
          return (
            <StaggerGridItem key={item.step} className="h-full">
              <div className="group relative h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-6 transition-[border-color,transform,box-shadow] duration-300 hover:border-[var(--brand-primary)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(138,55,81,0.3)]">
                {/* Step Node */}
                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={cn(
                      "relative z-10 inline-flex size-12 items-center justify-center rounded-xl font-mono text-sm font-bold text-white ring-4 ring-[var(--surface-white)] transition-[background-color,box-shadow,transform] duration-300",
                      isLit
                        ? "bg-[var(--brand-primary)] shadow-[0_0_20px_var(--brand-primary-glow)] scale-105"
                        : "bg-[var(--surface-black)]"
                    )}
                  >
                    {item.step}
                  </div>
                  <span className="h-px flex-1 mx-3 bg-[var(--line-subtle)] lg:hidden" />
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--brand-primary)] font-semibold">
                    <DecryptedText text={`Step ${item.step}`} />
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerGridItem>
          );
        })}
      </StaggerGrid>
    </div>
  );
}
