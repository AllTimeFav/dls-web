"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { DLS_VIEWPORT } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-";

interface DecryptedTextProps {
  text: string;
  className?: string;
  scrambleOnHover?: boolean;
}

export function DecryptedText({
  text,
  className,
  scrambleOnHover = false,
}: DecryptedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, DLS_VIEWPORT);
  const { enablePointerFx } = useMotionEnvironment();
  const [display, setDisplay] = useState(text);
  const hasPlayedRef = useRef(false);

  function runScramble() {
    if (!enablePointerFx) return;
    let iteration = 0;
    const totalFrames = Math.max(8, Math.min(14, text.length));
    const step = text.length / totalFrames;

    const timer = window.setInterval(() => {
      iteration += 1;
      const revealedCount = Math.floor(iteration * step);
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "/" || char === "&") return char;
          if (idx < revealedCount) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setDisplay(next);

      if (iteration >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }

  useEffect(() => {
    if (!isInView || hasPlayedRef.current || !enablePointerFx) return;
    hasPlayedRef.current = true;
    const cleanup = runScramble();
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, enablePointerFx, text]);

  return (
    <span
      ref={ref}
      onMouseEnter={scrambleOnHover && enablePointerFx ? runScramble : undefined}
      className={cn("inline-block", className)}
    >
      {enablePointerFx ? display : text}
    </span>
  );
}
