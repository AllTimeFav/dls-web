"use client";

import React from "react";
import { FadeUp } from "@/components/motion/FadeUp";
import { DecryptedText } from "@/components/motion/DecryptedText";

interface PageHeroHudRailProps {
  label: string;
  metaLeft: React.ReactNode;
  metaRight: React.ReactNode;
}

export function PageHeroHudRail({
  label,
  metaLeft,
  metaRight,
}: PageHeroHudRailProps) {
  return (
    <FadeUp immediate yOffset={8}>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
          <span className="size-2 rounded-full bg-[var(--brand-primary-bright)] shadow-[0_0_10px_var(--brand-primary-bright)]" />
          <DecryptedText text={label} scrambleOnHover />
        </div>

        <div className="hidden sm:flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
          <span>{metaLeft}</span>
          <span className="text-white/20">/</span>
          <span className="text-[var(--brand-sand)]">{metaRight}</span>
        </div>
      </div>
    </FadeUp>
  );
}
