"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMotionEnvironment } from "./useMotionEnvironment";

export function CurtainStack({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // Never use overflow-hidden on a sticky ancestor
  return <div className={cn("relative", className)}>{children}</div>;
}

interface StackingSectionProps {
  id: string;
  label?: string;
  zIndex?: number;
  theme?: "dark" | "light";
  isFirst?: boolean;
  isLast?: boolean;
  pin?: boolean;
  fullHeight?: boolean;
  className?: string;
  children: React.ReactNode;
}

function StickyCurtainLayer({
  sentinelRef,
  className,
  children,
}: {
  sentinelRef: React.RefObject<HTMLDivElement | null>;
  className?: string;
  children: React.ReactNode;
}) {
  const exitProgress = useMotionValue(0);

  useEffect(() => {
    const update = () => {
      const sentinel = sentinelRef.current;
      if (!sentinel) return;
      const vh = window.innerHeight || 1;
      const rect = sentinel.getBoundingClientRect();
      const docTop = rect.top + window.scrollY;
      // For sections shorter than 100vh at the top of the document, start from their resting top
      const startY = docTop < vh ? Math.max(1, docTop) : vh;
      const raw = (startY - rect.top) / startY;
      const clamped = Math.max(0, Math.min(1, raw));
      exitProgress.set(clamped);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sentinelRef, exitProgress]);

  const scale = useTransform(exitProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(exitProgress, [0, 1], [1, 0.55]);
  const dimOpacity = useTransform(exitProgress, [0, 1], [0, 0.22]);

  return (
    <motion.div
      style={{
        scale,
        opacity,
        transformOrigin: "center top",
      }}
      className={cn("relative h-full w-full will-change-transform", className)}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ opacity: dimOpacity }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] bg-black"
      />
    </motion.div>
  );
}

export function StackingSection({
  id,
  label,
  zIndex = 10,
  theme = "dark",
  isFirst = false,
  isLast = false,
  pin = true,
  fullHeight = true,
  className,
  children,
}: StackingSectionProps) {
  const { enableCurtains } = useMotionEnvironment();
  const sectionRef = useRef<HTMLElement>(null);
  const exitSentinelRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(0);

  const isStickyActive = enableCurtains && pin && !isLast;

  useEffect(() => {
    if (!isStickyActive || !sectionRef.current) {
      setStickyTop(0);
      return;
    }

    const measure = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      setStickyTop(Math.min(0, vh - rect.height));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sectionRef.current);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isStickyActive]);

  const groundClasses =
    theme === "dark"
      ? "bg-[var(--surface-black)] text-white"
      : "bg-[var(--surface-white)] text-[var(--ink-primary)]";

  const incomingCurtainClasses = !isFirst
    ? cn(
        "rounded-t-[1.75rem] lg:rounded-t-[2rem]",
        theme === "light"
          ? "border-t border-black/10 shadow-[0_-24px_60px_-14px_rgba(10,10,11,0.32)]"
          : "border-t border-white/12 shadow-[0_-24px_60px_-14px_rgba(0,0,0,0.6)]"
      )
    : "";

  return (
    <>
      {/* True-flow anchor marker so scroll-to-section & hash links work cleanly even upward */}
      <div
        id={id}
        data-curtain-anchor={id}
        data-curtain-label={label ?? id}
        aria-hidden="true"
        className="pointer-events-none h-0 w-full scroll-mt-20"
      />

      <section
        ref={sectionRef}
        data-curtain-section={id}
        style={{
          position: isStickyActive ? "sticky" : "relative",
          top: isStickyActive ? stickyTop : undefined,
          zIndex,
          backgroundColor:
            theme === "dark" ? "var(--surface-black)" : "var(--surface-white)",
        }}
        className={cn(
          "relative w-full",
          fullHeight && "lg:min-h-screen",
          groundClasses,
          incomingCurtainClasses,
          !isStickyActive && className
        )}
      >
        {isStickyActive ? (
          <StickyCurtainLayer sentinelRef={exitSentinelRef} className={className}>
            {children}
          </StickyCurtainLayer>
        ) : (
          children
        )}
      </section>

      {!isLast && (
        <div
          ref={exitSentinelRef}
          aria-hidden="true"
          className="pointer-events-none h-0 w-full"
        />
      )}
    </>
  );
}

export const CurtainSection = StackingSection;
