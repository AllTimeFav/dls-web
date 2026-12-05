"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface MotionEnvironment {
  isDesktop: boolean;
  canHover: boolean;
  prefersReducedMotion: boolean;
  travelY: number;
  enableCurtains: boolean;
  enablePointerFx: boolean;
}

export function useMotionEnvironment(): MotionEnvironment {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(false);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");

    const update = () => {
      setIsDesktop(desktopMq.matches);
      setCanHover(hoverMq.matches);
    };

    update();
    desktopMq.addEventListener("change", update);
    hoverMq.addEventListener("change", update);

    return () => {
      desktopMq.removeEventListener("change", update);
      hoverMq.removeEventListener("change", update);
    };
  }, []);

  return {
    isDesktop,
    canHover,
    prefersReducedMotion,
    travelY: isDesktop ? 28 : 16,
    enableCurtains: isDesktop && !prefersReducedMotion,
    enablePointerFx: canHover && !prefersReducedMotion,
  };
}
