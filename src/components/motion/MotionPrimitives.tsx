"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   1. ScrollProgressBar — Thin top reading progress bar in Brand Burgundy
   ========================================================================== */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[var(--brand-deep)] via-[var(--brand-primary)] to-[var(--brand-primary-bright)] shadow-[0_0_12px_var(--brand-primary-glow)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/* ==========================================================================
   2. BlurText — React Bits inspired staggered word blur-to-sharp reveal
   ========================================================================== */
interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

export function BlurText({
  text,
  className,
  delay = 0,
  stagger = 0.032,
  highlightWords = [],
  highlightClassName = "text-[var(--brand-primary-bright)]",
}: BlurTextProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.26em]", className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "");
        const isHighlight = highlightWords.includes(clean);
        return (
          <span
            key={`${word}-${idx}`}
            style={{ animationDelay: `${Math.round((delay + idx * stagger) * 1000)}ms` }}
            className={cn(
              "dls-blur-word inline-block will-change-transform",
              isHighlight && highlightClassName
            )}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

/* ==========================================================================
   3. ShinyText — Metallic sweeping burgundy/sand text highlight
   ========================================================================== */
export function ShinyText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn("dls-shiny-text inline-block", className)}>{children}</span>;
}

/* ==========================================================================
   4. Reveal — Viewport-triggered smooth reveal
   ========================================================================== */
interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  yOffset = 18,
  immediate = false,
  ...props
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: Math.min(yOffset, 12) }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   5. StaggerContainer & StaggerItem — Choreographed grid/list entrances
   ========================================================================== */
export function StaggerContainer({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   6. SpotlightCard — React Bits style mouse-tracking burgundy spotlight
   ========================================================================== */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(138, 55, 81, 0.24)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--line-dark)] bg-[var(--surface-charcoal)] transition-colors duration-300 hover:border-[var(--brand-primary)]/70",
        className
      )}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* ==========================================================================
   7. TiltedCard — React Bits style 3D spring-tilt + specular glare layer
   ========================================================================== */
export function TiltedCard({
  children,
  className,
  maxTilt = 6,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(0, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 260, damping: 24 });
  const scale = useSpring(1, { stiffness: 280, damping: 24 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(168, 69, 101, 0.14), transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    rotateX.set(-(ry - 0.5) * maxTilt * 2);
    rotateY.set((rx - 0.5) * maxTilt * 2);
    scale.set(1.015);
    glareX.set(rx * 100);
    glareY.set(ry * 100);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    glareX.set(50);
    glareY.set(50);
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, scale, transformStyle: "preserve-3d" }
        }
        className={cn("group/tilt relative h-full will-change-transform", className)}
      >
        {children}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          />
        )}
      </motion.div>
    </div>
  );
}

/* ==========================================================================
   8. MagneticButton — Subtle cursor-following magnetic wrapper
   ========================================================================== */
export function MagneticButton({
  children,
  className,
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 20 });
  const y = useSpring(0, { stiffness: 260, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x, y }}
      className={cn(
        "group/mag relative inline-block overflow-hidden rounded-xl",
        className
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out group-hover/mag:translate-x-full"
      />
    </motion.div>
  );
}

/* ==========================================================================
   9. InfiniteMarquee — Continuous ticker with accessible Pause/Play control
   ========================================================================== */
export function InfiniteMarquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      data-paused={paused ? "true" : "false"}
      className="dls-marquee-wrapper relative border-t border-white/10 bg-[#0d0a0c] py-3.5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="dls-marquee-track flex w-max items-center gap-8">
            {[...items, ...items].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-on-dark-muted)] whitespace-nowrap"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[var(--brand-primary-bright)]"
                />
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play capability ticker" : "Pause capability ticker"}
          className="shrink-0 inline-flex items-center justify-center size-7 rounded-full border border-white/15 bg-white/5 text-white/75 hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)]"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      </div>
    </div>
  );
}
