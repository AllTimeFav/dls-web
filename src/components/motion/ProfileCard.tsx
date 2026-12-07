"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/data/site";
import { cn } from "@/lib/utils";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";

interface ProfileCardProps {
  member: TeamMember;
  index: number;
  total: number;
  className?: string;
}

export function ProfileCard({
  member,
  index,
  total,
  className,
}: ProfileCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const { enablePointerFx } = useMotionEnvironment();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const smoothX = useSpring(px, { stiffness: 200, damping: 24, mass: 0.65 });
  const smoothY = useSpring(py, { stiffness: 200, damping: 24, mass: 0.65 });

  const rotateX = useTransform(smoothY, [0, 1], [11, -11]);
  const rotateY = useTransform(smoothX, [0, 1], [-11, 11]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enablePointerFx || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    px.set(nx);
    py.set(ny);
    wrapperRef.current.style.setProperty("--pc-x", `${(nx * 100).toFixed(1)}%`);
    wrapperRef.current.style.setProperty("--pc-y", `${(ny * 100).toFixed(1)}%`);
    if (!hovered) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  };

  const indexLabel = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1050 }}
      className={cn("relative w-full max-w-[356px]", className)}
    >
      {/* Behind-the-Card Ambient Burgundy Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl blur-2xl transition-opacity duration-300"
        style={{
          opacity: hovered && enablePointerFx ? 0.85 : 0.4,
          background:
            "radial-gradient(circle at var(--pc-x, 50%) var(--pc-y, 40%), rgba(168, 69, 101, 0.45), rgba(138, 55, 81, 0.16) 55%, transparent 78%)",
        }}
      />

      <motion.div
        style={
          enablePointerFx
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative rounded-[22px] border border-white/15 bg-gradient-to-br from-[#1b1218] via-[#0e0b0e] to-[#26101a] p-5 shadow-[0_28px_80px_-24px_rgba(138,55,81,0.6)] overflow-hidden will-change-transform"
      >
        {/* Subtle Holographic Burgundy/Sand Foil Layer */}
        {enablePointerFx && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-color-dodge transition-opacity duration-300"
            style={{
              opacity: hovered ? 0.24 : 0.08,
              backgroundImage:
                "repeating-linear-gradient(125deg, rgba(168, 69, 101, 0.28) 0px, rgba(211, 176, 165, 0.2) 12px, rgba(138, 55, 81, 0.25) 24px, transparent 36px), radial-gradient(280px circle at var(--pc-x, 50%) var(--pc-y, 50%), rgba(211, 176, 165, 0.45), rgba(168, 69, 101, 0.3) 45%, transparent 75%)",
            }}
          />
        )}

        {/* Cursor Specular Glare */}
        {enablePointerFx && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background:
                "radial-gradient(260px circle at var(--pc-x, 50%) var(--pc-y, 50%), rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.04) 45%, transparent 72%)",
            }}
          />
        )}

        {/* Card Content */}
        <div
          className="relative z-10 flex flex-col gap-5"
          style={enablePointerFx ? { transform: "translateZ(20px)" } : undefined}
        >
          {/* Top Index + Specialty Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--brand-sand)]">
              {indexLabel}
            </span>
            <span className="rounded-full border border-[var(--brand-primary)]/45 bg-[var(--brand-primary)]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/90">
              {member.specialty ?? "Core Team"}
            </span>
          </div>

          {/* Center Visual Showcase (Bitmoji / Portrait if present, otherwise Monogram Crest) */}
          <div className="flex flex-col items-center text-center space-y-3 py-1">
            {member.image ? (
              <div className="relative size-36 rounded-2xl overflow-hidden border border-white/20 ring-1 ring-[var(--brand-primary-bright)]/40 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.75)]">
                <Image
                  src={member.image}
                  alt={`${member.name} — Digital Logical Solutions`}
                  fill
                  sizes="144px"
                  unoptimized={member.image.endsWith(".svg")}
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="relative flex size-20 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-white/10"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-full border border-[var(--brand-primary-bright)]/40"
                />
                <div className="relative flex size-14 items-center justify-center rounded-2xl border border-[var(--brand-primary-bright)]/70 bg-gradient-to-br from-[var(--brand-primary-bright)] to-[#541d30] font-mono text-lg font-bold tracking-wider text-white shadow-[0_12px_28px_-8px_var(--brand-primary)]">
                  {member.initials}
                </div>
              </div>
            )}

            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-white leading-snug">
                {member.name}
              </h3>
              {member.role ? (
                <p className="font-mono text-xs text-[var(--brand-primary-bright)]">
                  {member.role}
                </p>
              ) : (
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand-sand)]">
                  Digital Logical Solutions · Lahore
                </p>
              )}
            </div>

            {member.bio && (
              <p className="text-xs sm:text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                {member.bio}
              </p>
            )}
          </div>

          {/* Bottom Frosted-Glass ProfileCard Dock */}
          <div className="rounded-2xl border border-white/15 bg-black/45 backdrop-blur-md p-3 flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-center gap-2.5">
              {member.image ? (
                <div className="relative shrink-0 size-9 rounded-full overflow-hidden border border-white/20 bg-[var(--brand-primary)]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="36px"
                    unoptimized={member.image.endsWith(".svg")}
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="shrink-0 flex size-9 items-center justify-center rounded-full bg-[var(--brand-primary)] font-mono text-xs font-bold text-white">
                  {member.initials}
                </div>
              )}
              <div className="min-w-0 text-left">
                <p className="truncate font-mono text-xs font-medium text-white">
                  {member.handle}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <span>Available</span>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              data-cursor="Connect"
              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary-bright)] px-3 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              <span>Connect</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
