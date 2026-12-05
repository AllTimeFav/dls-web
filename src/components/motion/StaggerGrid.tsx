"use client";

import React, { createContext, useContext, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { DLS_DURATION, DLS_EASE, DLS_STAGGER, DLS_VIEWPORT } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

interface StaggerContextValue {
  isDesktop: boolean;
  gridInView: boolean;
  stagger: number;
}

const StaggerContext = createContext<StaggerContextValue>({
  isDesktop: false,
  gridInView: false,
  stagger: DLS_STAGGER,
});

export function StaggerGrid({
  children,
  className,
  stagger = DLS_STAGGER,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const { isDesktop, prefersReducedMotion } = useMotionEnvironment();
  const ref = useRef<HTMLDivElement>(null);
  const gridInView = useInView(ref, DLS_VIEWPORT);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  let idx = 0;
  const indexedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    const current = idx++;
    return React.cloneElement(
      child as React.ReactElement<{ staggerIndex?: number }>,
      { staggerIndex: current }
    );
  });

  return (
    <StaggerContext.Provider value={{ isDesktop, gridInView, stagger }}>
      <div ref={ref} className={className}>
        {indexedChildren}
      </div>
    </StaggerContext.Provider>
  );
}

export function StaggerGridItem({
  children,
  className,
  staggerIndex = 0,
}: {
  children: React.ReactNode;
  className?: string;
  staggerIndex?: number;
}) {
  const { prefersReducedMotion, travelY } = useMotionEnvironment();
  const { isDesktop, gridInView, stagger } = useContext(StaggerContext);
  const itemRef = useRef<HTMLDivElement>(null);
  const itemInView = useInView(itemRef, DLS_VIEWPORT);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const shouldShow = isDesktop ? gridInView || itemInView : itemInView;
  const initialY = isDesktop ? travelY : 12;
  const duration = isDesktop ? DLS_DURATION.reveal : DLS_DURATION.revealMobile;
  const delay = isDesktop ? Math.min(staggerIndex * stagger, 0.36) : 0;

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: initialY }}
      animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: initialY }}
      transition={{
        duration,
        delay,
        ease: DLS_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
