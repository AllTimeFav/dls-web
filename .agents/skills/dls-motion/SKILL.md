---
name: dls-motion
description: >
  Choreographs high-craft, modern agency animations for Next.js (App Router)
  using Framer Motion, Lenis smooth scrolling, and shadcn/ui. Use when adding
  scroll-linked reveals, stacking "curtain-up" sections, micro-interactions,
  text reveals, or interactive hover effects.
---

# DLS Motion & Scroll Choreography Skill

## Core Architecture Rules
1. **Client Boundaries:** Keep Next.js pages as Server Components where possible. Place reusable animation wrappers in `src/components/motion/` with `"use client"` at the top.
2. **Smooth Scrolling (Lenis):** Ensure `app/layout.tsx` is wrapped in a `SmoothScrollProvider` using `lenis/react` (`<ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>`).
3. **GPU-Only Properties:** Animate only `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or `margin`.
4. **Accessibility:** Always respect reduced motion. Wrap the app root in `<MotionConfig reducedMotion="user">` from `framer-motion` (or `motion/react`).
5. **Viewport Defaults:** Standard scroll-triggered reveals must use `viewport={{ once: true, amount: 0.2 }}` so elements do not re-trigger awkwardly when scrolling back up.

## Brand Motion Tokens
- **Primary Ease (Editorial):** `[0.22, 1, 0.36, 1]` (fast out, smooth settle)
- **Spring (Micro-interactions):** `{ type: "spring", stiffness: 320, damping: 28, mass: 0.8 }`
- **Stagger Delay:** `0.06` to `0.09` seconds between sibling cards or list items.
- **Durations:**
  - Micro-interactions (hover, tap, nav pills): `0.2s – 0.3s`
  - Content / Card reveals: `0.5s – 0.7s`
  - Hero & Masked Typography: `0.7s – 0.9s`

## Required Reusable Primitives (`src/components/motion/`)
Before animating individual pages, build or verify these components exist:

1. **`FadeUp.tsx`:** Subtle `y: 28 -> 0` and `opacity: 0 -> 1` using the Primary Ease. Supports `delay` and `className` props.
2. **`TextReveal.tsx`:** Masked line-by-line or word-by-word reveal (`overflow-hidden` parent with child animating `y: "105%" -> "0%"`). Use for Hero H1s and major section headlines.
3. **`StaggerGrid.tsx`:** Container + Item variants for shadcn card grids (Services, Packages, Features) so cards cascade cleanly into view.
4. **`StackingSection.tsx` (Curtain-Up Effect):**
   - Applies to dark/accent sections that precede a light section.
   - Uses `useScroll({ target: ref, offset: ["start start", "end start"] })` and `useTransform`.
   - Keeps the dark section `sticky top-0 z-0` and subtly scales it down (`1 -> 0.94`) and dims opacity (`1 -> 0.55`) as the next section (`relative z-10 rounded-t-[2rem] shadow-2xl`) slides up over it.
5. **`MagneticButton.tsx`:** Tracks pointer offset on hover (`x`, `y` clamped to ±8px) with spring physics for primary CTAs (`Start a Project`, `Request Proposal`).

## Page-Specific Patterns
- **Navbar:** Use Framer Motion `layoutId="active-nav-indicator"` for the active route underline/pill so it glides smoothly between `Home`, `About`, `Services`, and `Contact`.
- **Process / Step Connectors:** Use an SVG `<motion.path>` with `pathLength` driven by `useScroll` so the progress line draws itself as the user scrolls through the steps.
- **Dark Cards:** Add a subtle pointer-tracked radial spotlight (`radial-gradient` in the brand burgundy accent) on hover without obscuring text legibility.
- **Scroll-Linked Typography:** For full-width dark statement banners, scrub word opacity from `0.2` to `1` tied to scroll progress.

## Verification Checklist
After implementing animations:
1. Check for `overflow-x-hidden` on wrappers (never `overflow-hidden` on ancestors of `position: sticky` elements, or `StackingSection` will break—use `overflow-x: clip` instead).
2. Verify sticky navbar `z-index` stays above stacking sections (`z-50`).
3. Confirm mobile responsiveness: disable heavy magnetic/3D tilt effects on touch devices (`(hover: hover)` media query) and reduce vertical travel distances (`y: 16` instead of `28`).
