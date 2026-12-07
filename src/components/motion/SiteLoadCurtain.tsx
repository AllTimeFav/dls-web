"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue } from "framer-motion";
import { SITE_INFO } from "@/data/site";
import { cn } from "@/lib/utils";
import { DLS_EASE } from "@/components/motion/tokens";

type Phase = "entering" | "exiting" | "done";

const CURTAIN_LIFT_EASE = [0.76, 0, 0.24, 1] as const;

// In-memory runtime flag (no sessionStorage/localStorage) so <Activity> re-visiting "/"
// never replays or flashes the curtain, while every full load/refresh of "/" plays once cleanly.
let hasCurtainCompleted = false;

export function SiteLoadCurtain() {
  const [phase, setPhase] = useState<Phase>(() =>
    typeof window !== "undefined" && hasCurtainCompleted ? "done" : "entering"
  );
  const [progress, setProgress] = useState(0);
  const barScaleX = useMotionValue(0);
  const phaseRef = useRef<Phase>(phase);

  useEffect(() => {
    if (hasCurtainCompleted || phaseRef.current === "done") return;

    if (phaseRef.current === "exiting") {
      const finishRaf = window.requestAnimationFrame(() => {
        hasCurtainCompleted = true;
        phaseRef.current = "done";
        setPhase("done");
      });
      return () => window.cancelAnimationFrame(finishRaf);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const skipRaf = window.requestAnimationFrame(() => {
        hasCurtainCompleted = true;
        phaseRef.current = "done";
        setPhase("done");
      });
      return () => window.cancelAnimationFrame(skipRaf);
    }

    let rafId = 0;
    let lastPct = -1;
    barScaleX.set(0);
    const start = performance.now();
    const countDurationMs = 1250;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / countDurationMs);
      const quadInOut =
        t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const eased = 0.25 * t + 0.75 * quadInOut;

      barScaleX.set(eased);
      const nextPct = Math.round(eased * 100);
      if (nextPct !== lastPct) {
        lastPct = nextPct;
        setProgress(nextPct);
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      barScaleX.set(1);
      setProgress(100);
      phaseRef.current = "exiting";
      setPhase("exiting");
    }, 1450);

    const safetyTimer = window.setTimeout(() => {
      hasCurtainCompleted = true;
      phaseRef.current = "done";
      setPhase("done");
    }, 2800);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [barScaleX]);

  if (phase === "done") return null;

  return (
    <motion.div
      data-dls-curtain=""
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={phase === "exiting" ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.9, ease: CURTAIN_LIFT_EASE }}
      style={{
        zIndex: 100,
        backgroundColor: "var(--surface-black)",
        willChange: "transform",
      }}
      onAnimationComplete={() => {
        if (phaseRef.current === "exiting") {
          hasCurtainCompleted = true;
          phaseRef.current = "done";
          setPhase("done");
        }
      }}
      className={cn(
        "fixed inset-0 z-[100] bg-[var(--surface-black)] bg-arch-grid-dark flex flex-col justify-between px-6 sm:px-10 py-8 overflow-hidden select-none border-b border-[var(--brand-primary-bright)]/45",
        phase === "exiting"
          ? "pointer-events-none rounded-b-[2rem]"
          : "pointer-events-auto"
      )}
    >
      {/* Subtle Centered Burgundy Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-80 sm:size-[420px] rounded-full bg-[var(--brand-primary)]/20 blur-[110px]"
      />

      {/* Top Editorial Studio Rail */}
      <motion.div
        animate={
          phase === "exiting" ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.42, ease: DLS_EASE }}
        className="relative z-10 flex items-center justify-between gap-4"
      >
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
          <span className="size-1.5 rounded-full bg-[var(--brand-primary-bright)]" />
          <span>{SITE_INFO.name}</span>
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--brand-sand)]/80">
          {SITE_INFO.location}
        </span>
      </motion.div>

      {/* Center Focal Brand Lockup + Synchronized Progress Hairline */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={
          phase === "exiting" ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.42, ease: DLS_EASE }}
        className="relative z-10 mx-auto flex flex-col items-center text-center gap-5"
      >
        <Image
          src="/images/dls-logo-light.png"
          alt="Digital Logical Solutions"
          width={215}
          height={35}
          priority
          className="h-9 sm:h-11 w-auto object-contain"
        />

        <div className="w-56 sm:w-72 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div
            style={{
              scaleX: barScaleX,
              transformOrigin: "left center",
              willChange: "transform",
            }}
            className="h-full w-full bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-primary-bright)] to-[var(--brand-sand)]"
          />
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
          Creativity Backed by Logic.
        </span>
      </motion.div>

      {/* Bottom Telemetry Bar */}
      <motion.div
        animate={
          phase === "exiting" ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.42, ease: DLS_EASE }}
        className="relative z-10 flex items-end justify-between gap-4"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          Initializing Studio
        </span>

        <span className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white">
          {String(progress).padStart(2, "0")}%
        </span>
      </motion.div>
    </motion.div>
  );
}
