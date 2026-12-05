import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Sparkles } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import {
  BlurText,
  MagneticButton,
  Reveal,
  ShinyText,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PillarIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_CONTENT.heroSubtitle,
};

export default function AboutPage() {
  return (
    <>
      {/* ===================================================================
          1. ABOUT EDITORIAL DARK HERO
          =================================================================== */}
      <section className="relative overflow-hidden bg-[var(--surface-black)] text-white pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-1/4 size-[440px] rounded-full bg-[var(--brand-primary)]/22 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <Reveal yOffset={10}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-deep)]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-white">
                <Sparkles className="size-3.5 text-[var(--brand-primary-bright)]" />
                About Digital Logical Solutions
              </span>
            </Reveal>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] text-white">
              <BlurText
                text={ABOUT_CONTENT.heroTitle}
                highlightWords={["Logical", "Solutions"]}
                highlightClassName="text-[var(--brand-primary-bright)]"
              />
            </h1>

            <Reveal delay={0.18}>
              <p className="text-lg sm:text-xl text-white/90 font-medium leading-relaxed">
                {ABOUT_CONTENT.heroSubtitle}
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="text-base text-[var(--ink-on-dark-muted)] leading-relaxed max-w-2xl">
                {ABOUT_CONTENT.heroBody}
              </p>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="pt-2">
                <MagneticButton>
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-12 px-7 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold shadow-[0_12px_32px_-8px_var(--brand-primary)]"
                    )}
                  >
                    Let&apos;s Work Together
                    <ArrowRight className="size-4" />
                  </Link>
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. WHY WE STARTED — White Asymmetric Narrative + Architectural Card
          =================================================================== */}
      <section className="bg-[var(--surface-white)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Bespoke Brand Visual Block (Replaces Stock Desk Photo) */}
            <div className="lg:col-span-5">
              <Reveal>
                <SpotlightCard className="p-8 sm:p-10 bg-[var(--surface-black)] text-white">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--brand-sand)]">
                        Founded on Clarity
                      </span>
                      <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[var(--brand-primary)] font-mono text-xs font-bold text-white">
                        DLS
                      </span>
                    </div>

                    <div className="space-y-3">
                      <p className="text-2xl sm:text-3xl font-bold leading-snug text-white">
                        Strategy first.{" "}
                        <span className="text-[var(--brand-primary-bright)]">
                          Accountable execution
                        </span>{" "}
                        always.
                      </p>
                      <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                        Built in Lahore to give modern businesses an agency
                        experience with direct communication and measurable
                        progress.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                      <div>
                        <div className="font-mono text-xs uppercase text-[var(--ink-on-dark-muted)]">
                          Focus
                        </div>
                        <div className="mt-1 text-sm font-semibold text-white">
                          Marketing &amp; Web
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-xs uppercase text-[var(--ink-on-dark-muted)]">
                          Approach
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[var(--brand-primary-bright)]">
                          Verified Milestones
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                  <span className="h-px w-6 bg-[var(--brand-primary)]" />
                  Our Origin
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
                  {ABOUT_CONTENT.whyStartedTitle}
                </h2>
              </Reveal>

              <div className="space-y-4">
                {ABOUT_CONTENT.whyStartedParagraphs.map((para, idx) => (
                  <Reveal key={idx} delay={0.1 + idx * 0.08}>
                    <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                      {para}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. A SMARTER WAY TO WORK TOGETHER — 4 Value Cards
          =================================================================== */}
      <section className="bg-[var(--surface-subtle)] border-y border-[var(--border)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                How We Partner
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
                {ABOUT_CONTENT.smarterWayTitle}
              </h2>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.smarterWayPillars.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-6 transition-all duration-300 hover:border-[var(--brand-primary)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(138,55,81,0.35)]">
                  <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--brand-tint)] text-[var(--brand-primary)] transition-colors duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                    <PillarIcon name={item.icon} className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===================================================================
          4. OUR MISSION & OUR VISION — High-Contrast White vs Jet Black Split
          =================================================================== */}
      <section className="bg-[var(--surface-white)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission — White Card with Burgundy Border Accent */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface-white)] p-8 sm:p-10 shadow-xs transition-colors hover:border-[var(--brand-primary)]">
                <div className="mb-6 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--brand-tint)] text-[var(--brand-primary)]">
                  <Compass className="size-6" />
                </div>
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[var(--brand-primary)] mb-2">
                  Purpose
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mb-4">
                  {ABOUT_CONTENT.missionTitle}
                </h3>
                <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                  {ABOUT_CONTENT.missionBody}
                </p>
              </div>
            </Reveal>

            {/* Vision — Jet Black Card with Burgundy Spotlight */}
            <Reveal delay={0.1}>
              <SpotlightCard className="h-full rounded-3xl p-8 sm:p-10 bg-[var(--surface-black)] text-white">
                <div className="mb-6 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white">
                  <Eye className="size-6" />
                </div>
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[var(--brand-sand)] mb-2">
                  Direction
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {ABOUT_CONTENT.visionTitle}
                </h3>
                <p className="text-base text-[var(--ink-on-dark-muted)] leading-relaxed">
                  {ABOUT_CONTENT.visionBody}
                </p>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. KINETIC STATEMENT BAND ("YOURS ... NEXT?")
          =================================================================== */}
      <section className="relative overflow-hidden bg-[var(--surface-black)] text-white py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto size-[420px] rounded-full bg-[var(--brand-primary)]/20 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <Reveal>
            <p className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
              We help businesses like{" "}
              <ShinyText className="italic">YOURS</ShinyText> to scale.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Are you{" "}
              <span className="text-[var(--brand-primary-bright)] italic">
                NEXT
              </span>
              ?
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================
          6. OUR PROMISE
          =================================================================== */}
      <section className="bg-[var(--surface-white)] pt-20 pb-6 sm:pt-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
              Our Promise
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
              {ABOUT_CONTENT.promiseTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
              {ABOUT_CONTENT.promiseBody}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Ready to Take the Next Step?"
        description="Let's build a stronger digital presence for your brand with creative solutions and strategies engineered around your goals."
        ctaLabel="Contact Us"
        ctaHref="/contact"
      />
    </>
  );
}
