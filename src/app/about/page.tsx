import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Sparkles } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { FadeUp } from "@/components/motion/FadeUp";
import { TextReveal } from "@/components/motion/TextReveal";
import { StaggerGrid, StaggerGridItem } from "@/components/motion/StaggerGrid";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  CurtainStack,
  StackingSection,
} from "@/components/motion/StackingSection";
import {
  SectionProgressRail,
  type RailSection,
} from "@/components/motion/SectionProgressRail";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { AnimatedBorderBeam } from "@/components/motion/AnimatedBorderBeam";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { GsapKineticStatement } from "@/components/motion/GsapKineticStatement";
import { PillarIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_CONTENT.heroSubtitle,
};

const ABOUT_SECTIONS: RailSection[] = [
  { id: "about-hero", label: "About" },
  { id: "origin", label: "Origin" },
  { id: "values", label: "Values" },
  { id: "statement", label: "Scale" },
  { id: "promise", label: "Promise" },
];

export default function AboutPage() {
  return (
    <>
      <SectionProgressRail sections={ABOUT_SECTIONS} />

      <CurtainStack>
        {/* =================================================================
            1. ABOUT EDITORIAL DARK HERO
            ================================================================= */}
        <StackingSection
          id="about-hero"
          label="About"
          zIndex={10}
          theme="dark"
          isFirst
          className="min-h-[88svh] lg:min-h-screen flex items-center pt-32 pb-20 sm:pt-40 sm:pb-24"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <InteractiveGridCanvas cellSize={56} beamCount={5} showAurora={false} />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              <FadeUp immediate yOffset={10}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-deep)]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-white">
                  <Sparkles className="size-3.5 text-[var(--brand-primary-bright)]" />
                  <DecryptedText text="About Digital Logical Solutions" />
                </span>
              </FadeUp>

              <TextReveal
                as="h1"
                immediate
                text={ABOUT_CONTENT.heroTitle}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] text-white"
                highlightWords={["Logical", "Solutions"]}
                highlightClassName="text-[var(--brand-primary-bright)]"
              />

              <FadeUp immediate delay={0.14}>
                <p className="text-lg sm:text-xl text-white/90 font-medium leading-relaxed">
                  {ABOUT_CONTENT.heroSubtitle}
                </p>
              </FadeUp>

              <FadeUp immediate delay={0.2}>
                <p className="text-base text-[var(--ink-on-dark-muted)] leading-relaxed max-w-2xl">
                  {ABOUT_CONTENT.heroBody}
                </p>
              </FadeUp>

              <FadeUp immediate delay={0.26}>
                <div className="pt-2">
                  <MagneticButton>
                    <Link
                      href="/contact"
                      data-cursor="Start"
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
              </FadeUp>
            </div>
          </div>
        </StackingSection>

        {/* =================================================================
            2. WHY WE STARTED — Curtain-Up White Narrative + Architectural Card
            ================================================================= */}
        <StackingSection
          id="origin"
          label="Origin"
          zIndex={12}
          theme="light"
          className="py-20 sm:py-24 flex items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <FadeUp>
                  <SpotlightCard className="relative p-8 sm:p-10 bg-[var(--surface-black)] text-white">
                    <AnimatedBorderBeam />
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
                </FadeUp>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <FadeUp>
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                      <span className="h-px w-6 bg-[var(--brand-primary)]" />
                      Our Origin
                    </span>
                  </FadeUp>
                  <TextReveal
                    as="h2"
                    text={ABOUT_CONTENT.whyStartedTitle}
                    className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]"
                  />
                </div>

                <div className="space-y-4">
                  {ABOUT_CONTENT.whyStartedParagraphs.map((para, idx) => (
                    <FadeUp key={idx} delay={0.1 + idx * 0.08}>
                      <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                        {para}
                      </p>
                    </FadeUp>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </StackingSection>

        {/* =================================================================
            3. VALUES & MISSION / VISION — Staggered Cards + Contrast Split
            ================================================================= */}
        <StackingSection
          id="values"
          label="Values"
          zIndex={14}
          theme="light"
          fullHeight={false}
          className="bg-[var(--surface-subtle)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
            <div>
              <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    How We Partner
                  </span>
                </FadeUp>
                <TextReveal
                  as="h2"
                  text={ABOUT_CONTENT.smarterWayTitle}
                  className="justify-center text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]"
                />
              </div>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {ABOUT_CONTENT.smarterWayPillars.map((item) => (
                  <StaggerGridItem key={item.title} className="h-full">
                    <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-6 transition-[border-color,transform,box-shadow] duration-300 hover:border-[var(--brand-primary)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(138,55,81,0.35)]">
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
                  </StaggerGridItem>
                ))}
              </StaggerGrid>
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StaggerGridItem className="h-full">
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
              </StaggerGridItem>

              <StaggerGridItem className="h-full">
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
              </StaggerGridItem>
            </StaggerGrid>
          </div>
        </StackingSection>

        {/* =================================================================
            4. PINNED SCROLL-SCRUBBED KINETIC STATEMENT ("YOURS ... NEXT?")
            ================================================================= */}
        <StackingSection
          id="statement"
          label="Scale"
          zIndex={16}
          theme="dark"
          pin={false}
          fullHeight={false}
        >
          <GsapKineticStatement />
        </StackingSection>

        {/* =================================================================
            5. OUR PROMISE & FINAL CTA (Curtain-Up White)
            ================================================================= */}
        <StackingSection
          id="promise"
          label="Promise"
          zIndex={18}
          theme="light"
          isLast
          fullHeight={false}
        >
          <div className="pt-20 pb-6 sm:pt-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
              <FadeUp>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                  Our Promise
                </span>
              </FadeUp>
              <TextReveal
                as="h2"
                text={ABOUT_CONTENT.promiseTitle}
                className="justify-center text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]"
              />
              <FadeUp delay={0.1}>
                <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                  {ABOUT_CONTENT.promiseBody}
                </p>
              </FadeUp>
            </div>
          </div>

          <CtaBanner
            title="Ready to Take the Next Step?"
            description="Let's build a stronger digital presence for your brand with creative solutions and strategies engineered around your goals."
            ctaLabel="Contact Us"
            ctaHref="/contact"
          />
        </StackingSection>
      </CurtainStack>
    </>
  );
}
