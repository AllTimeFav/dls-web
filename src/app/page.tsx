import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  MARQUEE_ITEMS,
  SERVICES,
  SITE_INFO,
  WHY_CHOOSE_US,
} from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  InfiniteMarquee,
  SpotlightCard,
} from "@/components/motion/MotionPrimitives";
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
import { HeroHorizonBackdrop } from "@/components/motion/HeroHorizonBackdrop";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { SiteLoadCurtain } from "@/components/motion/SiteLoadCurtain";
import { HomeProcessTimeline } from "@/components/sections/HomeProcessTimeline";
import { PillarIcon, ServiceIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { cn } from "@/lib/utils";

const HOME_SECTIONS: RailSection[] = [
  { id: "hero", label: "Overview" },
  { id: "expertise", label: "Services" },
  { id: "why-us", label: "Why DLS" },
  { id: "process", label: "How It Works" },
  { id: "start", label: "Start" },
];

export default function HomePage() {
  return (
    <>
      <SiteLoadCurtain />
      <SectionProgressRail sections={HOME_SECTIONS} />

      <CurtainStack>
        {/* =================================================================
            1. FULL-HEIGHT CENTERED HORIZON HERO (Pinned Curtain Base)
            ================================================================= */}
        <StackingSection
          id="hero"
          label="Overview"
          zIndex={10}
          theme="dark"
          isFirst
          className="min-h-[100svh] flex flex-col justify-between pt-16 sm:pt-[72px]"
        >
          <HeroHorizonBackdrop />

          <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col items-center justify-center text-center pt-8 pb-24 sm:pt-10 sm:pb-28 lg:pb-32">
            {/* Centered Studio Eyebrow */}
            <FadeUp immediate yOffset={10}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-[var(--brand-primary-bright)] shadow-[0_0_10px_var(--brand-primary-bright)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
                  <DecryptedText
                    text={`Digital Growth Studio · ${SITE_INFO.location}`}
                  />
                </span>
              </div>
            </FadeUp>

            {/* Monumental Centered 2-Line Headline */}
            <div className="mt-7 sm:mt-8">
              <TextReveal
                as="h1"
                immediate
                stagger={0.1}
                className="text-center text-5xl sm:text-7xl lg:text-[84px] xl:text-[94px] font-extrabold tracking-[-0.04em] leading-[1.01] text-white"
                lines={[
                  <span key="line-1" className="block">
                    Creativity
                  </span>,
                  <span key="line-2" className="mt-1 sm:mt-1.5 block">
                    <span>Backed by </span>
                    <span className="dls-hero-accent">Logic.</span>
                  </span>,
                ]}
              />
            </div>

            {/* Centered Narrative Copy */}
            <FadeUp immediate delay={0.14}>
              <p className="mt-6 sm:mt-7 mx-auto max-w-2xl text-base sm:text-lg lg:text-[19px] text-[var(--ink-on-dark-muted)] leading-relaxed">
                Strategic marketing, impactful content, and modern digital
                experiences engineered to help your business attract, engage, and
                convert with clarity.
              </p>
            </FadeUp>

            {/* Centered Dual CTAs (Existing Site Rounded-XL System) */}
            <FadeUp immediate delay={0.22}>
              <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton>
                  <Link
                    href="/contact"
                    data-cursor="Start"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-12 px-7 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold shadow-[0_14px_34px_-10px_var(--brand-primary-glow)] transition-colors"
                    )}
                  >
                    Start a Project
                    <ArrowRight className="size-4" />
                  </Link>
                </MagneticButton>

                <Link
                  href="/services"
                  data-cursor="Explore"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 px-6 rounded-xl border-white/25 bg-white/5 text-white hover:bg-white hover:text-[var(--ink-primary)] font-medium transition-colors"
                  )}
                >
                  Explore Services
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* Bottom Infinite Capability Ticker */}
          <div className="relative z-10">
            <InfiniteMarquee items={MARQUEE_ITEMS} />
          </div>
        </StackingSection>

        {/* =================================================================
            2. SERVICES BUILT FOR GROWTH — Curtain-Up White Bento Grid
            ================================================================= */}
        <StackingSection
          id="expertise"
          label="Services"
          zIndex={12}
          theme="light"
          className="py-20 sm:py-24 flex items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[var(--border)]">
              <div className="space-y-3 max-w-xl">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    <span className="h-px w-6 bg-[var(--brand-primary)]" />
                    <DecryptedText text="Our Expertise" />
                  </span>
                </FadeUp>
                <TextReveal
                  as="h2"
                  text="Services Built for Growth."
                  className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]"
                />
              </div>
              <FadeUp delay={0.12}>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-md leading-relaxed">
                  A focused suite of digital marketing, content, and engineering
                  services designed to help you attract, engage, and convert your
                  audience.
                </p>
              </FadeUp>
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <StaggerGridItem key={service.slug} className="h-full">
                  <Link
                    href={`/services#${service.slug}`}
                    data-cursor="Explore"
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:shadow-[0_20px_50px_-24px_rgba(138,55,81,0.35)]"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex size-12 items-center justify-center rounded-xl bg-[var(--brand-tint)] text-[var(--brand-primary)] transition-colors duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                          <ServiceIcon name={service.icon} className="size-5" />
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-[var(--surface-subtle)] text-[var(--ink-secondary)] font-mono text-[11px] font-medium border border-[var(--border)]"
                        >
                          {service.tag}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--brand-primary)] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 pt-4 border-t border-[var(--border)] flex items-center justify-between text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-primary)] transition-colors">
                      <span>Explore Scope</span>
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                </StaggerGridItem>
              ))}
            </StaggerGrid>
          </div>
        </StackingSection>

        {/* =================================================================
            3. WHY CHOOSE US — Curtain-Up Obsidian Spotlight Grid
            ================================================================= */}
        <StackingSection
          id="why-us"
          label="Why DLS"
          zIndex={14}
          theme="dark"
          className="py-20 sm:py-24 flex items-center"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-0 right-1/4 size-96 rounded-full bg-[var(--brand-primary)]/18 blur-[110px]"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-xl">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary-bright)]">
                    <span className="h-px w-6 bg-[var(--brand-primary-bright)]" />
                    <DecryptedText text="What Makes Us Different" />
                  </span>
                </FadeUp>
                <TextReveal
                  as="h2"
                  text="Why Choose Us?"
                  className="text-3xl sm:text-4xl font-bold text-white"
                />
              </div>
              <FadeUp delay={0.12}>
                <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)] max-w-md leading-relaxed">
                  A straightforward, accountable digital partner built around
                  clarity, measurable output, and your business goals.
                </p>
              </FadeUp>
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((pillar) => (
                <StaggerGridItem key={pillar.title} className="h-full">
                  <SpotlightCard className="h-full p-7 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                      <div className="shrink-0 inline-flex size-12 items-center justify-center rounded-xl border border-[var(--brand-primary)]/45 bg-[var(--brand-primary)]/15 text-[var(--brand-primary-bright)]">
                        <PillarIcon name={pillar.icon} className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerGridItem>
              ))}
            </StaggerGrid>
          </div>
        </StackingSection>

        {/* =================================================================
            4. HOW IT WORKS — Curtain-Up White SVG PathLength Process Track
            ================================================================= */}
        <StackingSection
          id="process"
          label="How It Works"
          zIndex={16}
          theme="light"
          className="bg-arch-grid-light py-20 sm:py-24 flex items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-xl">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    <span className="h-px w-6 bg-[var(--brand-primary)]" />
                    <DecryptedText text="Simple & Transparent Process" />
                  </span>
                </FadeUp>
                <TextReveal
                  as="h2"
                  text="How It Works"
                  className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]"
                />
              </div>
              <FadeUp delay={0.12}>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-md leading-relaxed">
                  A clear, disciplined four-step workflow to get your project
                  moving — quick, transparent, and hassle-free.
                </p>
              </FadeUp>
            </div>

            <HomeProcessTimeline />
          </div>
        </StackingSection>

        {/* =================================================================
            5. FINAL CTA BANNER
            ================================================================= */}
        <StackingSection
          id="start"
          label="Start"
          zIndex={18}
          theme="light"
          isLast
          fullHeight={false}
        >
          <CtaBanner
            title="Let's Discuss Your Project."
            description="Have an idea or a growth target in mind? Tell us about it — we'd love to build the strategy and digital execution to bring it to life."
            ctaLabel="Start a Project"
            ctaHref="/contact"
          />
        </StackingSection>
      </CurtainStack>
    </>
  );
}
