"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ShinyText } from "@/components/motion/MotionPrimitives";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function GsapKineticStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLParagraphElement>(null);
  const lineTwoRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          lineOneRef.current,
          { xPercent: -6, opacity: 0.72 },
          {
            xPercent: 4,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "bottom 20%",
              scrub: 0.75,
            },
          }
        );

        gsap.fromTo(
          lineTwoRef.current,
          { xPercent: 6, scale: 0.96, opacity: 0.72 },
          {
            xPercent: -4,
            scale: 1.03,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "bottom 20%",
              scrub: 0.75,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--surface-black)] text-white py-20 sm:py-28"
    >
      <InteractiveGridCanvas cellSize={52} beamCount={4} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto size-[440px] rounded-full bg-[var(--brand-primary)]/22 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p
          ref={lineOneRef}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white will-change-transform"
        >
          We help businesses like{" "}
          <ShinyText className="italic">YOURS</ShinyText> to scale.
        </p>
        <p
          ref={lineTwoRef}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white will-change-transform"
        >
          Are you{" "}
          <span className="text-[var(--brand-primary-bright)] italic">
            NEXT
          </span>
          ?
        </p>
      </div>
    </section>
  );
}
