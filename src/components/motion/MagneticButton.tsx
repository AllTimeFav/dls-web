"use client";

import React from "react";
import { motion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { DLS_SPRING } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

const MAX_OFFSET_PX = 8;

function clampOffset(value: number) {
  return Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, value));
}

export function MagneticButton({
  children,
  className,
  strength = 0.24,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const { enablePointerFx } = useMotionEnvironment();
  const x = useSpring(0, DLS_SPRING);
  const y = useSpring(0, DLS_SPRING);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enablePointerFx) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(clampOffset(dx * strength));
    y.set(clampOffset(dy * strength));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  if (!enablePointerFx) {
    return (
      <div className={cn("relative inline-block rounded-xl", className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.98 }}
      style={{ x, y }}
      className={cn(
        "group/mag relative inline-block overflow-hidden rounded-xl will-change-transform",
        className
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover/mag:translate-x-full"
      />
    </motion.div>
  );
}
