"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { CONTACT_SELECT_OPTIONS } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { DLS_EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  details?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") ?? "";

  const matchedOption = CONTACT_SELECT_OPTIONS.find(
    (opt) => opt.value === initialServiceParam
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceOverride, setServiceOverride] = useState<string | null>(null);
  const service = serviceOverride ?? matchedOption?.value ?? "";
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const nextValue = customEvent.detail;
      if (!nextValue) return;
      const isValid = CONTACT_SELECT_OPTIONS.some((opt) => opt.value === nextValue);
      if (!isValid) return;

      setServiceOverride(nextValue);
      setTouched((prev) => ({ ...prev, service: true }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmitted(false);
    };

    window.addEventListener("dls:select-service", handleServiceSelect);
    return () => {
      window.removeEventListener("dls:select-service", handleServiceSelect);
    };
  }, []);

  function validateField(name: keyof FormErrors, value: string): string | undefined {
    const trimmed = value.trim();
    if (name === "fullName") {
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
    }
    if (name === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Please enter a valid email address (e.g. name@company.com).";
      }
    }
    if (name === "service") {
      if (!trimmed) return "Please select the service you are interested in.";
    }
    if (name === "details") {
      if (!trimmed) return "Please share a few details about your project.";
      if (trimmed.length < 10) {
        return "Please include at least 10 characters describing your goals.";
      }
    }
    return undefined;
  }

  function handleBlur(field: keyof FormErrors, value: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  function handleFieldChange(
    field: keyof FormErrors,
    value: string,
    setter: (v: string) => void
  ) {
    setter(value);
    if (errors[field]) {
      const nextErr = validateField(field, value);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors: FormErrors = {
      fullName: validateField("fullName", fullName),
      email: validateField("email", email),
      service: validateField("service", service),
      details: validateField("details", details),
    };

    setTouched({ fullName: true, email: true, service: true, details: true });
    setErrors(nextErrors);

    if (nextErrors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.service) {
      return;
    }
    if (nextErrors.details) {
      detailsRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          service,
          details,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok) {
        if (data?.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        setSubmitError(
          data?.error ||
            "Unable to send your message right now. Please try again shortly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setFullName("");
    setEmail("");
    setCompany("");
    setDetails("");
    setWebsite("");
    setErrors({});
    setSubmitError(null);
    setTouched({});
    setSubmitted(false);
  }

  const selectedLabel =
    CONTACT_SELECT_OPTIONS.find((opt) => opt.value === service)?.label ?? "";

  if (submitted) {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: DLS_EASE }}
        className="rounded-3xl border border-[var(--brand-primary)]/35 bg-[var(--surface-white)] p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(138,55,81,0.28)] text-center space-y-5"
      >
        <div className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-[var(--brand-tint)] text-[var(--brand-primary)]">
          <CheckCircle2 className="size-7" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[var(--ink-primary)]">
            Inquiry Received
          </h3>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-md mx-auto leading-relaxed">
            Thank you, <span className="font-semibold text-[var(--ink-primary)]">{fullName}</span>.
            We&apos;ve received your inquiry regarding{" "}
            <span className="font-semibold text-[var(--brand-primary)]">
              {selectedLabel || "your project"}
            </span>{" "}
            and will get back to you at <span className="font-medium">{email}</span>{" "}
            shortly.
          </p>
        </div>
        <AnimatePresence>
        {submitError && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: DLS_EASE }}
            className="flex items-start gap-2.5 rounded-xl border border-[var(--destructive)]/30 bg-[var(--destructive)]/8 px-3.5 py-3 text-xs sm:text-sm text-[var(--destructive)]"
          >
            <AlertCircle className="size-4 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="h-10 px-5 rounded-xl border-[var(--border)] hover:border-[var(--brand-primary)]"
          >
            <RotateCcw className="size-4" />
            Send Another Message
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="rounded-3xl border border-[var(--border)] bg-[var(--surface-white)] p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(10,10,11,0.12)] space-y-5"
    >
      {/* Honeypot field for basic bot filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="full-name"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Full Name <span className="text-[var(--brand-primary)]">*</span>
          </label>
          <Input
            ref={fullNameRef}
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) =>
              handleFieldChange("fullName", e.target.value, setFullName)
            }
            onBlur={(e) => handleBlur("fullName", e.target.value)}
            aria-invalid={Boolean(touched.fullName && errors.fullName)}
            aria-describedby={errors.fullName ? "full-name-error" : undefined}
            placeholder="Enter your full name"
            className="h-11 rounded-xl px-3.5 text-base sm:text-sm transition-[border-color,box-shadow] duration-200 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/20"
          />
          <AnimatePresence>
            {touched.fullName && errors.fullName && (
              <motion.p
                id="full-name-error"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: DLS_EASE }}
                className="flex items-center gap-1.5 text-xs text-[var(--destructive)] pt-0.5"
              >
                <AlertCircle className="size-3.5 shrink-0" />
                {errors.fullName}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Email Address <span className="text-[var(--brand-primary)]">*</span>
          </label>
          <Input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => handleFieldChange("email", e.target.value, setEmail)}
            onBlur={(e) => handleBlur("email", e.target.value)}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@company.com"
            className="h-11 rounded-xl px-3.5 text-base sm:text-sm transition-[border-color,box-shadow] duration-200 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/20"
          />
          <AnimatePresence>
            {touched.email && errors.email && (
              <motion.p
                id="email-error"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: DLS_EASE }}
                className="flex items-center gap-1.5 text-xs text-[var(--destructive)] pt-0.5"
              >
                <AlertCircle className="size-3.5 shrink-0" />
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Company Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="company"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Company Name
          </label>
          <Input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter your company name"
            className="h-11 rounded-xl px-3.5 text-base sm:text-sm transition-[border-color,box-shadow] duration-200 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/20"
          />
        </div>

        {/* Service Interested In */}
        <div className="space-y-1.5">
          <label
            htmlFor="service-select"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Service Interested In{" "}
            <span className="text-[var(--brand-primary)]">*</span>
          </label>
          <Select
            value={service}
            onValueChange={(val: string | null) => {
              const next = val ?? "";
              setServiceOverride(next);
              setTouched((prev) => ({ ...prev, service: true }));
              setErrors((prev) => ({
                ...prev,
                service: validateField("service", next),
              }));
            }}
          >
            <SelectTrigger
              id="service-select"
              aria-invalid={Boolean(touched.service && errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              className="w-full !h-11 rounded-xl px-3.5 text-base sm:text-sm border-[var(--input)] transition-[border-color,box-shadow] duration-200 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/20"
            >
              <SelectValue placeholder="Select a service">
                {selectedLabel || "Select a service"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {CONTACT_SELECT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <AnimatePresence>
            {touched.service && errors.service && (
              <motion.p
                id="service-error"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: DLS_EASE }}
                className="flex items-center gap-1.5 text-xs text-[var(--destructive)] pt-0.5"
              >
                <AlertCircle className="size-3.5 shrink-0" />
                {errors.service}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Details */}
      <div className="space-y-1.5">
        <label
          htmlFor="project-details"
          className="block text-sm font-semibold text-[var(--ink-primary)]"
        >
          Project Details <span className="text-[var(--brand-primary)]">*</span>
        </label>
        <Textarea
          ref={detailsRef}
          id="project-details"
          name="details"
          rows={5}
          required
          value={details}
          onChange={(e) =>
            handleFieldChange("details", e.target.value, setDetails)
          }
          onBlur={(e) => handleBlur("details", e.target.value)}
          aria-invalid={Boolean(touched.details && errors.details)}
          aria-describedby={errors.details ? "details-error" : "details-hint"}
          placeholder="Tell us about your project, goals, or requirements..."
          className="min-h-[132px] rounded-xl p-3.5 text-base sm:text-sm transition-[border-color,box-shadow] duration-200 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/20"
        />
        <AnimatePresence mode="wait">
          {touched.details && errors.details ? (
            <motion.p
              key="details-err"
              id="details-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: DLS_EASE }}
              className="flex items-center gap-1.5 text-xs text-[var(--destructive)] pt-0.5"
            >
              <AlertCircle className="size-3.5 shrink-0" />
              {errors.details}
            </motion.p>
          ) : (
            <p id="details-hint" className="text-xs text-[var(--ink-muted)] pt-0.5">
              We only use the details you submit to respond directly to your enquiry.
            </p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {submitError && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: DLS_EASE }}
            className="flex items-start gap-2.5 rounded-xl border border-[var(--destructive)]/30 bg-[var(--destructive)]/8 px-3.5 py-3 text-xs sm:text-sm text-[var(--destructive)]"
          >
            <AlertCircle className="size-4 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-2">
        <MagneticButton className="w-full">
          <Button
            type="submit"
            disabled={submitting}
            size="lg"
            className={cn(
              "w-full h-12 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold shadow-[0_12px_30px_-8px_var(--brand-primary-glow)] transition-all"
            )}
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                Send Message
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </MagneticButton>
      </div>
    </form>
  );
}
