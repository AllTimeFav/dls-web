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
  duration = DLS_DURATION.reveal,
  immediate = false,
  ...props
}: FadeUpProps) {
  const { prefersReducedMotion, travelY } = useMotionEnvironment();
  const y = yOffset ?? travelY;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: Math.min(y, 18) }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration,
          delay,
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
        duration,
        delay,
        ease: DLS_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
