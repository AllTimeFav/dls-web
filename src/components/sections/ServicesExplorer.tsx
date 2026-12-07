"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { GROWTH_PACKAGES, SERVICES } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { FadeUp } from "@/components/motion/FadeUp";
import { TextReveal } from "@/components/motion/TextReveal";
import { StaggerGrid, StaggerGridItem } from "@/components/motion/StaggerGrid";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { DLS_DURATION, DLS_EASE, DLS_SPRING } from "@/components/motion/tokens";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";
import { AnimatedBorderBeam } from "@/components/motion/AnimatedBorderBeam";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { cn } from "@/lib/utils";

type ViewMode = "all" | "services" | "packages";

const TAB_OPTIONS: { value: ViewMode; label: string }[] = [
  { value: "all", label: "All Solutions" },
  { value: "services", label: "Individual Services" },
  { value: "packages", label: "Growth Packages" },
];

export function ServicesExplorer() {
  const [view, setView] = useState<ViewMode>("all");
  const { prefersReducedMotion } = useMotionEnvironment();

  const showServices = view === "all" || view === "services";
  const showPackages = view === "all" || view === "packages";

  return (
    <div className="bg-[var(--surface-white)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Interactive Filter Tabs with Single Sliding Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-1">
            <FadeUp>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                <DecryptedText text="Explore Solutions" />
              </span>
            </FadeUp>
            <TextReveal
              as="h2"
              text="Tailored Services & Growth Packages"
              className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]"
            />
          </div>

          <FadeUp delay={0.1}>
            <Tabs
              value={view}
              onValueChange={(val) => setView((val as ViewMode) || "all")}
            >
              <TabsList className="h-11 rounded-xl bg-[var(--surface-subtle)] p-1 border border-[var(--border)] gap-1">
                {TAB_OPTIONS.map((tab) => {
                  const active = view === tab.value;
                  return (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className={cn(
                        "relative z-10 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer border-0",
                        "!bg-transparent data-active:!bg-transparent data-active:shadow-none",
                        active
                          ? "!text-white data-active:!text-white"
                          : "!text-[var(--ink-secondary)] hover:!text-[var(--ink-primary)]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="services-tab-pill"
                          transition={DLS_SPRING}
                          className="absolute inset-0 z-0 rounded-lg bg-[var(--brand-primary)] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </Tabs>
          </FadeUp>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: DLS_DURATION.micro, ease: DLS_EASE }}
            className="space-y-20"
          >
            {/* ===============================================================
                INDIVIDUAL SERVICES GRID (6 Equal-Height Cards — NO PRICES)
                =============================================================== */}
            {showServices && (
              <div className="space-y-8">
                <div className="max-w-2xl space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    <DecryptedText text="01 / Individual Capabilities" />
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                    Explore Our Individual Services
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                    Choose the exact digital capabilities your business needs.
                    Every scope is customized around your goals and timeline.
                  </p>
                </div>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {SERVICES.map((service) => (
                    <StaggerGridItem key={service.slug} className="h-full">
                      <div id={service.slug} className="scroll-mt-24 h-full">
                        <article
                          data-cursor="Explore"
                          className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:shadow-[0_22px_50px_-24px_rgba(138,55,81,0.35)]"
                        >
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
                      </div>
                    </StaggerGridItem>
                  ))}
                </StaggerGrid>
              </div>
            )}

            {/* ===============================================================
                DIGITAL GROWTH PACKAGES (3 Equal-Height Articles — NO PRICES)
                =============================================================== */}
            {showPackages && (
              <div id="growth-packages" className="space-y-8 scroll-mt-24">
                <div className="max-w-2xl space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    <DecryptedText text="02 / Integrated Roadmaps" />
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

                <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  {GROWTH_PACKAGES.map((pkg) =>
                    pkg.featured ? (
                      <StaggerGridItem key={pkg.slug} className="h-full">
                        <article className="h-full">
                          <SpotlightCard
                            spotlightColor="rgba(168, 69, 101, 0.34)"
                            className="relative flex h-full flex-col justify-between rounded-3xl border-[var(--brand-primary)] bg-[var(--surface-black)] p-8 text-white shadow-[0_28px_70px_-24px_rgba(138,55,81,0.65)]"
                          >
                            <AnimatedBorderBeam />
                            <div className="flex h-full flex-col justify-between">
                              <div className="space-y-5">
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

                                <p className="text-xs text-white/85 border-l-2 border-[var(--brand-primary-bright)] pl-3 py-0.5">
                                  <span className="font-mono uppercase tracking-wider text-[var(--brand-sand)] block mb-0.5">
                                    Ideal For
                                  </span>
                                  {pkg.idealFor}
                                </p>

                                <div className="space-y-3 pt-2 border-t border-white/10">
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
                                    data-cursor="Select"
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
                            </div>
                          </SpotlightCard>
                        </article>
                      </StaggerGridItem>
                    ) : (
                      <StaggerGridItem key={pkg.slug} className="h-full">
                        <article className="flex h-full flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface-white)] p-8 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:shadow-[0_22px_50px_-24px_rgba(138,55,81,0.3)]">
                          <div className="space-y-5">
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

                            <p className="text-xs text-[var(--ink-secondary)] border-l-2 border-[var(--brand-primary)] pl-3 py-0.5">
                              <span className="font-mono uppercase tracking-wider text-[var(--brand-primary)] font-semibold block mb-0.5">
                                Ideal For
                              </span>
                              {pkg.idealFor}
                            </p>

                            <div className="space-y-3 pt-2 border-t border-[var(--border)]">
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
                              data-cursor="Select"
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
                      </StaggerGridItem>
                    )
                  )}
                </StaggerGrid>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
