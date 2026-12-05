"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Megaphone, Search, TrendingUp } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { cn } from "@/lib/utils";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";

interface CtaBannerProps {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const ORBITAL_NODES = [
  { label: "SEO Authority", icon: Search, pos: "top-2 left-0" },
  { label: "Paid Growth", icon: TrendingUp, pos: "top-2 right-0" },
  { label: "Modern Web", icon: Code2, pos: "bottom-2 left-0" },
  { label: "Social Reach", icon: Megaphone, pos: "bottom-2 right-0" },
];

export function CtaBanner({
  title,
  description,
  ctaLabel = "Start a Project",
  ctaHref = "/contact",
}: CtaBannerProps) {
  const { isDesktop, prefersReducedMotion } = useMotionEnvironment();

  return (
    <section className="bg-[var(--surface-white)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--surface-black)] via-[var(--brand-deep)] to-[#3d1727] p-8 sm:p-12 lg:p-14 text-white shadow-[0_28px_70px_-24px_rgba(44,19,30,0.65)] border border-white/12">
            {/* Mouse-following animated grid background */}
            <InteractiveGridCanvas cellSize={48} beamCount={4} />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 size-72 rounded-full bg-[var(--brand-primary-bright)]/30 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Copy + Magnetic CTA */}
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--brand-sand)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-primary-bright)]" />
                  <DecryptedText text="Digital Logical Solutions" />
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {title}
                </h2>
                <p className="text-base text-white/80 leading-relaxed max-w-xl">
                  {description}
                </p>

                <div className="pt-2">
                  <MagneticButton>
                    <Link
                      href={ctaHref}
                      data-cursor="Let's Go"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-12 px-7 rounded-xl bg-white text-[var(--ink-primary)] hover:bg-[var(--brand-tint)] font-semibold shadow-lg transition-all"
                      )}
                    >
                      {ctaLabel}
                      <ArrowRight className="size-4 text-[var(--brand-primary)]" />
                    </Link>
                  </MagneticButton>
                </div>
              </div>

              {/* Right Interactive Orbital Hub (Desktop only so mobile runs zero hidden loops) */}
              {isDesktop && (
                <div className="lg:col-span-5 hidden lg:flex items-center justify-center">
                  <div className="relative flex w-80 h-64 items-center justify-center">
                    {/* Concentric Orbital Rings */}
                    <motion.div
                      aria-hidden="true"
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                      className="absolute size-56 rounded-full border border-dashed border-white/20"
                    />
                    <motion.div
                      aria-hidden="true"
                      animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute size-40 rounded-full border border-[var(--brand-primary-bright)]/45"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute size-28 rounded-full bg-[var(--brand-primary)]/20 blur-xl"
                    />

                    {/* Center Monogram */}
                    <div className="relative z-10 flex size-20 flex-col items-center justify-center rounded-2xl border border-[var(--brand-primary-bright)]/60 bg-[var(--surface-black)]/90 shadow-[0_0_32px_var(--brand-primary-glow)]">
                      <span className="font-heading text-lg font-extrabold tracking-tight text-white">
                        DLS
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--brand-sand)]">
                        Growth
                      </span>
                    </div>

                    {/* Floating Capability Chips */}
                    {ORBITAL_NODES.map(({ label, icon: Icon, pos }, idx) => (
                      <motion.div
                        key={label}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                        }
                        transition={{
                          duration: 3.6 + idx * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className={cn(
                          "absolute z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#120e11]/90 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-white shadow-lg",
                          pos
                        )}
                      >
                        <Icon className="size-3.5 text-[var(--brand-primary-bright)]" />
                        <span>{label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
