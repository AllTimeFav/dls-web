"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  ArrowRight,
  Code2,
  Layers,
  Megaphone,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AnimatedBorderBeam } from "@/components/motion/AnimatedBorderBeam";
import { DecryptedText } from "@/components/motion/DecryptedText";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";
import {
  configureRenderer,
  disposeObjectTree,
  getBrandThreePalette,
} from "@/components/three/threeTheme";
import { cn } from "@/lib/utils";

type ModeId = "web" | "seo" | "ads" | "brand";

interface StageMode {
  id: ModeId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  serviceSlug: string;
  icon: typeof Code2;
}

const STAGE_MODES: StageMode[] = [
  {
    id: "web",
    label: "Web Systems",
    eyebrow: "3D Model / 01",
    title: "Modern Web Architecture",
    description:
      "Fast, responsive Next.js interfaces with crisp typography, modular components, and conversion-focused engineering.",
    highlights: ["Responsive UI/UX", "High-Speed Frontend", "Lead Capture Flows"],
    serviceSlug: "website-development",
    icon: Code2,
  },
  {
    id: "seo",
    label: "SEO Engine",
    eyebrow: "3D Model / 02",
    title: "Search & Organic Authority",
    description:
      "Technical audits, semantic structure, and search-intent content roadmaps built to compound organic visibility.",
    highlights: ["Technical Diagnostics", "Schema & Metadata", "Ranking Strategy"],
    serviceSlug: "seo-services",
    icon: Search,
  },
  {
    id: "ads",
    label: "Paid Growth",
    eyebrow: "3D Model / 03",
    title: "Google Ads Precision",
    description:
      "Targeted Search and Display campaigns engineered to capture high-intent customers with continuous optimization.",
    highlights: ["Keyword Mapping", "Conversion Tracking", "ROI Refinement"],
    serviceSlug: "google-ads-management",
    icon: TrendingUp,
  },
  {
    id: "brand",
    label: "Brand Reach",
    eyebrow: "3D Model / 04",
    title: "Social Media & Content",
    description:
      "Cohesive visual storytelling, structured content calendars, and targeted reach campaigns across social platforms.",
    highlights: ["Campaign Creatives", "Editorial Calendars", "Audience Growth"],
    serviceSlug: "social-media-marketing",
    icon: Megaphone,
  },
];

