import type { Metadata } from "next";
import { Suspense } from "react";
import { Sparkles } from "lucide-react";
import { FadeUp } from "@/components/motion/FadeUp";
import { TextReveal } from "@/components/motion/TextReveal";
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
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactDirectCards } from "@/components/sections/ContactDirectCards";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Digital Logical Solutions for business enquiries, project discussions, and digital growth partnerships.",
};

const CONTACT_SECTIONS: RailSection[] = [
  { id: "contact-hero", label: "Connect" },
  { id: "inquiry", label: "Inquiry" },
];

export default function ContactPage() {
  return (
    <>
      <SectionProgressRail sections={CONTACT_SECTIONS} />

      <CurtainStack>
        {/* =================================================================
            1. FOCUSED DARK HEADER
            ================================================================= */}
        <StackingSection
          id="contact-hero"
          label="Connect"
          zIndex={10}
          theme="dark"
          isFirst
          fullHeight={false}
          className="min-h-[68svh] lg:min-h-[76svh] flex items-center pt-32 pb-20 sm:pt-40 sm:pb-24"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <InteractiveGridCanvas cellSize={56} beamCount={5} showAurora={false} />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <FadeUp immediate yOffset={10}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-deep)]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-white">
                  <Sparkles className="size-3.5 text-[var(--brand-primary-bright)]" />
                  <DecryptedText text="Get In Touch" />
                </span>
              </FadeUp>

              <TextReveal
                as="h1"
                immediate
                text="Let's Start a Conversation."
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] text-white"
                highlightWords={["Conversation"]}
                highlightClassName="text-[var(--brand-primary-bright)]"
              />

              <FadeUp immediate delay={0.14}>
                <p className="text-base sm:text-lg text-[var(--ink-on-dark-muted)] leading-relaxed max-w-2xl">
                  Reach out to us for business enquiries, project discussions, and
                  tailored digital proposals. Our team is ready to move your ideas
                  forward.
                </p>
              </FadeUp>
            </div>
          </div>
        </StackingSection>

        {/* =================================================================
            2. TWO-COLUMN WHITE WORKSPACE (Curtain-Up Over Hero)
            ================================================================= */}
        <StackingSection
          id="inquiry"
          label="Inquiry"
          zIndex={12}
          theme="light"
          isLast
          fullHeight={false}
          className="py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Direct Contact Info */}
              <div className="lg:col-span-5 space-y-6">
                <FadeUp immediate delay={0.08}>
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                      <DecryptedText text="Contact Information" />
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                      Get in Touch
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                      Prefer to reach out directly? Use the details below to
                      connect with our team.
                    </p>
                  </div>
                </FadeUp>

                <ContactDirectCards />
              </div>

              {/* Right Interactive Contact Form */}
              <div className="lg:col-span-7 space-y-6">
                <FadeUp immediate delay={0.08}>
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                      <DecryptedText text="Send Us a Message" />
                    </span>
                    <h2
                      id="contact-form-heading"
                      className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]"
                    >
                      Project Inquiry Form
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                      Share your details and project requirements, and we&apos;ll
                      get back to you promptly.
                    </p>
                  </div>
                </FadeUp>

                <FadeUp immediate delay={0.14}>
                  <Suspense
                    fallback={
                      <div className="h-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface-subtle)] animate-pulse" />
                    }
                  >
                    <ContactForm />
                  </Suspense>
                </FadeUp>
              </div>
            </div>
          </div>
        </StackingSection>
      </CurtainStack>
    </>
  );
}
