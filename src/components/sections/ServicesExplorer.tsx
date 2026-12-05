"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { GROWTH_PACKAGES, SERVICES } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MagneticButton,
  Reveal,
  SpotlightCard,
  TiltedCard,
} from "@/components/motion/MotionPrimitives";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { cn } from "@/lib/utils";

type ViewMode = "all" | "services" | "packages";

export function ServicesExplorer() {
  const [view, setView] = useState<ViewMode>("all");
  const prefersReducedMotion = useReducedMotion();

  const showServices = view === "all" || view === "services";
  const showPackages = view === "all" || view === "packages";

  return (
    <section className="bg-[var(--surface-white)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Interactive Filter Tabs */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
            <div className="space-y-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                Explore Solutions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                Tailored Services &amp; Growth Packages
              </h2>
            </div>

            <Tabs
              value={view}
              onValueChange={(val) => setView((val as ViewMode) || "all")}
            >
              <TabsList className="h-11 rounded-xl bg-[var(--surface-subtle)] p-1 border border-[var(--border)]">
                <TabsTrigger
                  value="all"
                  className="px-4 rounded-lg text-xs sm:text-sm font-medium data-active:bg-[var(--surface-black)] data-active:text-white"
                >
                  All Solutions
                </TabsTrigger>
                <TabsTrigger
                  value="services"
                  className="px-4 rounded-lg text-xs sm:text-sm font-medium data-active:bg-[var(--brand-primary)] data-active:text-white"
                >
                  Individual Services
                </TabsTrigger>
                <TabsTrigger
                  value="packages"
                  className="px-4 rounded-lg text-xs sm:text-sm font-medium data-active:bg-[var(--brand-primary)] data-active:text-white"
                >
                  Growth Packages
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-20"
          >
            {/* ===============================================================
                INDIVIDUAL SERVICES GRID (6 Equal-Height Cards — NO PRICES)
                =============================================================== */}
            {showServices && (
              <div className="space-y-8">
                <div className="max-w-2xl space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    01 / Individual Capabilities
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                    Explore Our Individual Services
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                    Choose the exact digital capabilities your business needs.
                    Every scope is customized around your goals and timeline.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {SERVICES.map((service) => (
                    <div
                      key={service.slug}
                      id={service.slug}
                      className="scroll-mt-24 h-full"
                    >
                      <TiltedCard maxTilt={4}>
                        <article className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-7 transition-all duration-300 hover:border-[var(--brand-primary)] hover:shadow-[0_22px_50px_-24px_rgba(138,55,81,0.35)]">
                          <div className="space-y-5">
                            <div className="flex items-center justify-between gap-3">
                              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-[var(--brand-tint)] text-[var(--brand-primary)] transition-colors duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                                <ServiceIcon name={service.icon} className="size-5" />
                              </div>
                              <Badge
                                variant="secondary"
                                className="bg-[var(--surface-subtle)] text-[var(--ink-secondary)] font-mono text-[11px] border border-[var(--border)]"
                              >
                                {service.tag}
                              </Badge>
                            </div>

                            <div className="space-y-2">
                              <h4 className="text-xl font-bold text-[var(--ink-primary)]">
                                {service.title}
                              </h4>
                              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                                {service.fullDescription}
                              </p>
                            </div>

                            <div className="pt-2 space-y-2.5 border-t border-[var(--border)]">
                              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--brand-primary)] font-semibold">
                                Key Deliverables
                              </span>
                              <ul className="space-y-2">
                                {service.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                                  >
                                    <Check className="size-4 shrink-0 text-[var(--brand-primary)] mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-7 pt-4 border-t border-[var(--border)]">
                            <Link
                              href={`/contact?service=${service.slug}`}
                              className={cn(
                                buttonVariants({ size: "default" }),
                                "w-full h-11 rounded-xl bg-[var(--surface-black)] text-white hover:bg-[var(--brand-primary)] font-semibold transition-colors"
                              )}
                            >
                              Request Proposal
                              <ArrowRight className="size-4" />
                            </Link>
                          </div>
                        </article>
                      </TiltedCard>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                DIGITAL GROWTH PACKAGES (3 Equal-Height Tiers — NO PRICES)
                =============================================================== */}
            {showPackages && (
              <div className="space-y-8">
                <div className="max-w-2xl space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    02 / Integrated Roadmaps
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                    Our Digital Growth Packages
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                    Carefully structured service bundles designed to give your
                    business the right combination of visibility, content, and
                    web infrastructure.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  {GROWTH_PACKAGES.map((pkg) =>
                    pkg.featured ? (
                      <SpotlightCard
                        key={pkg.slug}
                        spotlightColor="rgba(168, 69, 101, 0.3)"
                        className="flex flex-col justify-between rounded-3xl border-[var(--brand-primary)] bg-[var(--surface-black)] p-8 text-white shadow-[0_28px_70px_-24px_rgba(138,55,81,0.65)]"
                      >
                        <div className="space-y-6">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs uppercase tracking-widest text-[var(--brand-sand)]">
                              Recommended
                            </span>
                            {pkg.badge && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-xs font-semibold text-white">
                                <Sparkles className="size-3" />
                                {pkg.badge}
                              </span>
                            )}
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-2xl font-bold text-white">
                              {pkg.name}
                            </h4>
                            <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                              {pkg.tagline}
                            </p>
                          </div>

                          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/85">
                            <span className="font-mono uppercase tracking-wider text-[var(--brand-sand)] block mb-1">
                              Ideal For
                            </span>
                            {pkg.idealFor}
                          </div>

                          <div className="space-y-3 pt-2">
                            <span className="block font-mono text-xs uppercase tracking-wider text-[var(--brand-primary-bright)] font-semibold">
                              What&apos;s Included
                            </span>
                            <ul className="space-y-2.5">
                              {pkg.included.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm text-white/90"
                                >
                                  <Check className="size-4 shrink-0 text-[var(--brand-primary-bright)] mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/12">
                          <MagneticButton className="w-full">
                            <Link
                              href={`/contact?service=${pkg.slug}`}
                              className={cn(
                                buttonVariants({ size: "lg" }),
                                "w-full h-12 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold shadow-[0_12px_30px_-8px_var(--brand-primary)]"
                              )}
                            >
                              Request Custom Scope
                              <ArrowRight className="size-4" />
                            </Link>
                          </MagneticButton>
                        </div>
                      </SpotlightCard>
                    ) : (
                      <article
                        key={pkg.slug}
                        className="flex h-full flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface-white)] p-8 transition-all duration-300 hover:border-[var(--brand-primary)] hover:shadow-[0_22px_50px_-24px_rgba(138,55,81,0.3)]"
                      >
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs uppercase tracking-widest text-[var(--brand-primary)] font-semibold">
                              Growth Tier
                            </span>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-2xl font-bold text-[var(--ink-primary)]">
                              {pkg.name}
                            </h4>
                            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                              {pkg.tagline}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
                            <span className="font-mono uppercase tracking-wider text-[var(--brand-primary)] font-semibold block mb-1">
                              Ideal For
                            </span>
                            {pkg.idealFor}
                          </div>

                          <div className="space-y-3 pt-2">
                            <span className="block font-mono text-xs uppercase tracking-wider text-[var(--ink-primary)] font-semibold">
                              What&apos;s Included
                            </span>
                            <ul className="space-y-2.5">
                              {pkg.included.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                                >
                                  <Check className="size-4 shrink-0 text-[var(--brand-primary)] mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-[var(--border)]">
                          <Link
                            href={`/contact?service=${pkg.slug}`}
                            className={cn(
                              buttonVariants({ size: "lg" }),
                              "w-full h-12 rounded-xl bg-[var(--surface-black)] hover:bg-[var(--brand-primary)] text-white font-semibold transition-colors"
                            )}
                          >
                            Request Custom Scope
                            <ArrowRight className="size-4" />
                          </Link>
                        </div>
                      </article>
                    )
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
