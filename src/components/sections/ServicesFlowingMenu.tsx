"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";
import { cn } from "@/lib/utils";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

function FlowingMenuRow({
  service,
  index,
  enablePointerFx,
  prefersReducedMotion,
  onAnchorFallback,
}: {
  service: ServiceItem;
  index: number;
  enablePointerFx: boolean;
  prefersReducedMotion: boolean;
  onAnchorFallback: (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => void;
}) {
  const rowRef = useRef<HTMLAnchorElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);

  const indexLabel = String(index + 1).padStart(2, "0");

  const getEdge = (e: React.MouseEvent<HTMLAnchorElement>): "top" | "bottom" => {
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return "bottom";
    return e.clientY - rect.top < rect.height / 2 ? "top" : "bottom";
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const marquee = marqueeRef.current;
    const inner = marqueeInnerRef.current;
    if (!marquee || !inner) return;

    if (!enablePointerFx) {
      gsap.set([marquee, inner], { y: "0%" });
      return;
    }

    const edge = getEdge(e);
    gsap.killTweensOf([marquee, inner]);
    gsap
      .timeline({ defaults: { duration: 0.48, ease: "expo.out" } })
      .set(marquee, { y: edge === "top" ? "-101%" : "101%" })
      .set(inner, { y: edge === "top" ? "101%" : "-101%" })
      .to([marquee, inner], { y: "0%" });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const marquee = marqueeRef.current;
    const inner = marqueeInnerRef.current;
    if (!marquee || !inner) return;

    if (!enablePointerFx) {
      gsap.set(marquee, { y: "101%" });
      gsap.set(inner, { y: "-101%" });
      return;
    }

    const edge = getEdge(e);
    gsap.killTweensOf([marquee, inner]);
    gsap
      .timeline({ defaults: { duration: 0.45, ease: "expo.out" } })
      .to(marquee, { y: edge === "top" ? "-101%" : "101%" })
      .to(inner, { y: edge === "top" ? "101%" : "-101%" }, 0);
  };

  const handleFocus = () => {
    const marquee = marqueeRef.current;
    const inner = marqueeInnerRef.current;
    if (!marquee || !inner) return;

    gsap.killTweensOf([marquee, inner]);
    if (prefersReducedMotion) {
      gsap.set([marquee, inner], { y: "0%" });
      return;
    }

    gsap
      .timeline({ defaults: { duration: 0.42, ease: "expo.out" } })
      .set(marquee, { y: "101%" })
      .set(inner, { y: "-101%" })
      .to([marquee, inner], { y: "0%" });
  };

  const handleBlur = () => {
    const marquee = marqueeRef.current;
    const inner = marqueeInnerRef.current;
    if (!marquee || !inner) return;

    gsap.killTweensOf([marquee, inner]);
    if (prefersReducedMotion) {
      gsap.set(marquee, { y: "101%" });
      gsap.set(inner, { y: "-101%" });
      return;
    }

    gsap
      .timeline({ defaults: { duration: 0.36, ease: "expo.out" } })
      .to(marquee, { y: "101%" })
      .to(inner, { y: "-101%" }, 0);
  };

  const ribbonContent = (
    <span className="inline-flex items-center gap-4">
      <span className="font-semibold text-sm sm:text-base tracking-tight">
        {service.title}
      </span>
      <span className="size-1.5 rounded-full bg-[var(--brand-sand)]" />
      {service.deliverables.map((deliverable) => (
        <React.Fragment key={deliverable}>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/90">
            {deliverable}
          </span>
          <span className="size-1 rounded-full bg-[var(--brand-sand)]/80" />
        </React.Fragment>
      ))}
      <ArrowUpRight className="size-4 text-[var(--brand-sand)] shrink-0" />
    </span>
  );

  return (
    <a
      ref={rowRef}
      href={`#${service.slug}`}
      data-cursor="Jump"
      onClick={(e) => onAnchorFallback(e, service.slug)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn(
        "relative block overflow-hidden py-4 px-2 sm:px-3 transition-colors",
        "focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)]"
      )}
    >
      {/* Resting Row Content */}
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex items-center gap-3 sm:gap-4">
          <span className="w-6 shrink-0 font-mono text-xs text-[var(--brand-sand)]/80">
            {indexLabel}
          </span>
          <ServiceIcon
            name={service.icon}
            className="size-4 shrink-0 text-[var(--brand-primary-bright)]"
          />
          <span className="truncate text-base sm:text-lg font-semibold text-white tracking-tight">
            {service.title}
          </span>
        </div>

        <div className="shrink-0 flex items-center gap-3">
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-on-dark-muted)]">
            {service.tag}
          </span>
          <ArrowUpRight className="size-4 text-white/45 shrink-0" />
        </div>
      </div>

      {/* Swept Burgundy Ribbon Overlay */}
      <div
        ref={marqueeRef}
        aria-hidden="true"
        style={{ transform: "translateY(101%)" }}
        className="pointer-events-none absolute inset-0 bg-[var(--brand-primary)] text-white overflow-hidden"
      >
        <div
          ref={marqueeInnerRef}
          style={{ transform: "translateY(-101%)" }}
          className="h-full w-full flex items-center"
        >
          <div className="dls-flowing-marquee-track flex w-max items-center gap-6 whitespace-nowrap px-4">
            {ribbonContent}
            {ribbonContent}
          </div>
        </div>
      </div>
    </a>
  );
}

export function ServicesFlowingMenu() {
  const { enablePointerFx, prefersReducedMotion } = useMotionEnvironment();

  const handleAnchorFallback = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    if (document.getElementById(targetId)) return;
    const fallbackEl = document.getElementById("solutions");
    if (!fallbackEl) return;
    e.preventDefault();
    fallbackEl.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="w-full">
      {/* Top Micro-Header */}
      <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
        <div className="inline-flex items-center gap-2 text-white/80">
          <span className="size-2 rounded-full bg-[var(--brand-primary-bright)]" />
          <span>06 Core Capabilities</span>
        </div>
        <span className="hidden sm:inline text-[var(--brand-sand)]">
          Hover to inspect · Click to jump
        </span>
      </div>

      {/* Hairline-Separated FlowingMenu Rows */}
      <nav
        aria-label="Core capabilities quick navigation"
        className="border-y border-white/15 divide-y divide-white/10"
      >
        {SERVICES.map((service, idx) => (
          <FlowingMenuRow
            key={service.slug}
            service={service}
            index={idx}
            enablePointerFx={enablePointerFx}
            prefersReducedMotion={prefersReducedMotion}
            onAnchorFallback={handleAnchorFallback}
          />
        ))}
      </nav>

      {/* Bottom Frameless Quick-Jump Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[var(--ink-on-dark-muted)]">
          Prefer an integrated roadmap?
        </span>
        <a
          href="#growth-packages"
          onClick={(e) => handleAnchorFallback(e, "growth-packages")}
          className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.14em] text-[var(--brand-primary-bright)] hover:text-white transition-colors"
        >
          View 03 Growth Packages
          <ArrowRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
