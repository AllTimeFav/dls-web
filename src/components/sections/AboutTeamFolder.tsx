"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { TEAM_MEMBERS, type TeamMember } from "@/data/site";
import { cn } from "@/lib/utils";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { ProfileCard } from "@/components/motion/ProfileCard";
import { TextReveal } from "@/components/motion/TextReveal";
import { DLS_DURATION, DLS_EASE, DLS_SPRING } from "@/components/motion/tokens";
import { useMotionEnvironment } from "@/components/motion/useMotionEnvironment";

const OPEN_FAN_POSITIONS = [
  { x: -184, y: -160, rotate: -7 },
  { x: -64, y: -178, rotate: -2.5 },
  { x: 64, y: -178, rotate: 2.5 },
  { x: 184, y: -160, rotate: 7 },
] as const;

const PEEK_BEHIND_POSITIONS = [
  { x: -138, y: -142, rotate: -6 },
  { x: 0, y: -220, rotate: 0 },
  { x: 138, y: -142, rotate: 6 },
] as const;

function FolderPageContent({
  member,
  index,
  isPicked,
}: {
  member: TeamMember;
  index: number;
  isPicked: boolean;
}) {
  const indexLabel = String(index + 1).padStart(2, "0");

  if (member.image) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="180px"
          unoptimized={member.image.endsWith(".svg")}
          className="object-cover object-top"
        />
        <span className="absolute top-2 left-2 rounded-md bg-black/55 backdrop-blur-xs border border-white/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] text-[var(--brand-sand)]">
          {indexLabel}
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-2.5 text-left">
          <p className="text-[11px] font-bold text-white leading-tight truncate">
            {member.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between p-3 text-left">
      {/* Crisp Sheet Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--brand-sand)]">
          {indexLabel}
        </span>
        <span
          className={cn(
            "size-1.5 rounded-full transition-colors",
            isPicked ? "bg-[var(--brand-primary-bright)]" : "bg-white/25"
          )}
        />
      </div>

      {/* Sheet Body / Monogram + Skeleton Lines */}
      <div className="my-auto flex flex-col items-center gap-2 py-1">
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-xl border font-mono text-xs font-bold tracking-wider transition-colors",
            isPicked
              ? "border-[var(--brand-primary-bright)] bg-[var(--brand-primary)] text-white shadow-[0_8px_18px_-6px_var(--brand-primary)]"
              : "border-[var(--brand-primary)]/45 bg-[var(--brand-primary)]/15 text-[var(--brand-primary-bright)]"
          )}
        >
          {member.initials}
        </div>
        <div className="w-full space-y-1 px-1">
          <div className="h-1 w-4/5 mx-auto rounded-full bg-white/10" />
          <div className="h-1 w-3/5 mx-auto rounded-full bg-white/[0.06]" />
        </div>
      </div>

      {/* Sheet Footer */}
      <div className="space-y-0.5 border-t border-white/10 pt-1.5">
        <p className="text-[11px] font-bold text-white leading-tight truncate">
          {member.name}
        </p>
        {member.role && (
          <p className="font-mono text-[8.5px] text-[var(--ink-on-dark-muted)] leading-tight line-clamp-2">
            {member.role}
          </p>
        )}
      </div>
    </div>
  );
}

