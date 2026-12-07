"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion/FadeUp";
import { TextReveal } from "@/components/motion/TextReveal";
import { DLS_SPRING } from "@/components/motion/tokens";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";

const HERO_SCOPE_CHIPS = [
  { value: "website-development", label: "Website" },
  { value: "seo-services", label: "SEO" },
  { value: "google-ads-management", label: "Google Ads" },
  { value: "social-media-marketing", label: "Social Media" },
  { value: "business-growth", label: "Growth Package" },
] as const;

function formatLahoreTime(): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function ContactHeroScope() {
  const lenis = useLenis();
  const { prefersReducedMotion } = useMotionEnvironment();
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedValue, setSelectedValue] = useState<string>("website-development");
  const [copied, setCopied] = useState(false);
  const [lahoreTime, setLahoreTime] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => setLahoreTime(formatLahoreTime());
    updateTime();
    const interval = setInterval(updateTime, 30_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    };
  }, []);

  const selectedOption =
    HERO_SCOPE_CHIPS.find((c) => c.value === selectedValue) ??
    HERO_SCOPE_CHIPS[0];

  const handleSelectChip = (value: string) => {
    setSelectedValue(value);
    window.dispatchEvent(
      new CustomEvent("dls:select-service", { detail: value })
    );
  };

  const handleScrollToInquiry = () => {
    window.dispatchEvent(
      new CustomEvent("dls:select-service", { detail: selectedValue })
    );

    const inquiryEl = document.getElementById("inquiry");
    if (inquiryEl) {
      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(inquiryEl, { duration: 1.1 });
      } else {
        inquiryEl.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    }

    if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    focusTimerRef.current = setTimeout(() => {
      const nameInput = document.getElementById("full-name");
      if (nameInput instanceof HTMLElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 360);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between">
      {/* Top-Left Live Availability Indicator */}
      <FadeUp immediate yOffset={8}>
        <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
          <span className="font-medium text-white/90">Available now</span>
          <span className="text-white/30">·</span>
          <span className="font-mono text-xs text-white/50">
            {lahoreTime ? `Lahore · ${lahoreTime} PKT` : "Lahore PKT"}
          </span>
        </div>
      </FadeUp>

      {/* Centered Minimalist Interactive Core */}
      <div className="my-auto py-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        <TextReveal
          as="h1"
          immediate
          text="What are we building?"
          className="justify-center text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.035em] leading-[1.06] text-white"
        />

        {/* 5 Interactive Scope Pills */}
        <FadeUp immediate delay={0.14}>
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            role="group"
            aria-label="Project scope options"
          >
            {HERO_SCOPE_CHIPS.map((chip) => {
              const isSelected = selectedValue === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectChip(chip.value)}
                  data-cursor="Select"
                  className={cn(
                    "rounded-full border px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)]",
                    isSelected
                      ? "border-[var(--brand-primary-bright)] bg-[var(--brand-primary)]/20 text-white shadow-[0_0_26px_-2px_rgba(168,69,101,0.65),inset_0_0_14px_rgba(168,69,101,0.28)]"
                      : "border-white/14 bg-[#0e0c0e]/75 text-white/65 hover:border-white/30 hover:text-white"
                  )}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Split Email-Copy + Scroll-to-Form Capsule */}
        <FadeUp immediate delay={0.22}>
          <div className="mt-7 inline-flex max-w-full items-center rounded-full border border-white/14 bg-[#121012]/90 backdrop-blur-md shadow-[0_14px_40px_-14px_rgba(0,0,0,0.75)] divide-x divide-white/12">
            <button
              type="button"
              onClick={copyEmail}
              data-cursor="Copy"
              aria-live="polite"
              className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 text-xs sm:text-sm font-medium text-white/90 hover:text-white transition-colors cursor-pointer rounded-l-full focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)]"
            >
              <span className="truncate max-w-[210px] sm:max-w-none">
                {SITE_INFO.email}
              </span>
              <span className="inline-flex items-center text-[var(--brand-sand)]">
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.75, opacity: 0 }}
                      transition={DLS_SPRING}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider"
                    >
                      <Check className="size-3.5" />
                      Copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.85, opacity: 0 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center"
                    >
                      <Copy className="size-3.5 text-white/60" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </button>

            <button
              type="button"
              onClick={handleScrollToInquiry}
              aria-label="Scroll to inquiry form"
              data-cursor="Brief"
              className="inline-flex items-center justify-center px-4 py-3 text-white/75 hover:text-white hover:bg-[var(--brand-primary)]/25 transition-colors cursor-pointer rounded-r-full focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)]"
            >
              <ChevronDown className="size-4" />
            </button>
          </div>
        </FadeUp>

        {/* Subtle Selected Scope Hint */}
        <FadeUp immediate delay={0.28}>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
            Selected: {selectedOption.label} · Click ↓ to complete brief
          </p>
        </FadeUp>
      </div>

      {/* Bottom Optical Spacer to keep core centered clear of WhatsApp FAB */}
      <div className="h-4" aria-hidden="true" />
    </div>
  );
}
