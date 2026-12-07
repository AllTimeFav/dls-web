import type { Metadata } from "next";
import { Suspense } from "react";
import { FadeUp } from "@/components/motion/FadeUp";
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
import { ContactHeroScope } from "@/components/sections/ContactHeroScope";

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
            1. FULL-SCREEN MAGNETIC CONTACT LAUNCHER
            ================================================================= */}
        <StackingSection
          id="contact-hero"
          label="Connect"
          zIndex={10}
          theme="dark"
          isFirst
          className="min-h-[90svh] lg:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-20"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <InteractiveGridCanvas cellSize={56} beamCount={6} showAurora={true} />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_56%_46%_at_50%_50%,rgba(10,10,11,0.86)_0%,rgba(10,10,11,0.38)_62%,transparent_100%)]"
            />
          </div>

          <ContactHeroScope />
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
