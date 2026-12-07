"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { DLS_EASE } from "@/components/motion/tokens";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";

const HORIZON_CURVE = "M -60 258 Q 720 68 1500 258";
const HORIZON_DOME = "M -60 258 Q 720 68 1500 258 L 1500 280 L -60 280 Z";

export function HeroHorizonBackdrop() {
  const { enablePointerFx, prefersReducedMotion } = useMotionEnvironment();

  const pointerX = useMotionValue(50);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(ellipse 26% 115px at ${smoothX}% 60%, rgba(211, 176, 165, 0.24) 0%, rgba(168, 69, 101, 0.14) 48%, transparent 78%)`;

  useEffect(() => {
    if (!enablePointerFx) return;

    const handlePointerMove = (e: PointerEvent) => {
      const vw = window.innerWidth || 1;
      const pct = Math.max(12, Math.min(88, (e.clientX / vw) * 100));
      pointerX.set(pct);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [enablePointerFx, pointerX]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Architectural Micro-Grid */}
      <InteractiveGridCanvas cellSize={56} beamCount={6} showAurora={false} />

      {/* Soft Upper Vignette so Typography Reads with High Clarity */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 42%, rgba(10, 10, 11, 0.28) 0%, rgba(10, 10, 11, 0.56) 72%, rgba(10, 10, 11, 0.78) 100%)",
        }}
      />

      {/* Concentric Architectural Orbital Hairlines (Studio DNA shared with About) */}
      <svg
        viewBox="0 0 1200 1200"
        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 size-[760px] sm:size-[1040px] lg:size-[1220px] opacity-70"
      >
        <circle
          cx="600"
          cy="600"
          r="285"
          fill="none"
          stroke="rgba(255,255,255,0.035)"
          strokeWidth="1"
        />
        <circle
          cx="600"
          cy="600"
          r="425"
          fill="none"
          stroke="rgba(168,69,101,0.11)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle
          cx="600"
          cy="600"
          r="560"
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="1"
        />
      </svg>

      {/* Bottom Luminous Burgundy-Sand Horizon Arc */}
      <div className="absolute inset-x-0 bottom-0 h-[260px] sm:h-[300px] lg:h-[330px]">
        {/* Upward Atmospheric Burgundy Bloom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 72% at 50% 94%, rgba(168, 69, 101, 0.30) 0%, rgba(138, 55, 81, 0.13) 44%, transparent 76%)",
          }}
        />

        {/* Pointer-Tracked Specular Rim Highlight (Desktop Fine-Pointer Only) */}
        {enablePointerFx && (
          <motion.div
            className="absolute inset-0"
            style={{ background: sheenBg }}
          />
        )}

        <svg
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="dls-horizon-dome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b0b12" stopOpacity="0.96" />
              <stop offset="45%" stopColor="#0e090c" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#0a0a0b" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="dls-horizon-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a3751" stopOpacity="0" />
              <stop offset="16%" stopColor="#8a3751" stopOpacity="0.45" />
              <stop offset="38%" stopColor="#a84565" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#d3b0a5" stopOpacity="1" />
              <stop offset="62%" stopColor="#a84565" stopOpacity="0.88" />
              <stop offset="84%" stopColor="#8a3751" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#8a3751" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="dls-horizon-rim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a3751" stopOpacity="0" />
              <stop offset="15%" stopColor="#8a3751" stopOpacity="0.6" />
              <stop offset="36%" stopColor="#a84565" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#f5dce5" stopOpacity="1" />
              <stop offset="64%" stopColor="#a84565" stopOpacity="0.95" />
              <stop offset="85%" stopColor="#8a3751" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8a3751" stopOpacity="0" />
            </linearGradient>

            <filter
              id="dls-horizon-blur"
              x="-10%"
              y="-60%"
              width="120%"
              height="240%"
            >
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          {/* Horizon Surface Dome */}
          <path d={HORIZON_DOME} fill="url(#dls-horizon-dome)" />

          {/* Soft Specular Bloom Along Rim */}
          <path
            d={HORIZON_CURVE}
            fill="none"
            stroke="url(#dls-horizon-glow)"
            strokeWidth="12"
            strokeLinecap="round"
            filter="url(#dls-horizon-blur)"
            opacity={0.6}
          />

          {/* Razor-Crisp Optical Horizon Edge */}
          <motion.path
            d={HORIZON_CURVE}
            fill="none"
            stroke="url(#dls-horizon-rim)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0.2 }
            }
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.05, ease: DLS_EASE }}
          />
        </svg>
      </div>
    </div>
  );
}
