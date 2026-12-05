"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { DLS_DURATION, DLS_EASE, DLS_VIEWPORT } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

interface FadeUpProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  immediate?: boolean;
}

export function FadeUp({
  children,
  className,
  delay = 0,
  yOffset,
  duration,
  immediate = false,
  ...props
}: FadeUpProps) {
  const { isDesktop, prefersReducedMotion, travelY } = useMotionEnvironment();
  const y = isDesktop ? (yOffset ?? travelY) : Math.min(yOffset ?? 12, 12);
  const activeDuration = duration ?? (isDesktop ? DLS_DURATION.reveal : DLS_DURATION.revealMobile);
  const activeDelay = isDesktop ? delay : Math.min(delay, 0.06);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: Math.min(y, 16) }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: activeDuration,
          delay: activeDelay,
          ease: DLS_EASE,
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={DLS_VIEWPORT}
      transition={{
        duration: activeDuration,
        delay: activeDelay,
        ease: DLS_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
