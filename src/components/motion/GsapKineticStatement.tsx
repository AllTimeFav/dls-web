"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ShinyText } from "@/components/motion/MotionPrimitives";
import { InteractiveGridCanvas } from "@/components/motion/InteractiveGridCanvas";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";
import { cn } from "@/lib/utils";

const LINE_ONE_WORDS = ["We", "help", "businesses", "like", "YOURS", "to", "scale."];
const LINE_TWO_WORDS = ["Are", "you", "NEXT?"];

function ScrubWord({
  word,
  index,
  total,
  progress,
  isYours,
  isNext,
  enabled,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isYours?: boolean;
  isNext?: boolean;
  enabled: boolean;
}) {
  const start = (index / total) * 0.65;
  const end = Math.min(0.92, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  const content = isYours ? (
    <ShinyText className="italic">{word}</ShinyText>
  ) : isNext ? (
    <span className="text-[var(--brand-primary-bright)] italic">{word}</span>
  ) : (
    word
  );

  if (!enabled) {
    return <span className="inline-block">{content}</span>;
  }

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block will-change-transform"
    >
      {content}
    </motion.span>
  );
}

export function GsapKineticStatement() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { enableCurtains } = useMotionEnvironment();
  const scrollProgress = useMotionValue(0);

  useEffect(() => {
    if (!enableCurtains) {
      scrollProgress.set(1);
      return;
    }

    const update = () => {
      const el = runwayRef.current;
      if (!el) return;
      const vh = window.innerHeight || 1;
      const rect = el.getBoundingClientRect();
      // Begin revealing gently as the statement approaches center, finish before runway ends
      const startTop = vh * 0.35;
      const endTop = -(rect.height - vh);
      const span = Math.max(1, startTop - endTop);
      const raw = (startTop - rect.top) / span;
      scrollProgress.set(Math.max(0, Math.min(1, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enableCurtains, scrollProgress]);

  const underlineScale = useTransform(scrollProgress, [0.55, 0.92], [0, 1]);
  const staticScale = useMotionValue(1);
  const totalWords = LINE_ONE_WORDS.length + LINE_TWO_WORDS.length;

  return (
    <div
      ref={runwayRef}
      className={cn(
        "relative bg-[var(--surface-black)] text-white rounded-t-[inherit]",
        enableCurtains ? "min-h-[200vh]" : "py-20 sm:py-24"
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-t-[inherit]",
          enableCurtains && "sticky top-0 h-screen"
        )}
      >
        <InteractiveGridCanvas cellSize={52} beamCount={4} />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto size-[440px] rounded-full bg-[var(--brand-primary)]/22 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--brand-sand)]">
            <span>01 / Scale</span>
            <span className="h-px w-8 bg-white/25" />
            <span>02 / Next</span>
          </div>

          <p className="flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-2 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            {LINE_ONE_WORDS.map((word, idx) => (
              <ScrubWord
                key={`l1-${word}-${idx}`}
                word={word}
                index={idx}
                total={totalWords}
                progress={scrollProgress}
                isYours={word === "YOURS"}
                enabled={enableCurtains}
              />
            ))}
          </p>

          <p className="flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-2 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            {LINE_TWO_WORDS.map((word, idx) => (
              <ScrubWord
                key={`l2-${word}-${idx}`}
                word={word}
                index={LINE_ONE_WORDS.length + idx}
                total={totalWords}
                progress={scrollProgress}
                isNext={word === "NEXT?"}
                enabled={enableCurtains}
              />
            ))}
          </p>

          <div className="mx-auto max-w-xs pt-2">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
              <motion.div
                style={{
                  scaleX: enableCurtains ? underlineScale : staticScale,
                }}
                className="h-full w-full origin-center bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-primary-bright)] to-[var(--brand-sand)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
