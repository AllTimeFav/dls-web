"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function HomeProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pt-4">
      {/* Animated Connecting Progress Beam (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-[44px] left-[12.5%] right-[12.5%] h-[2px] bg-[var(--line-subtle)]"
      >
        <motion.div
          style={prefersReducedMotion ? { scaleX: 1 } : { scaleX: lineScaleX }}
          className="h-full w-full origin-left bg-gradient-to-r from-[var(--brand-deep)] via-[var(--brand-primary)] to-[var(--brand-primary-bright)] shadow-[0_0_10px_var(--brand-primary-glow)]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STEPS.map((item, idx) => (
          <Reveal key={item.step} delay={idx * 0.08}>
            <div className="group relative h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-6 transition-all duration-300 hover:border-[var(--brand-primary)] hover:shadow-[0_18px_40px_-20px_rgba(138,55,81,0.28)]">
              {/* Step Node */}
              <div className="mb-5 flex items-center justify-between">
                <div className="relative z-10 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--surface-black)] font-mono text-sm font-bold text-white ring-4 ring-[var(--surface-white)] transition-colors duration-300 group-hover:bg-[var(--brand-primary)]">
                  {item.step}
                </div>
                <span className="h-px flex-1 mx-3 bg-[var(--line-subtle)] lg:hidden" />
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--brand-primary)] font-semibold">
                  Step {item.step}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
