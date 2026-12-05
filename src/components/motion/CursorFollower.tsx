"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CursorFollower() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.45 });

  const dotX = useSpring(mouseX, { stiffness: 750, damping: 38, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 38, mass: 0.2 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const enableTimer = window.setTimeout(() => setEnabled(true), 0);

    function onMove(e: PointerEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setInteractive(false);
        setLabel(null);
        return;
      }

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      const customLabel = cursorEl?.getAttribute("data-cursor") || null;
      setLabel(customLabel);

      const isInteractive = Boolean(
        customLabel ||
          target.closest(
            'a, button, [role="tab"], [role="button"], input, textarea, select'
          )
      );
      setInteractive(isInteractive);
    }

    function onLeave() {
      setVisible(false);
    }

    function onDown() {
      setPressed(true);
    }

    function onUp() {
      setPressed(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      window.clearTimeout(enableTimer);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {/* Trailing Spring Ring / Contextual Pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        {label ? (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1.5 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(138,55,81,0.45)] border border-white/25"
          >
            <span className="size-1.5 rounded-full bg-white" />
            {label}
          </motion.div>
        ) : (
          <div
            className="rounded-full border transition-all duration-200"
            style={{
              width: interactive ? 40 : 28,
              height: interactive ? 40 : 28,
              borderColor: interactive
                ? "var(--brand-primary-bright)"
                : "rgba(138, 55, 81, 0.55)",
              backgroundColor: interactive
                ? "rgba(138, 55, 81, 0.14)"
                : "transparent",
            }}
          />
        )}
      </motion.div>

      {/* Center Core Dot (hidden when pill label is shown) */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 0.7 : interactive ? 1.25 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 size-2 rounded-full bg-[var(--brand-primary-bright)] shadow-[0_0_10px_var(--brand-primary)]"
      />
    </div>
  );
}
