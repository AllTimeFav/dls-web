export type ServiceIconKey =
  | "megaphone"
  | "target"
  | "calendar"
  | "search"
  | "code"
  | "mapPin";

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  icon: ServiceIconKey;
  tag: string;
}

export interface GrowthPackage {
  slug: string;
  name: string;
  tagline: string;
  featured?: boolean;
  badge?: string;
  included: string[];
  idealFor: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PillarItem {
  title: string;
  description: string;
  icon: "shield" | "clock" | "layers" | "trending" | "gem" | "message" | "checkCircle" | "sliders" | "fileCheck" | "calendarCheck" | "award";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  handle: string;
  role: string;
  specialty: string;
  bio: string;
  image?: string;
}

export const SITE_INFO = {
  name: "Digital Logical Solutions",
  shortName: "DLS",
  tagline: "Digital Marketing & Creative Solutions",
  description:
    "A boutique digital marketing and creative agency helping businesses grow through strategy, content, and modern digital experiences.",
  email: "info@digitallogicalsolutions.com",
  phone: "+92 335 1735577",
  whatsappUrl: "https://wa.me/923351735577",
  location: "Lahore, Pakistan",
  copyright: "© 2026 Digital Logical Solutions. All rights reserved.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const MARQUEE_ITEMS = [
  "Social Media Marketing",
  "Google Ads Management",
  "Search Engine Optimization",
  "Website Development",
  "Social Media Management",
  "Google Business Profile",
  "Brand & Content Strategy",
  "Conversion Architecture",
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    tag: "Paid & Organic Reach",
    shortDescription:
      "Strategic campaigns that build awareness and drive measurable engagement.",
    fullDescription:
      "Promote your brand across social platforms through targeted campaigns, audience reach strategies, and creative assets that turn engagement into business growth.",
    deliverables: [
      "Audience targeting & campaign architecture",
      "High-converting ad creatives & copywriting",
      "Multi-platform funnel optimization",
      "Weekly performance tracking & reporting",
    ],
    icon: "megaphone",
  },
  {
    slug: "google-ads-management",
    title: "Google Ads Management",
    tag: "Search & Performance",
    shortDescription:
      "Targeted advertising that brings qualified customers directly to your business.",
    fullDescription:
      "Reach potential customers at the exact moment they search through structured Google Search, Display, and retargeting campaigns built for continuous ROI.",
    deliverables: [
      "Keyword research & negative keyword mapping",
      "Search & Display campaign setup",
      "Conversion tracking & landing alignment",
      "Ongoing bid & quality-score optimization",
    ],
    icon: "target",
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    tag: "Brand Consistency",
    shortDescription:
      "Consistent content, community engagement, and steady brand growth.",
    fullDescription:
      "Build a recognizable, active brand presence through strategic content calendars, cohesive visual design, scheduled publishing, and responsive audience engagement.",
    deliverables: [
      "Monthly editorial & content calendar",
      "Custom branded graphics & carousel posts",
      "Scheduled publishing across core channels",
      "Community engagement & insight summaries",
    ],
    icon: "calendar",
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    tag: "Organic Authority",
    shortDescription:
      "Improve your search visibility and attract long-term, high-intent organic traffic.",
    fullDescription:
      "Strengthen your website's technical health, on-page structure, and search authority to capture relevant organic traffic through strategic optimization.",
    deliverables: [
      "Technical SEO & site-speed diagnostics",
      "On-page metadata & semantic structure",
      "Search-intent keyword & content roadmap",
      "Indexing, schema & ranking progress reviews",
    ],
    icon: "search",
  },
  {
    slug: "website-development",
    title: "Website Development",
    tag: "Modern Web Systems",
    shortDescription:
      "Modern, responsive websites engineered to support your business goals.",
    fullDescription:
      "Build a fast, mobile-first, conversion-focused website that elevates your brand credibility, communicates clearly, and scales effortlessly with your business.",
    deliverables: [
      "Custom responsive UI/UX architecture",
      "Modern high-performance frontend engineering",
      "SEO-ready structure & clean accessibility",
      "Contact workflows & analytics integration",
    ],
    icon: "code",
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile",
    tag: "Local Visibility",
    shortDescription:
      "Optimize your local presence and make it effortless for customers to find you.",
    fullDescription:
      "Dominate local discovery and help nearby customers find, trust, and contact your business directly through Google Search and Google Maps.",
    deliverables: [
      "Complete profile setup & verification support",
      "Category, service & geo-relevance tuning",
      "Visual showcase & local update posts",
      "Review response & local trust framework",
    ],
    icon: "mapPin",
  },
];

