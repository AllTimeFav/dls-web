"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import {
  configureRenderer,
  disposeObjectTree,
  getBrandThreePalette,
} from "@/components/three/threeTheme";

export function Orbital3DCanvas({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    canvas.className = "block h-full w-full pointer-events-none";
    container.appendChild(canvas);

    const palette = getBrandThreePalette();
    const scene = new THREE.Scene();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    configureRenderer(renderer, width, height);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    scene.add(new THREE.AmbientLight(palette.white, 0.7));
    const keyLight = new THREE.DirectionalLight(palette.bright, 2.4);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(palette.sand, 1.8, 15);
    fillLight.position.set(-3, -2, 4);
    scene.add(fillLight);

    const group = new THREE.Group();
    scene.add(group);

    // Wireframe globe core
    const globeGeo = new THREE.IcosahedronGeometry(1.45, 2);
    const globeMat = new THREE.MeshBasicMaterial({
      color: palette.sand,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    group.add(globe);

    // Solid metallic inner crystal
    const coreGeo = new THREE.OctahedronGeometry(0.75, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: palette.bright,
      emissive: palette.primary,
      emissiveIntensity: 0.6,
      roughness: 0.22,
      metalness: 0.85,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Dual tilted orbital rings
    const ringGeo = new THREE.TorusGeometry(1.95, 0.03, 16, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: palette.bright,
      emissive: palette.primary,
      emissiveIntensity: 0.5,
      roughness: 0.25,
      metalness: 0.9,
    });
    const ringA = new THREE.Mesh(ringGeo, ringMat);
    ringA.rotation.set(1.05, 0.35, 0);
    group.add(ringA);

    const ringBGeo = new THREE.TorusGeometry(2.25, 0.02, 16, 96);
    const ringBMat = new THREE.MeshStandardMaterial({
      color: palette.white,
      roughness: 0.3,
      metalness: 0.75,
      transparent: true,
      opacity: 0.55,
    });
    const ringB = new THREE.Mesh(ringBGeo, ringBMat);
    ringB.rotation.set(-0.9, 0.65, 0.4);
    group.add(ringB);

    // 4 orbiting node spheres
    const nodeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: palette.sand,
      emissive: palette.bright,
      emissiveIntensity: 0.85,
    });
    const nodes: { mesh: THREE.Mesh; radius: number; speed: number; offset: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      group.add(m);
      nodes.push({
        mesh: m,
        radius: 1.95 + (i % 2) * 0.3,
        speed: 0.85 + i * 0.2,
        offset: (i * Math.PI) / 2,
      });
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    function onPointerMove(e: PointerEvent) {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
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
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      group.rotation.y = pointer.x * 0.35 + t * 0.25;
      group.rotation.x = -pointer.y * 0.25;

      core.rotation.y = -t * 0.7;
      core.rotation.x = t * 0.45;
      ringA.rotation.z = t * 0.45;
      ringB.rotation.z = -t * 0.35;

      nodes.forEach((n, idx) => {
        const angle = t * n.speed + n.offset;
        n.mesh.position.set(
          Math.cos(angle) * n.radius,
          Math.sin(angle * 0.8) * 0.9 * (idx % 2 === 0 ? 1 : -1),
          Math.sin(angle) * n.radius
        );
      });

      renderer.render(scene, camera);
    }

    if (reducedMotion.matches) {
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      disposeObjectTree(scene);
      renderer?.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("pointer-events-none relative h-full w-full", className)}
    />
  );
}
