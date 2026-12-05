"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { StaggerGrid, StaggerGridItem } from "@/components/motion/StaggerGrid";
import { DLS_SPRING } from "@/components/motion/tokens";

export function ContactDirectCards() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <StaggerGrid className="space-y-4">
      {/* Email Card */}
      <StaggerGridItem>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-5 transition-colors hover:border-[var(--brand-primary)]">
          <div className="flex items-start gap-4">
            <div className="shrink-0 inline-flex size-11 items-center justify-center rounded-xl bg-[var(--brand-tint)] text-[var(--brand-primary)]">
              <Mail className="size-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                Email Us At
              </span>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="block font-semibold text-[var(--ink-primary)] hover:text-[var(--brand-primary)] transition-colors break-all"
              >
                {SITE_INFO.email}
              </a>
              <p className="text-xs text-[var(--ink-muted)]">
                For business enquiries and project discussions.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="Copy"
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied-icon"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={DLS_SPRING}
                        className="inline-flex items-center gap-1.5 text-[var(--brand-primary)]"
                      >
                        <Check className="size-3.5" />
                        <span>Copied to clipboard</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-icon"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy className="size-3.5 text-[var(--brand-primary)]" />
                        <span>Copy email address</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </div>
      </StaggerGridItem>

      {/* WhatsApp Card */}
      <StaggerGridItem>
        <a
          href={SITE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Chat"
          className="block rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] group"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 inline-flex size-11 items-center justify-center rounded-xl bg-[var(--brand-tint)] text-[var(--brand-primary)] group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">
              <MessageCircle className="size-5" />
            </div>
            <div className="space-y-1">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                WhatsApp
              </span>
              <span className="block font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-primary)] transition-colors">
                Message at {SITE_INFO.phone}
              </span>
              <p className="text-xs text-[var(--ink-muted)]">
                Connect directly with our team for quick assistance.
              </p>
            </div>
          </div>
        </a>
      </StaggerGridItem>

      {/* Location Dark Spotlight Card */}
      <StaggerGridItem>
        <SpotlightCard className="p-5 bg-[var(--surface-black)] text-white">
          <div className="flex items-start gap-4">
            <div className="shrink-0 inline-flex size-11 items-center justify-center rounded-xl border border-[var(--brand-primary)]/50 bg-[var(--brand-primary)]/20 text-[var(--brand-primary-bright)]">
              <MapPin className="size-5" />
            </div>
            <div className="space-y-1">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-sand)]">
                Studio Base
              </span>
              <span className="block font-semibold text-white">
                {SITE_INFO.location}
              </span>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">
                Partnering with businesses locally and globally.
              </p>
            </div>
          </div>
        </SpotlightCard>
      </StaggerGridItem>
    </StaggerGrid>
  );
}
