import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  MARQUEE_ITEMS,
  SERVICES,
  SITE_INFO,
  WHY_CHOOSE_US,
} from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BlurText,
  InfiniteMarquee,
  MagneticButton,
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TiltedCard,
} from "@/components/motion/MotionPrimitives";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { HeroCapabilityIndex } from "@/components/sections/HeroCapabilityIndex";
import { HomeProcessTimeline } from "@/components/sections/HomeProcessTimeline";
import { PillarIcon, ServiceIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      {/* ===================================================================
          1. FULL-HEIGHT EDITORIAL ARCHITECTURAL HERO (Zero Gradients)
          =================================================================== */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[var(--surface-black)] text-white pt-24 sm:pt-28">
        {/* Solid Black Canvas + Interactive Architectural Grid (No Gradients) */}
        <InteractiveGridCanvas cellSize={56} beamCount={6} showAurora={false} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between py-10 sm:py-14 lg:py-16">
          {/* Top Editorial Metadata Rail */}
          <Reveal immediate yOffset={8}>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/12">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-white/85">
                <span className="size-2 rounded-full bg-[var(--brand-primary)]" />
                <DecryptedText text={SITE_INFO.tagline} />
              </div>

              <div className="hidden sm:flex items-center gap-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)]">
                <span>{SITE_INFO.location}</span>
                <span className="text-white/20">/</span>
                <span className="text-white">06 Core Capabilities</span>
              </div>
            </div>
          </Reveal>

          {/* Center Monumental Display Typography */}
          <div className="py-10 sm:py-14 lg:py-16 space-y-4">
            <h1 className="text-5xl sm:text-7xl lg:text-[84px] xl:text-[94px] font-extrabold tracking-[-0.04em] leading-[0.96] text-white">
              <span className="block">
                <BlurText text="Creativity" />
              </span>
              <span className="mt-2 sm:mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-3">
                <BlurText text="Backed by" delay={0.08} />
                <span className="inline-block rounded-xl bg-[var(--brand-primary)] px-4 sm:px-6 py-1 sm:py-1.5 text-white shadow-[0_14px_36px_-10px_var(--brand-primary)]">
                  <BlurText text="Logic." delay={0.16} />
                </span>
              </span>
            </h1>
          </div>

          {/* Bottom Asymmetric Split: Narrative + CTAs | Interactive Discipline Index */}
          <div className="pt-8 border-t border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-5 space-y-6">
              <Reveal immediate delay={0.14}>
                <p className="text-base sm:text-lg text-[var(--ink-on-dark-muted)] leading-relaxed">
                  Strategic marketing, impactful content, and modern digital
                  experiences engineered to help your business attract, engage,
                  and convert with clarity.
                </p>
              </Reveal>

              <Reveal immediate delay={0.2}>
                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton>
                    <Link
                      href="/contact"
                      data-cursor="Start"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-12 px-7 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold transition-colors"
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
                      "h-12 px-6 rounded-xl border-white/25 bg-transparent text-white hover:bg-white hover:text-[var(--ink-primary)] font-medium transition-colors"
                    )}
                  >
                    Explore Services
                  </Link>
                </div>
              </Reveal>

              <Reveal immediate delay={0.26}>
                <a
                  href="#expertise"
                  className="inline-flex items-center gap-2 pt-2 font-mono text-xs uppercase tracking-[0.16em] text-white/60 hover:text-white transition-colors"
                >
                  <ArrowDown className="size-3.5 text-[var(--brand-primary-bright)]" />
                  Scroll to explore capabilities
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal immediate delay={0.18} yOffset={14}>
                <HeroCapabilityIndex />
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bottom Infinite Capability Ticker */}
        <InfiniteMarquee items={MARQUEE_ITEMS} />
      </section>

      {/* ===================================================================
          2. SERVICES BUILT FOR GROWTH — Crisp White Bento Grid
          =================================================================== */}
      <section id="expertise" className="relative bg-[var(--surface-white)] py-20 sm:py-24 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[var(--border)]">
              <div className="space-y-3 max-w-xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                  <span className="h-px w-6 bg-[var(--brand-primary)]" />
                  <DecryptedText text="Our Expertise" />
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
                  Services Built for Growth.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-md leading-relaxed">
                A focused suite of digital marketing, content, and engineering
                services designed to help you attract, engage, and convert your
                audience.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <TiltedCard>
                  <Link
                    href={`/services#${service.slug}`}
                    data-cursor="Explore"
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-7 transition-all duration-300 hover:border-[var(--brand-primary)] hover:shadow-[0_20px_50px_-24px_rgba(138,55,81,0.35)]"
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
                </TiltedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===================================================================
          3. WHY CHOOSE US — High-Contrast Jet Black Spotlight Grid
          =================================================================== */}
      <section className="relative bg-[var(--surface-black)] text-white py-20 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 size-96 rounded-full bg-[var(--brand-primary)]/18 blur-[110px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary-bright)]">
                  <span className="h-px w-6 bg-[var(--brand-primary-bright)]" />
                  <DecryptedText text="What Makes Us Different" />
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Why Choose Us?
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)] max-w-md leading-relaxed">
                A straightforward, accountable digital partner built around
                clarity, measurable output, and your business goals.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((pillar) => (
              <StaggerItem key={pillar.title} className="h-full">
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
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===================================================================
          4. HOW IT WORKS — White Architectural Animated Process Track
          =================================================================== */}
      <section className="relative bg-[var(--surface-white)] bg-arch-grid-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                  <span className="h-px w-6 bg-[var(--brand-primary)]" />
                  <DecryptedText text="Simple & Transparent Process" />
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
                  How It Works
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-md leading-relaxed">
                A clear, disciplined four-step workflow to get your project
                moving — quick, transparent, and hassle-free.
              </p>
            </div>
          </Reveal>

          <HomeProcessTimeline />
        </div>
      </section>

      {/* ===================================================================
          5. FINAL CTA BANNER
          =================================================================== */}
      <CtaBanner
        title="Let's Discuss Your Project."
        description="Have an idea or a growth target in mind? Tell us about it — we'd love to build the strategy and digital execution to bring it to life."
        ctaLabel="Start a Project"
        ctaHref="/contact"
      />
    </>
  );
}
