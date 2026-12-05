import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative z-[38] bg-[var(--surface-black)] text-white border-t border-[var(--brand-primary)]/35 overflow-hidden">
      {/* Subtle Brand Deep Plum radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-0 size-96 rounded-full bg-[var(--brand-deep)]/65 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-16 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/dls-logo-light.png"
                alt="Digital Logical Solutions"
                width={215}
                height={35}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed max-w-sm">
              {SITE_INFO.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/40 bg-[var(--brand-deep)]/60 px-3 py-1 text-xs text-[var(--brand-sand)]">
              <span className="size-1.5 rounded-full bg-[var(--brand-primary-bright)]" />
              {SITE_INFO.tagline}
            </div>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--ink-on-dark-muted)]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="size-1 rounded-full bg-[var(--brand-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--ink-on-dark-muted)]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch Column (Wide enough so email never breaks mid-word) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors text-[13px] lg:text-sm whitespace-nowrap"
                >
                  <Mail className="size-4 shrink-0 text-[var(--brand-primary-bright)]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="size-4 shrink-0 text-[var(--brand-primary-bright)]" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-[var(--brand-primary-bright)]" />
                <span>{SITE_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar (Kept clear of bottom-right WhatsApp button) */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-[var(--ink-on-dark-muted)] sm:pr-52">
          <p>{SITE_INFO.copyright}</p>
          <span aria-hidden="true" className="hidden sm:inline text-white/25">
            |
          </span>
          <p className="text-white/60">Creativity Backed by Logic.</p>
        </div>
      </div>
    </footer>
  );
}
