"use client";

import React from "react";
import { motion } from "framer-motion";
import { DLS_DURATION, DLS_EASE, DLS_STAGGER, DLS_VIEWPORT } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

export function StaggerGrid({
  children,
  className,
  stagger = DLS_STAGGER,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const { prefersReducedMotion } = useMotionEnvironment();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={DLS_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGridItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { prefersReducedMotion, travelY } = useMotionEnvironment();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: travelY },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: DLS_DURATION.reveal,
            ease: DLS_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
