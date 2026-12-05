"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function WhatsAppButton() {
  return (
    <motion.a
      href={SITE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Chat"
      aria-label="Chat with Digital Logical Solutions on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.35 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full border border-[var(--brand-primary)]/50 bg-[var(--surface-black)] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(138,55,81,0.55)] hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-primary-bright)] opacity-75 group-hover:bg-white" />
        <span className="relative inline-flex size-2.5 rounded-full bg-[var(--brand-primary-bright)] group-hover:bg-white" />
      </span>
      <MessageCircle className="size-4" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </motion.a>
  );
}
