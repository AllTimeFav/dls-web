import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck, Sparkles, SlidersHorizontal } from "lucide-react";
import { FAQS, SERVICES_CONTROL_PILLARS } from "@/data/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BlurText,
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { ParticleWave3D } from "@/components/three/ParticleWave3D";
import { ServicesExplorer } from "@/components/sections/ServicesExplorer";
import { PillarIcon } from "@/components/shared/ServiceIcon";
import { CtaBanner } from "@/components/shared/CtaBanner";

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

export default function ServicesPage() {
  return (
    <>
      {/* ===================================================================
          1. SERVICES DARK EDITORIAL HERO (Replaces Pricing — Zero Prices)
          =================================================================== */}
      <section className="relative overflow-hidden bg-[var(--surface-black)] text-white pt-32 pb-20 sm:pt-36 sm:pb-24">
        <InteractiveGridCanvas cellSize={56} beamCount={5} />
        <ParticleWave3D />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/3 size-[460px] rounded-full bg-[var(--brand-primary)]/24 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Reveal immediate yOffset={10}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-deep)]/70 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-white">
                <Sparkles className="size-3.5 text-[var(--brand-primary-bright)]" />
                <DecryptedText text="Tailored Digital Capabilities" />
              </span>
            </Reveal>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] text-white">
              <BlurText
                text="The Right Digital Solutions for Your Business"
                className="justify-center"
                highlightWords={["Your", "Digital"]}
                highlightClassName="text-[var(--brand-primary-bright)]"
              />
            </h1>

            <Reveal immediate delay={0.14}>
              <p className="text-base sm:text-lg text-[var(--ink-on-dark-muted)] leading-relaxed max-w-2xl mx-auto">
                From targeted individual services to complete digital growth
                packages, explore flexible solutions crafted around what your
                brand needs next.
              </p>
            </Reveal>

            <Reveal immediate delay={0.22}>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. INTERACTIVE SERVICES & GROWTH PACKAGES EXPLORER
          =================================================================== */}
      <ServicesExplorer />

      {/* ===================================================================
          3. SOLUTIONS THAT PUT YOU IN CONTROL — Dark 2x2 Spotlight Grid
          =================================================================== */}
      <section className="relative bg-[var(--surface-black)] text-white py-20 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 size-96 rounded-full bg-[var(--brand-primary)]/20 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary-bright)]">
                Why Choose Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Solutions That Put You in Control
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)]">
                Flexible digital execution designed around clarity, focus, and
                zero unnecessary commitments.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_CONTROL_PILLARS.map((item) => (
              <StaggerItem key={item.title} className="h-full">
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
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===================================================================
          4. FREQUENTLY ASKED QUESTIONS — White Accessible Accordion
          =================================================================== */}
      <section className="bg-[var(--surface-white)] pt-20 pb-6 sm:pt-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center space-y-3 mb-12">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                Clarity First
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                Have questions before getting started? Find quick answers about
                our capabilities and process.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion className="space-y-3">
              {FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] px-6 py-1 data-open:border-[var(--brand-primary)] transition-colors"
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
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Ready to Take Your Business Forward?"
        description="Tell us about your business goals and let's define the right digital solution to help you grow."
        ctaLabel="Request a Proposal"
        ctaHref="/contact"
      />
    </>
  );
}
