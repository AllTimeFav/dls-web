"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import { DLS_SPRING } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

export interface RailSection {
  id: string;
  label: string;
}

export function SectionProgressRail({
  sections,
}: {
  sections: RailSection[];
}) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const lenis = useLenis();
  const { prefersReducedMotion } = useMotionEnvironment();

  useEffect(() => {
    if (sections.length === 0) return;

    const updateActive = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const triggerY = window.scrollY + window.innerHeight * 0.35;
      let currentId = sections[0].id;

      for (const sec of sections) {
        const anchor = document.querySelector<HTMLElement>(
          `[data-curtain-anchor="${sec.id}"]`
        );
        if (!anchor) continue;
        const top = anchor.getBoundingClientRect().top + window.scrollY;
        if (top <= triggerY) {
          currentId = sec.id;
        }
      }

      setActiveId(currentId);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sections]);

  function scrollToSection(id: string) {
    const anchor = document.querySelector<HTMLElement>(
      `[data-curtain-anchor="${id}"]`
    );
    if (!anchor) return;

    const top = anchor.getBoundingClientRect().top + window.scrollY;
    if (lenis && !prefersReducedMotion) {
      lenis.scrollTo(top, { duration: 1.1 });
    } else {
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  if (sections.length < 2) return null;

  return (
    <nav
      aria-label="Section progress"
      className="hidden lg:flex fixed right-5 xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end"
    >
      <div className="flex flex-col items-center gap-2 rounded-full border border-white/15 bg-[#0a0a0b]/82 px-2 py-3 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.55)] backdrop-blur-md">
        {sections.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex items-center justify-center p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary-bright)] rounded-full"
            >
              {/* Hover / Focus Label Tooltip */}
              <span
                className={cn(
                  "pointer-events-none absolute right-8 whitespace-nowrap rounded-full border border-white/15 bg-[#0a0a0b]/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-lg transition-all duration-200",
                  "opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                )}
              >
                {sec.label}
              </span>

              <span className="relative flex items-center justify-center w-2 h-5">
                {isActive ? (
                  <motion.span
                    layoutId="section-progress-active"
                    transition={DLS_SPRING}
                    className="h-5 w-1.5 rounded-full bg-[var(--brand-primary-bright)] shadow-[0_0_12px_var(--brand-primary-glow)]"
                  />
                ) : (
                  <span className="size-1.5 rounded-full bg-white/35 transition-colors duration-200 group-hover:bg-white/80" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
