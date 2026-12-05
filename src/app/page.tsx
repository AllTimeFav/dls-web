import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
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
import { Hero3DScene } from "@/components/three/Hero3DScene";
import { Interactive3DStage } from "@/components/three/Interactive3DStage";
import { HeroShowcaseDeck } from "@/components/sections/HeroShowcaseDeck";
import { HomeProcessTimeline } from "@/components/sections/HomeProcessTimeline";
import { PillarIcon, ServiceIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      {/* ===================================================================
          1. CINEMATIC DARK HERO (Inspired by func.media + React Bits)
          =================================================================== */}
      <section className="relative overflow-hidden bg-[var(--surface-black)] text-white pt-28 sm:pt-32">
        {/* Mouse-following Interactive Grid + Real-Time Three.js 3D Depth Scene */}
        <InteractiveGridCanvas cellSize={56} beamCount={6} />
        <Hero3DScene />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/4 size-[520px] rounded-full bg-[var(--brand-primary)]/22 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 size-[420px] rounded-full bg-[var(--brand-deep)]/80 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-7">
              <Reveal immediate yOffset={10}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-deep)]/65 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-white">
                  <Sparkles className="size-3.5 text-[var(--brand-primary-bright)]" />
                  <DecryptedText text={SITE_INFO.tagline} />
                </div>
              </Reveal>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
                <BlurText
                  text="Creativity Backed by Logic."
                  highlightWords={["Logic"]}
                  highlightClassName="text-[var(--brand-primary-bright)] underline decoration-[var(--brand-primary-bright)]/70 decoration-4 underline-offset-8"
                />
              </h1>

              <Reveal immediate delay={0.14}>
                <p className="text-base sm:text-lg text-[var(--ink-on-dark-muted)] leading-relaxed max-w-xl">
                  Strategic marketing, impactful content, and modern digital
                  experiences engineered to help your business attract, engage,
                  and convert with clarity.
                </p>
              </Reveal>

              <Reveal immediate delay={0.22}>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton>
                    <Link
                      href="/contact"
                      data-cursor="Start"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-12 px-7 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold shadow-[0_12px_32px_-8px_var(--brand-primary)] transition-all"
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
                      "h-12 px-6 rounded-xl border-white/20 bg-white/5 text-white hover:bg-white hover:text-[var(--ink-primary)] font-medium transition-all"
                    )}
                  >
                    Explore Our Services
                  </Link>
                </div>
              </Reveal>

              {/* Micro Credibility Strip */}
              <Reveal immediate delay={0.28}>
                <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
                  <div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-white">
                      06
                    </div>
                    <div className="text-xs text-[var(--ink-on-dark-muted)]">
                      Core Capabilities
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-white">
                      100%
                    </div>
                    <div className="text-xs text-[var(--ink-on-dark-muted)]">
                      Accountable Scope
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-[var(--brand-primary-bright)]">
                      4-Step
                    </div>
                    <div className="text-xs text-[var(--ink-on-dark-muted)]">
                      Structured Delivery
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Showcase Deck */}
            <div className="lg:col-span-6">
              <Reveal immediate delay={0.14} yOffset={16}>
                <HeroShowcaseDeck />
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
      <section className="relative bg-[var(--surface-white)] py-20 sm:py-24">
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
                    <div className="space-y-5" style={{ transform: "translateZ(18px)" }}>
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

                    <div
                      style={{ transform: "translateZ(12px)" }}
                      className="mt-7 pt-4 border-t border-[var(--border)] flex items-center justify-between text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-primary)] transition-colors"
                    >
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
          2.5 INTERACTIVE 3D CAPABILITY LAB (WebGL Three.js Sculpture)
          =================================================================== */}
      <Interactive3DStage />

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
