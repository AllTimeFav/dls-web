import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck, Sparkles, SlidersHorizontal } from "lucide-react";
import { FAQS, SERVICES_CONTROL_PILLARS } from "@/data/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { FadeUp } from "@/components/motion/FadeUp";
import { TextReveal } from "@/components/motion/TextReveal";
import { StaggerGrid, StaggerGridItem } from "@/components/motion/StaggerGrid";
import {
  CurtainStack,
  StackingSection,
} from "@/components/motion/StackingSection";
import {
  SectionProgressRail,
  type RailSection,
} from "@/components/motion/SectionProgressRail";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { ServicesExplorer } from "@/components/sections/ServicesExplorer";
import { ServicesFlowingMenu } from "@/components/sections/ServicesFlowingMenu";
import { PillarIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { PageHeroHudRail } from "@/components/shared/PageHeroHudRail";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Digital Logical Solutions services and tailored growth packages built around your business goals.",
};

const TRUST_BADGES = [
  { label: "Flexible Scope", icon: SlidersHorizontal },
  { label: "Dedicated Support", icon: ShieldCheck },
  { label: "Accountable Delivery", icon: CheckCircle2 },
];

const SERVICES_SECTIONS: RailSection[] = [
  { id: "services-hero", label: "Overview" },
  { id: "solutions", label: "Solutions" },
  { id: "control", label: "Control" },
  { id: "faq", label: "FAQ" },
];

export default function ServicesPage() {
  return (
    <>
      <SectionProgressRail sections={SERVICES_SECTIONS} />

      <CurtainStack>
        {/* =================================================================
            1. SERVICES DARK EDITORIAL HERO
            ================================================================= */}
        <StackingSection
          id="services-hero"
          label="Overview"
          zIndex={10}
          theme="dark"
          isFirst
          className="min-h-[90svh] lg:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-20"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <InteractiveGridCanvas cellSize={56} beamCount={5} showAurora={false} />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between">
            <PageHeroHudRail
              label="DLS // CAPABILITIES & PACKAGES"
              metaLeft="06 CORE SERVICES"
              metaRight="SEO · ADS · WEB · SOCIAL"
            />

            <div className="my-auto py-8 sm:py-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center lg:pr-10 xl:pr-0">
              <div className="lg:col-span-5 space-y-6">
                <FadeUp immediate yOffset={10}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-deep)]/70 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-white">
                    <Sparkles className="size-3.5 text-[var(--brand-primary-bright)]" />
                    <DecryptedText text="Tailored Digital Capabilities" />
                  </span>
                </FadeUp>

                <TextReveal
                  as="h1"
                  immediate
                  text="The Right Digital Solutions for Your Business"
                  className="text-4xl sm:text-5xl xl:text-[52px] font-extrabold leading-[1.06] text-white"
                  highlightWords={["Your", "Digital"]}
                  highlightClassName="text-[var(--brand-primary-bright)]"
                />

                <FadeUp immediate delay={0.14}>
                  <p className="text-base sm:text-lg text-[var(--ink-on-dark-muted)] leading-relaxed max-w-2xl">
                    From targeted individual services to complete digital growth
                    packages, explore flexible solutions crafted around what your
                    brand needs next.
                  </p>
                </FadeUp>

                <FadeUp immediate delay={0.22}>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {TRUST_BADGES.map(({ label, icon: Icon }) => (
                      <span
                        key={label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90"
                      >
                        <Icon className="size-3.5 text-[var(--brand-primary-bright)]" />
                        {label}
                      </span>
                    ))}
                  </div>
                </FadeUp>
              </div>

              <div className="lg:col-span-7">
                <FadeUp immediate delay={0.18} yOffset={18}>
                  <ServicesFlowingMenu />
                </FadeUp>
              </div>
              </div>
            </div>

            <div className="hidden lg:block h-2" aria-hidden="true" />
          </div>
        </StackingSection>

        {/* =================================================================
            2. INTERACTIVE SERVICES & GROWTH PACKAGES EXPLORER (Curtain-Up)
            ================================================================= */}
        <StackingSection
          id="solutions"
          label="Solutions"
          zIndex={12}
          theme="light"
          fullHeight={false}
        >
          <ServicesExplorer />
        </StackingSection>

        {/* =================================================================
            3. SOLUTIONS THAT PUT YOU IN CONTROL — Dark 2x2 Curtain-Up Grid
            ================================================================= */}
        <StackingSection
          id="control"
          label="Control"
          zIndex={14}
          theme="dark"
          className="py-20 sm:py-24 flex items-center"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -bottom-24 right-1/4 size-96 rounded-full bg-[var(--brand-primary)]/20 blur-[120px]"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <FadeUp>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary-bright)]">
                  Why Choose Our Services
                </span>
              </FadeUp>
              <TextReveal
                as="h2"
                text="Solutions That Put You in Control"
                className="justify-center text-3xl sm:text-4xl font-bold text-white"
              />
              <FadeUp delay={0.12}>
                <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)]">
                  Flexible digital execution designed around clarity, focus, and
                  zero unnecessary commitments.
                </p>
              </FadeUp>
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICES_CONTROL_PILLARS.map((item) => (
                <StaggerGridItem key={item.title} className="h-full">
                  <SpotlightCard className="h-full p-7 sm:p-8">
                    <div className="flex items-start gap-5">
                      <div className="shrink-0 inline-flex size-12 items-center justify-center rounded-xl border border-[var(--brand-primary)]/45 bg-[var(--brand-primary)]/15 text-[var(--brand-primary-bright)]">
                        <PillarIcon name={item.icon} className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                          {item.description}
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
            4. FREQUENTLY ASKED QUESTIONS & CTA (Curtain-Up White)
            ================================================================= */}
        <StackingSection
          id="faq"
          label="FAQ"
          zIndex={16}
          theme="light"
          isLast
          fullHeight={false}
        >
          <div className="pt-20 pb-6 sm:pt-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-3 mb-12">
                <FadeUp>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                    Clarity First
                  </span>
                </FadeUp>
                <TextReveal
                  as="h2"
                  text="Frequently Asked Questions"
                  className="justify-center text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]"
                />
                <FadeUp delay={0.1}>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                    Have questions before getting started? Find quick answers about
                    our capabilities and process.
                  </p>
                </FadeUp>
              </div>

              <FadeUp delay={0.12}>
                <Accordion multiple={false} className="space-y-3">
                  {FAQS.map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] px-6 py-1 transition-[border-color,box-shadow] duration-200 data-open:border-[var(--brand-primary)] data-open:shadow-[0_14px_34px_-20px_rgba(138,55,81,0.35)]"
                    >
                      <AccordionTrigger className="py-5 text-base font-semibold text-[var(--ink-primary)] hover:no-underline hover:text-[var(--brand-primary)]">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </FadeUp>
            </div>
          </div>

          <CtaBanner
            title="Ready to Take Your Business Forward?"
            description="Tell us about your business goals and let's define the right digital solution to help you grow."
            ctaLabel="Request a Proposal"
            ctaHref="/contact"
          />
        </StackingSection>
      </CurtainStack>
    </>
  );
}
