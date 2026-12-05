"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { DLS_DURATION, DLS_EASE, DLS_STAGGER, DLS_VIEWPORT } from "./tokens";
import { useMotionEnvironment } from "./useMotionEnvironment";

interface TextRevealProps {
  text?: string;
  lines?: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  mode?: "lines" | "words";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  highlightWords?: string[];
  highlightClassName?: string;
}

export function TextReveal({
  text,
  lines,
  as = "div",
  mode = "words",
  className,
  lineClassName,
  delay = 0,
  stagger = DLS_STAGGER,
  immediate = false,
  highlightWords = [],
  highlightClassName = "text-[var(--brand-primary-bright)]",
}: TextRevealProps) {
  const { isDesktop, prefersReducedMotion } = useMotionEnvironment();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {
    once: DLS_VIEWPORT.once,
    amount: DLS_VIEWPORT.amount,
    margin: DLS_VIEWPORT.margin,
  });
  const shouldReveal = prefersReducedMotion || immediate || isInView;
  const Tag = as;

  const activeDuration = isDesktop ? DLS_DURATION.hero : DLS_DURATION.heroMobile;
  const activeDelay = isDesktop ? delay : Math.min(delay, 0.06);
  const activeStagger = isDesktop ? stagger : 0;
  const initialY = isDesktop ? "105%" : "35%";

  const renderAnimatedMask = (content: React.ReactNode, index: number) => (
    <span
      key={index}
      className={cn(
        "inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]",
        lineClassName
      )}
    >
      <motion.span
        initial={prefersReducedMotion ? false : { y: initialY, opacity: 0 }}
        animate={shouldReveal ? { y: "0%", opacity: 1 } : { y: initialY, opacity: 0 }}
        transition={{
          duration: activeDuration,
          delay: activeDelay + index * activeStagger,
          ease: DLS_EASE,
        }}
        className="inline-block will-change-transform"
      >
        {content}
      </motion.span>
    </span>
  );

  if (lines && lines.length > 0) {
    if (prefersReducedMotion) {
      return (
        <Tag className={className}>
          {lines.map((line, idx) => (
            <span key={idx} className={cn("block", lineClassName)}>
              {line}
            </span>
          ))}
        </Tag>
      );
    }

    return (
      <Tag ref={containerRef as never} className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              initial={{ y: initialY, opacity: 0 }}
              animate={shouldReveal ? { y: "0%", opacity: 1 } : { y: initialY, opacity: 0 }}
              transition={{
                duration: activeDuration,
                delay: activeDelay + idx * activeStagger,
                ease: DLS_EASE,
              }}
              className={cn("block will-change-transform", lineClassName)}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    );
  }

  const contentText = text ?? "";

  if (mode === "lines") {
    if (prefersReducedMotion) {
      return <Tag className={className}>{contentText}</Tag>;
    }
    return (
      <Tag ref={containerRef as never} className={className}>
        {renderAnimatedMask(contentText, 0)}
      </Tag>
    );
  }

  const words = contentText.split(" ").filter(Boolean);

  if (prefersReducedMotion) {
    return (
      <Tag className={cn("inline-flex flex-wrap gap-x-[0.26em]", className)}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, "");
          const isHighlight = highlightWords.includes(clean);
          return (
            <span key={`${word}-${idx}`} className={cn(isHighlight && highlightClassName)}>
              {word}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag
      ref={containerRef as never}
      className={cn("inline-flex flex-wrap gap-x-[0.26em]", className)}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "");
        const isHighlight = highlightWords.includes(clean);
        return renderAnimatedMask(
          <span className={cn(isHighlight && highlightClassName)}>{word}</span>,
          idx
        );
      })}
    </Tag>
  );
}
