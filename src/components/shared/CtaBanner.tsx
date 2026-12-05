"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface CtaBannerProps {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function CtaBanner({
  title,
  description,
  ctaLabel = "Start a Project",
  ctaHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="bg-[var(--surface-white)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--surface-black)] via-[var(--brand-deep)] to-[var(--brand-primary)] p-8 sm:p-12 lg:p-14 text-white shadow-[0_28px_70px_-24px_rgba(44,19,30,0.65)] border border-white/10">
            {/* Subtle architectural grid overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 size-72 rounded-full bg-[var(--brand-primary-bright)]/35 blur-3xl"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--brand-sand)]">
                  <span className="size-1.5 rounded-full bg-white" />
                  Digital Logical Solutions
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {title}
                </h2>
                <p className="text-base text-white/80 leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="shrink-0">
                <MagneticButton>
                  <Link
                    href={ctaHref}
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
