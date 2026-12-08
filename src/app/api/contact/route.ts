import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_SELECT_OPTIONS, SITE_INFO } from "@/data/site";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  service?: unknown;
  details?: unknown;
  website?: unknown;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  service?: string;
  details?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function validatePayload(body: ContactPayload): {
  fieldErrors: FieldErrors;
  fullName: string;
  email: string;
  company: string;
  service: string;
  serviceLabel: string;
  details: string;
} {
  const fullName = asTrimmedString(body.fullName);
  const email = asTrimmedString(body.email);
  const company = asTrimmedString(body.company).slice(0, 150);
  const service = asTrimmedString(body.service);
  const details = asTrimmedString(body.details);

  const fieldErrors: FieldErrors = {};

  if (!fullName) {
    fieldErrors.fullName = "Please enter your full name.";
  } else if (fullName.length < 2) {
    fieldErrors.fullName = "Name must be at least 2 characters.";
  }

  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address (e.g. name@company.com).";
  }

  const matchedService = CONTACT_SELECT_OPTIONS.find((opt) => opt.value === service);
  if (!service || !matchedService) {
    fieldErrors.service = "Please select the service you are interested in.";
  }

  if (!details) {
    fieldErrors.details = "Please share a few details about your project.";
  } else if (details.length < 10) {
    fieldErrors.details = "Please include at least 10 characters describing your goals.";
  } else if (details.length > 5000) {
    fieldErrors.details = "Project details must be 5,000 characters or fewer.";
  }

  return {
    fieldErrors,
    fullName,
    email,
    company,
    service,
    serviceLabel: matchedService?.label ?? service,
    details,
  };
}

function buildEmailHtml({
  fullName,
  email,
  company,
  serviceLabel,
  details,
}: {
  fullName: string;
  email: string;
  company: string;
  serviceLabel: string;
  details: string;
}): string {
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safeCompany = company ? escapeHtml(company) : "Not provided";
  const safeService = escapeHtml(serviceLabel);
  const safeDetails = escapeHtml(details).replaceAll("\n", "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827; background: #ffffff;">
      <div style="border-bottom: 2px solid #8a3751; padding-bottom: 16px; margin-bottom: 24px;">
        <p style="margin: 0 0 4px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8a3751;">
          New Website Inquiry
        </p>
        <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #0a0a0b;">
          ${safeService}
        </h1>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #6b7280; width: 130px; vertical-align: top;">Full Name</td>
          <td style="padding: 8px 0; font-weight: 600; color: #111827;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Email</td>
          <td style="padding: 8px 0;">
            <a href="mailto:${safeEmail}" style="color: #8a3751; text-decoration: none; font-weight: 500;">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Company</td>
          <td style="padding: 8px 0; color: #111827;">${safeCompany}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Service</td>
          <td style="padding: 8px 0; color: #111827;">${safeService}</td>
        </tr>
      </table>

      <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280;">
          Project Details
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #111827;">
          ${safeDetails}
        </p>
      </div>
    </div>
  `.trim();
}

function buildEmailText({
  fullName,
  email,
  company,
  serviceLabel,
  details,
}: {
  fullName: string;
  email: string;
  company: string;
  serviceLabel: string;
  details: string;
}): string {
  return [
    "New Website Inquiry",
    "===================",
    `Full Name: ${fullName}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Service: ${serviceLabel}`,
    "",
    "Project Details:",
    details,
  ].join("\n");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(`contact:${ip}`, {
    maxRequests: RATE_LIMIT_MAX_REQUESTS,
    windowMs: RATE_LIMIT_WINDOW_MS,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many messages sent. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
          "X-RateLimit-Limit": String(rateLimit.limit),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(Math.ceil(rateLimit.resetAt / 1000)),
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const body = rawBody as ContactPayload;

  // Honeypot check: silently accept bot submissions without sending mail
  if (asTrimmedString(body.website).length > 0) {
    return NextResponse.json({ ok: true });
  }

  const {
    fieldErrors,
    fullName,
    email,
    company,
    serviceLabel,
    details,
  } = validatePayload(body);

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "Email service is not configured. Please try again later." },
      { status: 500 }
    );
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `${SITE_INFO.name} <onboarding@resend.dev>`;
  const toAddress =
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_INFO.email;

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: fromAddress,
    to: [toAddress],
    replyTo: email,
    subject: `New Project Inquiry: ${serviceLabel} — ${fullName}`,
    html: buildEmailHtml({ fullName, email, company, serviceLabel, details }),
    text: buildEmailText({ fullName, email, company, serviceLabel, details }),
  });

  if (error) {
    console.error("Resend email delivery failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again shortly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, id: data?.id ?? null });
}