export function AboutTeamFolder() {
  const folderContainerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(folderContainerRef, { once: true, amount: 0.35 });

  const [userOpen, setUserOpen] = useState<boolean | null>(null);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [folderHovered, setFolderHovered] = useState(false);
  const [hoveredPage, setHoveredPage] = useState<number | null>(null);
  const [magneticOffsets, setMagneticOffsets] = useState<
    Record<number, { x: number; y: number }>
  >({});

  const { prefersReducedMotion, enablePointerFx } = useMotionEnvironment();
  const isOpen = userOpen ?? (prefersReducedMotion || inView);
  const activeMember = TEAM_MEMBERS[activeIndex] ?? TEAM_MEMBERS[0];

  const handleToggleFolder = () => {
    const nextOpen = !isOpen;
    setUserOpen(nextOpen);
    setPickedIndex(null);
    setHoveredPage(null);
    setMagneticOffsets({});
  };

  const handlePageClick = (idx: number) => {
    setActiveIndex(idx);
    if (!isOpen) {
      setUserOpen(true);
      setPickedIndex(null);
      return;
    }
    if (pickedIndex === idx) {
      setPickedIndex(null);
    } else {
      setPickedIndex(idx);
    }
    setMagneticOffsets((prev) => ({ ...prev, [idx]: { x: 0, y: 0 } }));
  };

  const handleQuickPillClick = (idx: number) => {
    setActiveIndex(idx);
    setUserOpen(true);
    setPickedIndex(idx);
  };

  const handlePageMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (!enablePointerFx || !isOpen || pickedIndex !== null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-10, Math.min(10, (e.clientX - cx) * 0.14));
    const dy = Math.max(-10, Math.min(10, (e.clientY - cy) * 0.14));
    setHoveredPage(idx);
    setMagneticOffsets((prev) => ({ ...prev, [idx]: { x: dx, y: dy } }));
  };

  const handlePageMouseLeave = (idx: number) => {
    setHoveredPage((prev) => (prev === idx ? null : prev));
    setMagneticOffsets((prev) => ({ ...prev, [idx]: { x: 0, y: 0 } }));
  };

  const folderHint = !isOpen
    ? "Click folder to open"
    : pickedIndex !== null
      ? "Click another peeking card or click front card to fan out"
      : "Click any card to focus · Click folder to close";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center lg:pr-10 xl:pr-0">
      {/* Left Column: Section Intro + React Bits ProfileCard */}
      <div className="lg:col-span-5 space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="space-y-3 w-full">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary-bright)]">
            <span className="h-px w-6 bg-[var(--brand-primary-bright)]" />
            <span>03 /</span>
            <DecryptedText text="The Core Team" />
          </span>

          <TextReveal
            as="h2"
            text="People Behind the Logic."
            className="justify-center lg:justify-start text-3xl sm:text-4xl font-bold text-white"
          />

          <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)] leading-relaxed">
            Pick any profile from the folder to meet the team behind Digital
            Logical Solutions.
          </p>
        </div>

        <div className="w-full flex justify-center lg:justify-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMember.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: DLS_DURATION.micro, ease: DLS_EASE }}
              className="w-full flex justify-center lg:justify-start"
            >
              <ProfileCard
                member={activeMember}
                index={activeIndex}
                total={TEAM_MEMBERS.length}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Column: 3-State Animated React Bits Folder */}
      <div ref={folderContainerRef} className="lg:col-span-7">
        {/* Desktop & Tablet 3-State Folder */}
        <div className="hidden sm:flex flex-col items-center justify-center pt-56 pb-4">
          <div
            onMouseEnter={() => {
              if (enablePointerFx && !isOpen) setFolderHovered(true);
            }}
            onMouseLeave={() => setFolderHovered(false)}
            className="relative w-[330px] md:w-[360px] h-[192px]"
            style={{ perspective: 1100 }}
          >
            {/* Folder Back Plate + Top-Right Tab (matching reference recording) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl border border-white/12 bg-gradient-to-b from-[#69243c] to-[#441526] shadow-[0_24px_70px_-20px_rgba(138,55,81,0.5)]"
            >
              <div className="absolute -top-6 right-5 h-7 px-4 rounded-t-xl border border-b-0 border-white/12 bg-[#69243c] flex items-center font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-sand)]">
                Core Team
              </div>
            </div>

            {/* 4 Interactive Profile Pages */}
            {TEAM_MEMBERS.map((member, idx) => {
              const isPicked = isOpen && pickedIndex === idx;
              const isPeekingBehind =
                isOpen && pickedIndex !== null && pickedIndex !== idx;

              let targetX = 0;
              let targetY = 0;
              let targetRotate = 0;
              let targetScale = 1;
              let targetOpacity = 1;
              let zIndex = 10 + idx;

              if (!isOpen) {
                targetX = (idx - 1.5) * 28;
                targetY = -18 - (idx % 2) * 8 - (folderHovered ? 6 : 0);
                targetRotate = (idx - 1.5) * 3;
                targetScale = 0.92;
                zIndex = 10 + idx;
              } else if (isPicked) {
                targetX = 0;
                targetY = -118;
                targetRotate = 0;
                targetScale = 1.28;
                zIndex = 45;
              } else if (isPeekingBehind && pickedIndex !== null) {
                const remainingIndices = TEAM_MEMBERS.map((_, i) => i).filter(
                  (i) => i !== pickedIndex
                );
                const slot = remainingIndices.indexOf(idx);
                const peek = PEEK_BEHIND_POSITIONS[slot] ?? PEEK_BEHIND_POSITIONS[1];
                targetX = peek.x;
                targetY = peek.y;
                targetRotate = peek.rotate;
                targetScale = 0.94;
                targetOpacity = 0.92;
                zIndex = 15 + slot;
              } else {
                const fan = OPEN_FAN_POSITIONS[idx];
                const hoverOffset = magneticOffsets[idx] ?? { x: 0, y: 0 };
                const isHovered = hoveredPage === idx;
                targetX = fan.x + hoverOffset.x;
                targetY = fan.y + hoverOffset.y - (isHovered ? 8 : 0);
                targetRotate = fan.rotate;
                targetScale = isHovered ? 1.05 : 1;
                zIndex = isHovered ? 25 : 15 + idx;
              }

              return (
                <motion.button
                  key={member.id}
                  type="button"
                  onClick={() => handlePageClick(idx)}
                  onMouseMove={(e) => handlePageMouseMove(e, idx)}
                  onMouseLeave={() => handlePageMouseLeave(idx)}
                  aria-label={`Inspect ${member.name}`}
                  aria-pressed={activeIndex === idx}
                  data-cursor={isPicked ? "Fan" : "Pick"}
                  initial={false}
                  animate={{
                    x: targetX,
                    y: targetY,
                    rotate: targetRotate,
                    scale: targetScale,
                    opacity: targetOpacity,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : {
                          type: "spring",
                          stiffness: 260,
                          damping: 22,
                          mass: 0.85,
                        }
                  }
                  style={{
                    zIndex,
                    transformOrigin: "bottom center",
                  }}
                  className={cn(
                    "absolute left-1/2 bottom-4 -translate-x-1/2 w-[134px] h-[170px] rounded-xl border bg-gradient-to-br from-[#191318] via-[#0e0c0e] to-[#231018] overflow-hidden cursor-pointer transition-colors",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary-bright)]",
                    isPicked
                      ? "border-[var(--brand-primary-bright)] shadow-[0_28px_70px_-14px_rgba(0,0,0,0.9)]"
                      : activeIndex === idx && isOpen
                        ? "border-[var(--brand-primary-bright)]/80 shadow-[0_18px_38px_-12px_rgba(0,0,0,0.8)]"
                        : "border-white/15 shadow-[0_18px_38px_-12px_rgba(0,0,0,0.8)] hover:border-[var(--brand-primary-bright)]/70"
                  )}
                >
                  <FolderPageContent
                    member={member}
                    index={idx}
                    isPicked={isPicked || (isOpen && activeIndex === idx)}
                  />
                </motion.button>
              );
            })}

            {/* Front Hinged Folder Flap (Drops forward on open) */}
            <motion.button
              type="button"
              onClick={handleToggleFolder}
              aria-expanded={isOpen}
              aria-label={
                isOpen ? "Close team folder" : "Open team folder"
              }
              data-cursor={isOpen ? "Close" : "Open"}
              initial={false}
              animate={
                isOpen
                  ? {
                      rotateX: prefersReducedMotion ? -20 : -54,
                      scaleY: 0.72,
                    }
                  : {
                      rotateX: folderHovered && enablePointerFx ? -14 : 0,
                      scaleY: folderHovered && enablePointerFx ? 0.94 : 1,
                    }
              }
              transition={prefersReducedMotion ? { duration: 0.15 } : DLS_SPRING}
              style={{ transformOrigin: "bottom center" }}
              className="relative z-30 h-full w-full rounded-2xl border border-white/20 border-t-white/30 bg-gradient-to-b from-[var(--brand-primary-bright)] via-[var(--brand-primary)] to-[#5c2034] p-6 text-left shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-sand)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
                  DLS // CORE TEAM
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/75">
                  04 Profiles
                </span>
              </div>

              <p className="font-mono text-[11px] text-white/80">
                {isOpen ? "Click pocket to close" : "Click pocket to open"}
              </p>
            </motion.button>
          </div>

          {/* Interactive Helper + Accessible Quick-Select Pills */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55 text-center">
              {folderHint}
            </p>

            <div
              className="flex flex-wrap justify-center gap-2"
              role="group"
              aria-label="Select team member"
            >
              {TEAM_MEMBERS.map((member, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={member.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleQuickPillClick(idx)}
                    data-cursor="Profile"
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      "focus-visible:outline-2 focus-visible:outline-[var(--brand-primary-bright)]",
                      isSelected
                        ? "border-[var(--brand-primary-bright)] bg-[var(--brand-primary)] text-white shadow-[0_8px_20px_-6px_var(--brand-primary)]"
                        : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white"
                    )}
                  >
                    {member.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile (< 640px) Folder Toggle + 2x2 Pass Grid */}
        <div className="sm:hidden space-y-3">
          <button
            type="button"
            onClick={handleToggleFolder}
            aria-expanded={isOpen}
            className="w-full flex items-center justify-between rounded-2xl border border-[var(--brand-primary-bright)]/40 bg-gradient-to-r from-[var(--brand-primary)] to-[#5c2034] px-4 py-3.5 text-left text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--brand-sand)]"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
              Core Team (04)
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
              {isOpen ? "Tap to close" : "Tap to open"}
            </span>
          </button>

          {isOpen && (
            <div className="grid grid-cols-2 gap-3">
              {TEAM_MEMBERS.map((member, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      "h-[158px] rounded-xl border bg-gradient-to-br from-[#191318] via-[#0e0c0e] to-[#231018] overflow-hidden cursor-pointer transition-colors",
                      isSelected
                        ? "border-[var(--brand-primary-bright)]"
                        : "border-white/15"
                    )}
                  >
                    <FolderPageContent
                      member={member}
                      index={idx}
                      isPicked={isSelected}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