export function Interactive3DStage() {
  const [activeMode, setActiveMode] = useState<ModeId>("web");
  const [exploded, setExploded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const [webglReady, setWebglReady] = useState(true);

  const viewportRef = useRef<HTMLDivElement>(null);
  const explodedRef = useRef(exploded);
  const pausedRef = useRef(paused);
  const activeModeRef = useRef<ModeId>(activeMode);
  const resetFlagRef = useRef(false);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (resetTick > 0) {
      resetFlagRef.current = true;
    }
  }, [resetTick]);

  // Mutable scene-rebuild handle stored in ref so changing mode swaps geometry cleanly
  const rebuildRef = useRef<((mode: ModeId) => void) | null>(null);

  useEffect(() => {
    activeModeRef.current = activeMode;
    rebuildRef.current?.(activeMode);
  }, [activeMode]);

  useEffect(() => {
    const container = viewportRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const timer = window.setTimeout(() => setWebglReady(false), 0);
      return () => window.clearTimeout(timer);
    }

    const canvas = renderer.domElement;
    canvas.className = "block h-full w-full touch-none select-none cursor-grab";
    container.appendChild(canvas);

    const palette = getBrandThreePalette();
    const scene = new THREE.Scene();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    configureRenderer(renderer, width, height);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 6.2);

    // Three-point studio lighting + dynamic cursor light
    scene.add(new THREE.AmbientLight(palette.white, 0.75));
    const keyLight = new THREE.DirectionalLight(palette.white, 2.0);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const burgundyLight = new THREE.DirectionalLight(palette.bright, 2.8);
    burgundyLight.position.set(-5, 3, 4);
    scene.add(burgundyLight);

    const rimLight = new THREE.PointLight(palette.sand, 2.4, 18);
    rimLight.position.set(0, -4, 3);
    scene.add(rimLight);

    const cursorLight = new THREE.PointLight(palette.bright, 3.6, 16);
    cursorLight.position.set(0, 0, 4.5);
    scene.add(cursorLight);

    // Master sculpture group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    let outerCage: THREE.Object3D | null = null;
    let ringPrimary: THREE.Object3D | null = null;
    let ringSecondary: THREE.Object3D | null = null;
    let coreMesh: THREE.Mesh | null = null;
    const satellites: { mesh: THREE.Object3D; dir: THREE.Vector3; baseDist: number }[] = [];
    const hitTargets: THREE.Object3D[] = [];

    function buildSculpture(mode: ModeId) {
      // Dispose previous geometries & materials before rebuilding
      while (rootGroup.children.length > 0) {
        const child = rootGroup.children[0];
        rootGroup.remove(child);
        disposeObjectTree(child);
      }
      satellites.length = 0;
      hitTargets.length = 0;
      outerCage = null;
      ringPrimary = null;
      ringSecondary = null;
      coreMesh = null;

      const coreMat = new THREE.MeshStandardMaterial({
        color: palette.bright,
        emissive: palette.primary,
        emissiveIntensity: 0.48,
        roughness: 0.22,
        metalness: 0.88,
      });

      const cageMat = new THREE.MeshBasicMaterial({
        color: palette.sand,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      });

      const ringMat = new THREE.MeshStandardMaterial({
        color: palette.white,
        emissive: palette.deep,
        emissiveIntensity: 0.35,
        roughness: 0.28,
        metalness: 0.82,
      });

      const satMat = new THREE.MeshStandardMaterial({
        color: palette.sand,
        emissive: palette.bright,
        emissiveIntensity: 0.75,
        roughness: 0.2,
        metalness: 0.8,
      });

      if (mode === "web") {
        coreMesh = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.28, 128, 24), coreMat);
        outerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.95, 1), cageMat);
        ringPrimary = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.03, 16, 96), ringMat);
        ringPrimary.rotation.set(1.15, 0.3, 0);
      } else if (mode === "seo") {
        coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), coreMat);
        outerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.95, 2), cageMat);
        ringPrimary = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.025, 16, 96), ringMat);
        ringPrimary.rotation.set(0.9, -0.5, 0.2);
      } else if (mode === "ads") {
        coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), coreMat);
        outerCage = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.045, 20, 96), ringMat);
        ringPrimary = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.035, 20, 96), coreMat.clone());
        ringPrimary.rotation.set(1.2, 0.4, 0.1);
        ringSecondary = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.025, 16, 96), cageMat);
        ringSecondary.rotation.set(-0.9, 0.8, 0.3);
      } else {
        coreMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 0), coreMat);
        outerCage = new THREE.Mesh(new THREE.OctahedronGeometry(2.0, 1), cageMat);
        ringPrimary = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.03, 16, 96), ringMat);
        ringPrimary.rotation.set(-1.1, 0.4, 0.25);
      }

      if (coreMesh) {
        rootGroup.add(coreMesh);
        hitTargets.push(coreMesh);
      }
      if (outerCage) {
        rootGroup.add(outerCage);
        hitTargets.push(outerCage);
      }
      if (ringPrimary) rootGroup.add(ringPrimary);
      if (ringSecondary) rootGroup.add(ringSecondary);

      // Orbiting geometric satellite nodes
      const satCount = 14;
      const satGeo = new THREE.OctahedronGeometry(0.085, 0);
      for (let i = 0; i < satCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / satCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const dir = new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta),
          Math.sin(phi) * Math.sin(theta),
          Math.cos(phi)
        ).normalize();
        const baseDist = 2.05;
        const mesh = new THREE.Mesh(satGeo, satMat);
        mesh.position.copy(dir).multiplyScalar(baseDist);
        rootGroup.add(mesh);
        satellites.push({ mesh, dir, baseDist });
      }

      // Entrance pop scale
      rootGroup.scale.setScalar(0.75);
    }

    rebuildRef.current = buildSculpture;
    buildSculpture(activeModeRef.current);

    // Drag, Hover & Touch Interaction State
    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(-99, -99);
    let isDragging = false;
    let isHoveringMesh = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let explodeFactor = 0;

    function updateNdc(clientX: number, clientY: number) {
      const rect = canvas.getBoundingClientRect();
      mouseNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouseNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerDown(e: PointerEvent) {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
      updateNdc(e.clientX, e.clientY);
      cursorLight.position.set(mouseNdc.x * 4.5, mouseNdc.y * 3.5, 4.5);

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = dx * 0.012;
        velX = dy * 0.012;
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
      }
    }

    function onPointerUp(e: PointerEvent) {
      isDragging = false;
      canvas.style.cursor = isHoveringMesh ? "pointer" : "grab";
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }

    function onPointerLeave() {
      mouseNdc.set(-99, -99);
      isHoveringMesh = false;
      if (!isDragging) canvas.style.cursor = "grab";
    }

    function onTouchStart(e: TouchEvent) {
      if (e.touches.length !== 1) return;
      isDragging = true;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }

    function onTouchMove(e: TouchEvent) {
      if (!isDragging || e.touches.length !== 1) return;
      e.preventDefault();
      const t = e.touches[0];
      updateNdc(t.clientX, t.clientY);
      const dx = t.clientX - lastX;
      const dy = t.clientY - lastY;
      lastX = t.clientX;
      lastY = t.clientY;
      velY = dx * 0.012;
      velX = dy * 0.012;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x += velX;
    }

    function onTouchEnd() {
      isDragging = false;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    function handleResize() {
      if (!container || !renderer) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    function animate() {
      rafId = window.requestAnimationFrame(animate);
      if (!inView || !renderer) return;

      const t = clock.getElapsedTime();

      if (resetFlagRef.current) {
        rootGroup.rotation.set(0, 0, 0);
        velX = 0;
        velY = 0;
        resetFlagRef.current = false;
      }

      // Raycasting hover feedback
      if (!isDragging && mouseNdc.x >= -1 && mouseNdc.x <= 1) {
        raycaster.setFromCamera(mouseNdc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        isHoveringMesh = hits.length > 0;
        canvas.style.cursor = isHoveringMesh ? "pointer" : "grab";
      }

      // Smooth scale settle + hover energize
      const targetGroupScale = isHoveringMesh ? 1.05 : 1.0;
      rootGroup.scale.lerp(
        new THREE.Vector3(targetGroupScale, targetGroupScale, targetGroupScale),
        0.1
      );

      // Explode / Assemble interpolation
      const targetExplode = explodedRef.current ? 1 : 0;
      explodeFactor += (targetExplode - explodeFactor) * 0.1;

      if (outerCage) {
        const s = 1 + explodeFactor * 0.38;
        outerCage.scale.setScalar(s);
        outerCage.rotation.y -= 0.004;
      }
      if (ringPrimary) {
        const s = 1 + explodeFactor * 0.25;
        ringPrimary.scale.setScalar(s);
        ringPrimary.rotation.z += 0.006;
      }
      if (ringSecondary) {
        const s = 1 + explodeFactor * 0.32;
        ringSecondary.scale.setScalar(s);
        ringSecondary.rotation.x -= 0.005;
      }
      if (coreMesh) {
        const mat = coreMesh.material as THREE.MeshStandardMaterial;
        const targetEmissive = isHoveringMesh ? 0.85 : 0.48;
        mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.1;
        coreMesh.rotation.y = Math.sin(t * 0.5) * 0.15;
      }

      satellites.forEach((sat, idx) => {
        const dist = sat.baseDist + explodeFactor * 0.85 + Math.sin(t * 1.4 + idx) * 0.08;
        sat.mesh.position.copy(sat.dir).multiplyScalar(dist);
        sat.mesh.rotation.x = t * 0.8 + idx;
        sat.mesh.rotation.y = t * 0.6;
      });

      // Inertial momentum + gentle idle spin
      if (!isDragging) {
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
        velX *= 0.93;
        velY *= 0.93;

        if (!pausedRef.current && !reducedMotion.matches) {
          rootGroup.rotation.y += 0.0045;
          rootGroup.rotation.x += Math.sin(t * 0.4) * 0.0008;
        }
      }

      renderer.render(scene, camera);
    }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);

    if (reducedMotion.matches) {
      rootGroup.scale.setScalar(1);
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      rebuildRef.current = null;
      disposeObjectTree(scene);
      renderer?.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const currentMode =
    STAGE_MODES.find((m) => m.id === activeMode) ?? STAGE_MODES[0];

  return (
    <section className="relative bg-[var(--surface-black)] text-white py-20 sm:py-24 overflow-hidden border-y border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 size-[460px] rounded-full bg-[var(--brand-primary)]/18 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary-bright)]">
                <Sparkles className="size-3.5" />
                <DecryptedText text="Interactive 3D Capability Lab" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Explore Our Craft in Three Dimensions.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--ink-on-dark-muted)] max-w-md leading-relaxed">
              Grab and spin the real-time 3D sculpture, inspect exploded
              architecture layers, or switch disciplines below.
            </p>
          </div>
        </Reveal>

        {/* Main 3D Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 3D WebGL Viewport */}
          <div className="lg:col-span-7">
            <div
              data-cursor="Drag 3D"
              className="relative h-[380px] sm:h-[450px] rounded-3xl border border-white/12 bg-gradient-to-br from-[#140e12] via-[#0a0a0b] to-[#1d0d15] overflow-hidden shadow-[0_28px_80px_-24px_rgba(138,55,81,0.55)]"
            >
              <AnimatedBorderBeam />

              {/* Top Overlay HUD Controls */}
              <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--brand-sand)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-primary-bright)]" />
                  {currentMode.eyebrow}
                </span>

                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExploded((v) => !v)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-colors cursor-pointer",
                      exploded
                        ? "border-[var(--brand-primary-bright)] bg-[var(--brand-primary)] text-white"
                        : "border-white/15 bg-black/55 text-white/85 hover:bg-white/10"
                    )}
                  >
                    <Layers className="size-3.5" />
                    {exploded ? "Assemble" : "Explode"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Resume 3D rotation" : "Pause 3D rotation"}
                    className="inline-flex items-center justify-center size-8 rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-white/85 hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-colors cursor-pointer"
                  >
                    {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setExploded(false);
                      setResetTick((n) => n + 1);
                    }}
                    aria-label="Reset 3D view"
                    className="inline-flex items-center justify-center size-8 rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-white/85 hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="size-3.5" />
                  </button>
                </div>
              </div>

              {/* WebGL Canvas Container */}
              {webglReady ? (
                <div ref={viewportRef} className="h-full w-full" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-[var(--ink-on-dark-muted)]">
                  Interactive 3D view requires WebGL support.
                </div>
              )}

              {/* Bottom Hint */}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] font-mono text-white/60">
                <span>Drag to rotate 360° · Hover object to energize</span>
                <span className="hidden sm:inline text-[var(--brand-sand)]">
                  WebGL Real-Time
                </span>
              </div>
            </div>
          </div>

          {/* Right Mode Switchers & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-3">
              {STAGE_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = mode.id === activeMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveMode(mode.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer",
                      active
                        ? "border-[var(--brand-primary-bright)] bg-[var(--brand-primary)]/20 text-white shadow-[0_10px_30px_-10px_var(--brand-primary-glow)]"
                        : "border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:bg-white/8 hover:text-white"
                    )}
                  >
                    <div
                      className={cn(
                        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                        active
                          ? "bg-[var(--brand-primary)] text-white"
                          : "bg-white/10 text-[var(--brand-sand)]"
                      )}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className="text-sm font-semibold">{mode.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex-1 flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--surface-charcoal)] p-6 sm:p-7 space-y-6">
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--brand-primary-bright)] font-semibold">
                  Active Discipline
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {currentMode.title}
                </h3>
                <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                  {currentMode.description}
                </p>

                <div className="pt-3 flex flex-wrap gap-2">
                  {currentMode.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/90"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <MagneticButton className="w-full">
                  <Link
                    href={`/services#${currentMode.serviceSlug}`}
                    data-cursor="Explore"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full h-12 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold"
                    )}
                  >
                    Explore This Capability
                    <ArrowRight className="size-4" />
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
