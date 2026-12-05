"use client";

import React, { useEffect, useRef } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionEnvironment } from "./useMotionEnvironment";

gsap.registerPlugin(ScrollTrigger);

function LenisScrollSync() {
  const pathname = usePathname();
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;

    const refresh = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        refresh();
        const raf = requestAnimationFrame(() => {
          lenis.resize();
          lenis.scrollTo(target, { immediate: true });
          ScrollTrigger.refresh();
        });
        const settleTimer = window.setTimeout(refresh, 180);
        return () => {
          cancelAnimationFrame(raf);
          window.clearTimeout(settleTimer);
        };
      }
    }

    lenis.scrollTo(0, { immediate: true });
    refresh();
    const raf = requestAnimationFrame(refresh);
    const settleTimer = window.setTimeout(refresh, 180);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
    };
  }, [pathname, lenis]);

  useEffect(() => {
    if (!lenis) return;

    const ro = new ResizeObserver(() => {
      lenis.resize();
    });

    ro.observe(document.body);
    const main = document.querySelector("main");
    if (main) ro.observe(main);

    return () => ro.disconnect();
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;

    function handleAnchorClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const el = document.getElementById(href.slice(1));
      if (!el) return;

      e.preventDefault();
      lenis?.scrollTo(el, { duration: 1.15 });
    }

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, [lenis]);

  return null;
}

function NativeRouteScrollSync() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isDesktop, canHover, prefersReducedMotion } = useMotionEnvironment();
  const lenisRef = useRef<LenisRef>(null);

  // Only run Lenis + GSAP RAF loop on desktop pointer devices; keep mobile 100% native scroll
  const useLenisSmooth = isDesktop && canHover && !prefersReducedMotion;

  useEffect(() => {
    if (!useLenisSmooth) return;

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [useLenisSmooth]);

  if (!useLenisSmooth) {
    return (
      <MotionConfig reducedMotion="user">
        <NativeRouteScrollSync />
        {children}
      </MotionConfig>
    );
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
      }}
    >
      <MotionConfig reducedMotion="user">
        <LenisScrollSync />
        {children}
      </MotionConfig>
    </ReactLenis>
  );
}
