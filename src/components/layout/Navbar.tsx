"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Menu } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { DLS_SPRING } from "@/components/motion/tokens";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b lg:backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200",
        scrolled
          ? "bg-[var(--surface-white)]/98 lg:bg-[var(--surface-white)]/95 border-[var(--border)] shadow-[0_6px_28px_-12px_rgba(10,10,11,0.14)]"
          : "bg-[var(--surface-black)]/96 lg:bg-[var(--surface-black)]/85 border-white/10"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-4">
          {/* Synchronized Logo Swap (Preload both so switching is instant with zero desync) */}
          <Link
            href="/"
            className="relative flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-primary)] rounded-sm"
            aria-label={SITE_INFO.name}
          >
            <Image
              src="/images/dls-logo-light.png"
              alt="Digital Logical Solutions"
              width={215}
              height={35}
              priority
              className={cn(
                "h-7 sm:h-8 w-auto object-contain transition-opacity duration-150",
                scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
              )}
            />
            <Image
              src="/images/dls-logo.png"
              alt=""
              aria-hidden="true"
              width={215}
              height={35}
              priority
              className={cn(
                "absolute inset-0 h-7 sm:h-8 w-auto object-contain transition-opacity duration-150",
                scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg",
                    scrolled
                      ? isActive
                        ? "text-[var(--brand-primary)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      : isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={DLS_SPRING}
                      className="absolute inset-x-4 bottom-0.5 h-[2px] rounded-full bg-[var(--brand-primary)] shadow-[0_0_8px_var(--brand-primary-glow)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton className="hidden md:inline-block rounded-lg">
              <Link
                href="/contact"
                data-cursor="Start"
                className={cn(
                  buttonVariants({ size: "default" }),
                  "h-10 px-5 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold shadow-[0_6px_20px_-6px_var(--brand-primary-glow)] transition-colors duration-200"
                )}
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
            </MagneticButton>

            {/* Mobile Sheet Navigation */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className={cn(
                  "md:hidden inline-flex items-center justify-center size-10 rounded-lg border transition-colors duration-200",
                  scrolled
                    ? "border-[var(--border)] bg-white text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                    : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                )}
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-[var(--surface-black)] border-l border-[var(--line-dark)] text-white w-[84vw] max-w-sm p-6"
              >
                <SheetHeader className="p-0 pb-6 border-b border-white/10">
                  <SheetTitle className="text-left">
                    <Image
                      src="/images/dls-logo-light.png"
                      alt="Digital Logical Solutions"
                      width={185}
                      height={30}
                      className="h-7 w-auto object-contain"
                    />
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-2 py-6">
                  {NAV_LINKS.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors",
                          isActive
                            ? "bg-[var(--brand-primary)] text-white"
                            : "text-white/80 hover:bg-white/8 hover:text-white"
                        )}
                      >
                        {link.label}
                        <ArrowRight className="size-4 opacity-70" />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
                  <div className="text-xs text-[var(--ink-on-dark-muted)] space-y-1">
                    <p className="font-medium text-white">{SITE_INFO.email}</p>
                    <p>
                      {SITE_INFO.phone} · {SITE_INFO.location}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full h-11 bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold"
                    )}
                  >
                    Start a Project
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
