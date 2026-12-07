# Digital Logical Solutions (DLS) — Web Platform

Official website for **Digital Logical Solutions (DLS)**, a digital marketing, creative content, and modern web engineering agency based in Lahore, Pakistan.

## Overview

Built with an architectural dark-and-light editorial aesthetic, curtain-up stacking sections, and tactile motion choreography, the site showcases DLS's core capabilities, tailored growth packages, and streamlined project inquiry flow.

### Key Pages & Features

- **Home (`/`)** — Full-height architectural hero with an interactive 3D-tilt capability showcase deck (`HeroShowcaseDeck`), core services overview, Why Choose Us spotlight grid, 4-step process timeline, and CTA banner.
- **About (`/about`)** — Agency origin story, core partnership pillars, mission & vision split, scroll-scrubbed kinetic statement, and client promise.
- **Services (`/services`)** — Interactive `ServicesExplorer` covering 6 core digital capabilities and 3 tailored Digital Growth Packages, plus control pillars and FAQ accordion.
- **Contact (`/contact`)** — Direct contact cards (email, phone, WhatsApp) and an interactive project inquiry form.
- **Motion & UX** — Curtain-up `StackingSection` transitions, Lenis smooth scrolling (desktop pointer devices), magnetic CTAs, spotlight cards, interactive grid canvas, and accessible `prefers-reduced-motion` / `prefers-contrast` support.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components & Partial Prefetching)
- **Language & UI:** React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Base UI, Lucide Icons
- **Motion:** Framer Motion, GSAP (`ScrollTrigger`), Lenis
- **Typography:** Plus Jakarta Sans, Inter, JetBrains Mono (`next/font/google`)

## Project Structure

```text
src/
├── app/                 # Next.js App Router pages (/, /about, /services, /contact) & globals.css
├── components/
│   ├── layout/          # Navbar, Footer, WhatsAppButton
│   ├── motion/          # Curtain stacking, Lenis smooth scroll, text/card motion primitives
│   ├── sections/        # HeroShowcaseDeck, ServicesExplorer, HomeProcessTimeline, ContactForm
│   ├── shared/          # CtaBanner, ServiceIcon
│   └── ui/              # shadcn/ui primitives
├── data/site.ts         # Centralized brand info, services, packages, pillars, and FAQs
└── lib/utils.ts         # Shared utility helpers
```

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (bundled with Node.js)

### Clone & Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/AllTimeFav/dls-web.git
cd dls-web

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Next.js development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |
