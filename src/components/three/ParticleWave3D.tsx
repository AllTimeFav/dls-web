"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import {
  configureRenderer,
  disposeObjectTree,
  getBrandThreePalette,
} from "@/components/three/threeTheme";

export function ParticleWave3D({ className }: { className?: string }) {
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

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 3.6, 10.5);
    camera.lookAt(0, -0.4, 0);

    // 3D Undulating Wave Grid of Particles
    const cols = 38;
    const rows = 20;
    const total = cols * rows;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);
    const sep = 0.56;

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        positions[idx * 3] = (ix - cols / 2) * sep;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = (iz - rows / 2) * sep;

        const c = (ix + iz) % 4 === 0 ? palette.sand : (ix + iz) % 2 === 0 ? palette.bright : palette.primary;
        colors[idx * 3] = c.r;
        colors[idx * 3 + 1] = c.g;
        colors[idx * 3 + 2] = c.b;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(geo, mat);
    wavePoints.position.y = -1.6;
    scene.add(wavePoints);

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

    function updateWave(t: number) {
      const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
      let i = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const y =
            Math.sin((ix + t * 1.4) * 0.32) * 0.48 +
            Math.cos((iz + t * 1.1) * 0.38) * 0.42;
          posAttr.setY(i, y);
          i++;
        }
      }
      posAttr.needsUpdate = true;
    }

    function animate() {
      rafId = window.requestAnimationFrame(animate);
      if (!inView || !renderer) return;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      wavePoints.rotation.y = pointer.x * 0.16;
      wavePoints.rotation.x = pointer.y * 0.08;
      updateWave(t);

      renderer.render(scene, camera);
    }

    if (reducedMotion.matches) {
      updateWave(0.5);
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
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    />
  );
}