export const GROWTH_PACKAGES: GrowthPackage[] = [
  {
    slug: "digital-presence-starter",
    name: "Digital Presence Starter",
    tagline:
      "Build a professional online foundation and help customers discover your business with confidence.",
    idealFor: "New businesses & local brands launching online",
    included: [
      "Social Media Setup",
      "Basic SEO Foundation",
      "Google Business Profile Setup",
    ],
  },
  {
    slug: "business-growth",
    name: "Business Growth",
    tagline:
      "Strengthen your online presence and drive consistent visibility, leads, and audience momentum.",
    featured: true,
    badge: "Most Popular",
    idealFor: "Growing brands ready for sustained lead acquisition",
    included: [
      "Social Media Marketing",
      "SEO Services",
      "Content Creation",
      "Google Ads Campaign Management",
    ],
  },
  {
    slug: "complete-startup-pack",
    name: "Complete Startup Pack",
    tagline:
      "Launch or reinvent your entire digital ecosystem with essential web, brand, and growth services in one package.",
    idealFor: "Ambitious startups & full-scale brand launches",
    included: [
      "Website Development",
      "Social Media Marketing",
      "Branding & Graphic Design",
      "Advanced SEO",
      "Google Business Profile Setup",
    ],
  },
];

export const WHY_CHOOSE_US: PillarItem[] = [
  {
    title: "Transparent Scope",
    description:
      "Clear expectations and defined project terms upfront, with zero hidden surprises.",
    icon: "shield",
  },
  {
    title: "Accountable Delivery",
    description:
      "Clear updates, structured milestones, and tangible deliverables you can review at every step.",
    icon: "clock",
  },
  {
    title: "Flexible Engagement",
    description:
      "Work with us on terms shaped around your stage of growth, without unnecessary lock-ins.",
    icon: "layers",
  },
  {
    title: "Results-Focused Support",
    description:
      "Every creative and technical activity is aligned directly with your measurable business goals.",
    icon: "trending",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Tell us about your business, audience, goals, and what you want to achieve.",
  },
  {
    step: "02",
    title: "Choose a Service",
    description:
      "Select an individual service or a tailored growth scope aligned with your roadmap.",
  },
  {
    step: "03",
    title: "Submit Your Request",
    description:
      "Share your requirements through our streamlined project inquiry form.",
  },
  {
    step: "04",
    title: "Track & Approve",
    description:
      "Follow structured progress, review completed deliverables, and approve with clarity.",
  },
];

export const ABOUT_CONTENT = {
  heroTitle: "About Digital Logical Solutions",
  heroSubtitle:
    "Helping businesses grow through strategic marketing, thoughtful creative, and modern digital experiences.",
  heroBody:
    "Digital Logical Solutions (DLS) brings digital marketing, creative content, and website development together into one accountable team built around your business goals.",
  whyStartedTitle: "Why We Started",
  whyStartedParagraphs: [
    "We started Digital Logical Solutions with a simple goal: to make high-caliber digital services clear, accessible, and genuinely dependable for growing businesses.",
    "Too often, businesses face unclear scopes, slow turnaround, and limited accountability. Our mission is to deliver a transparent, flexible, and practical partnership focused on real digital momentum.",
  ],
  smarterWayTitle: "A Smarter Way to Work Together",
  smarterWayPillars: [
    {
      title: "Clear Commitments",
      description:
        "Defined scope and expectations from day one, with zero unexpected surprises.",
      icon: "gem" as const,
    },
    {
      title: "Timely Delivery",
      description:
        "A disciplined delivery rhythm built around agreed milestones and launch targets.",
      icon: "clock" as const,
    },
    {
      title: "Friendly Client Support",
      description:
        "Direct communication, practical guidance, and proactive progress updates.",
      icon: "message" as const,
    },
    {
      title: "Verified Work",
      description:
        "Accountable execution anchored around completed, reviewed deliverables.",
      icon: "checkCircle" as const,
    },
  ],
  missionTitle: "Our Mission",
  missionBody:
    "To help businesses grow online through accessible digital services, transparent execution, and measurable results.",
  visionTitle: "Our Vision",
  visionBody:
    "To become the most trusted digital partner for ambitious businesses through clarity, accountability, and practical innovation.",
  promiseTitle: "Transparent Work, Clear Communication",
  promiseBody:
    "We believe every business deserves complete clarity about its scope, deliverables, and timeline. At Digital Logical Solutions, we focus on clear expectations, flexible engagement, and accountable work — without unnecessary complexity.",
};

