"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import {
  configureRenderer,
  disposeObjectTree,
  getBrandThreePalette,
} from "@/components/three/threeTheme";

export function Hero3DScene({ className }: { className?: string }) {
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
    camera.position.set(0, 0, 12);

    // Lighting
    const ambient = new THREE.AmbientLight(palette.white, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(palette.bright, 2.2);
    keyLight.position.set(6, 6, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.sand, 1.3);
    rimLight.position.set(-7, -4, 5);
    scene.add(rimLight);

    const pointerLight = new THREE.PointLight(palette.bright, 3.5, 18);
    pointerLight.position.set(0, 0, 5);
    scene.add(pointerLight);

    // Master floating 3D group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Subtle large wireframe icosahedron behind hero showcase
    const icoGeo = new THREE.IcosahedronGeometry(3.4, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(3.2, 0.2, -2.5);
    worldGroup.add(icoMesh);

    // 2. Tilted metallic orbital torus rings
    const ring1Geo = new THREE.TorusGeometry(4.5, 0.032, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: palette.bright,
      emissive: palette.primary,
      emissiveIntensity: 0.4,
      roughness: 0.25,
      metalness: 0.85,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.position.set(3.2, 0.2, -2.5);
    ring1.rotation.set(1.1, 0.4, 0.2);
    worldGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(5.6, 0.02, 16, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: palette.sand,
      roughness: 0.35,
      metalness: 0.75,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.position.set(3.2, 0.2, -2.5);
    ring2.rotation.set(-0.8, 0.6, 0.4);
    worldGroup.add(ring2);

    // 3. Floating metallic octahedral shards
    const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: palette.bright,
      emissive: palette.deep,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.88,
    });
    const shards: { mesh: THREE.Mesh; basePos: THREE.Vector3; speed: number; phase: number }[] = [];
    const shardPositions = [
      [-5.5, 2.8, -1.5],
      [-4.2, -2.6, -2.2],
      [0.4, 3.4, -3.0],
      [5.8, -2.8, -1.2],
      [6.4, 2.9, -2.6],
      [-1.5, -3.2, -2.8],
    ];
    shardPositions.forEach(([x, y, z], i) => {
      const m = new THREE.Mesh(shardGeo, shardMat);
      m.position.set(x, y, z);
      worldGroup.add(m);
      shards.push({
        mesh: m,
        basePos: new THREE.Vector3(x, y, z),
        speed: 0.7 + i * 0.14,
        phase: i * 1.1,
      });
    });

    // 4. Depth particle field (220 particles)
    const count = 220;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      const pick = i % 5;
      const c =
        pick === 0
          ? palette.sand
          : pick < 3
            ? palette.bright
            : palette.white;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);

    // Mouse / Touch Parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    function onPointerMove(e: PointerEvent) {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    }
    function onTouchMove(e: TouchEvent) {
      const t = e.touches[0];
      if (!t) return;
      pointer.tx = (t.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(t.clientY / window.innerHeight) * 2 + 1;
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
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // Mouse-following world light & camera parallax
      pointerLight.position.set(pointer.x * 6, pointer.y * 4, 5);
      worldGroup.rotation.y = pointer.x * 0.14;
      worldGroup.rotation.x = -pointer.y * 0.09;

      icoMesh.rotation.y = t * 0.14;
      icoMesh.rotation.x = t * 0.08;
      ring1.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.12;
      particles.rotation.y = t * 0.025;

      shards.forEach((s) => {
        s.mesh.rotation.x = t * s.speed * 0.5;
        s.mesh.rotation.y = t * s.speed * 0.7;
        s.mesh.position.y = s.basePos.y + Math.sin(t * s.speed + s.phase) * 0.35;
      });

      renderer.render(scene, camera);
    }

    if (reducedMotion.matches) {
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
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
