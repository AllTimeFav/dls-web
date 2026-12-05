"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROCESS_STEPS } from "@/data/site";
import { DecryptedText } from "@/components/motion/DecryptedText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HomeProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (beamRef.current) {
          gsap.fromTo(
            beamRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 78%",
                end: "bottom 55%",
                scrub: 0.6,
              },
            }
          );
        }

        const cards = gsap.utils.toArray<HTMLElement>("[data-process-card]");
        const nodes = gsap.utils.toArray<HTMLElement>("[data-process-node]");

        gsap.fromTo(
          cards,
          { y: 28, rotateX: 14, opacity: 0.3, transformOrigin: "top center" },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        nodes.forEach((node, idx) => {
          gsap.to(node, {
            backgroundColor: "var(--brand-primary)",
            boxShadow: "0 0 22px var(--brand-primary-glow)",
            scale: 1.06,
            duration: 0.35,
            scrollTrigger: {
              trigger: containerRef.current,
              start: `top ${75 - idx * 6}%`,
              toggleActions: "play none none reverse",
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative pt-4">
      {/* GSAP Scroll-Scrubbed Connecting Progress Beam (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-[44px] left-[12.5%] right-[12.5%] h-[2px] bg-[var(--line-subtle)]"
      >
        <div
          ref={beamRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[var(--brand-deep)] via-[var(--brand-primary)] to-[var(--brand-primary-bright)] shadow-[0_0_12px_var(--brand-primary-glow)] will-change-transform"
        />
      </div>

      <div
        style={{ perspective: 1200 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {PROCESS_STEPS.map((item) => (
          <div
            key={item.step}
            data-process-card
            className="group relative h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-white)] p-6 transition-all duration-300 hover:border-[var(--brand-primary)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(138,55,81,0.3)]"
          >
            {/* Step Node */}
            <div className="mb-5 flex items-center justify-between">
              <div
                data-process-node
                className="relative z-10 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--surface-black)] font-mono text-sm font-bold text-white ring-4 ring-[var(--surface-white)] transition-colors duration-300"
              >
                {item.step}
              </div>
              <span className="h-px flex-1 mx-3 bg-[var(--line-subtle)] lg:hidden" />
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--brand-primary)] font-semibold">
                <DecryptedText text={`Step ${item.step}`} />
              </span>
            </div>

            <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