export const SERVICES_CONTROL_PILLARS: PillarItem[] = [
  {
    title: "Services That Fit Your Needs",
    description:
      "Choose individual capabilities or combine them into a unified package tailored to your goals.",
    icon: "sliders",
  },
  {
    title: "Clear Scope, Clear Process",
    description:
      "Understand exactly what is included in your selected solution before work begins.",
    icon: "fileCheck",
  },
  {
    title: "Flexible Engagement",
    description:
      "Scale up or adjust your active services as your business priorities evolve, without rigid long-term contracts.",
    icon: "calendarCheck",
  },
  {
    title: "Value in Every Deliverable",
    description:
      "Every sprint is structured around defined outcomes, clean execution, and measurable quality.",
    icon: "award",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do I choose the right service or package?",
    answer:
      "Explore our individual services if you have a specific priority like Website Development or SEO, or choose a Digital Growth Package for an integrated roadmap. If you're unsure, submit a brief inquiry and our team will recommend the best fit for your goals.",
  },
  {
    id: "faq-2",
    question: "How is project scope and proposal structured?",
    answer:
      "Every engagement starts with a discovery conversation so we can define exact deliverables, timelines, and milestones tailored to your business before any work begins.",
  },
  {
    id: "faq-3",
    question: "Do you offer customized packages?",
    answer:
      "Yes. Any of our six core services can be combined into a custom growth plan shaped around your industry, timeline, and priorities.",
  },
  {
    id: "faq-4",
    question: "Do I need to sign a long-term contract?",
    answer:
      "No. We believe in earning long-term partnerships through consistent results and transparent communication rather than locking clients into rigid commitments.",
  },
  {
    id: "faq-5",
    question: "How can I get started?",
    answer:
      "Click 'Request Proposal' or 'Start a Project' on any service, fill out the quick contact form with your project goals, or message us directly on WhatsApp and our team will respond promptly.",
  },
];

export const CONTACT_SELECT_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.title })),
  ...GROWTH_PACKAGES.map((p) => ({
    value: p.slug,
    label: `${p.name} (Package)`,
  })),
  { value: "custom-solution", label: "Custom Growth Solution" },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "hamza-tariq",
    name: "Hamza Tariq",
    initials: "HT",
    handle: "@hamza.dls",
    role: "Strategy & Growth Lead",
    specialty: "Search & Acquisition",
    bio: "Leads campaign roadmaps, paid search architecture, and measurable growth planning across client engagements.",
  },
  {
    id: "ayesha-siddiqui",
    name: "Ayesha Siddiqui",
    initials: "AS",
    handle: "@ayesha.dls",
    role: "Creative & Content Director",
    specialty: "Brand & Social Systems",
    bio: "Shapes brand voice, visual identity systems, and cohesive social storytelling built for steady audience trust.",
  },
  {
    id: "bilal-mehmood",
    name: "Bilal Mehmood",
    initials: "BM",
    handle: "@bilal.dls",
    role: "Lead Web Engineer",
    specialty: "Next.js & Modern UI",
    bio: "Architects fast, accessible web experiences with clean code, responsive precision, and purposeful motion.",
  },
  {
    id: "zainab-farooq",
    name: "Zainab Farooq",
    initials: "ZF",
    handle: "@zainab.dls",
    role: "Performance & SEO Specialist",
    specialty: "Analytics & Technical SEO",
    bio: "Drives technical site health, local discovery signals, and transparent milestone reporting from kickoff to launch.",
  },
];
