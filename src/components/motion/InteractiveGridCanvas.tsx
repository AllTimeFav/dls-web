"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface InteractiveGridCanvasProps {
  className?: string;
  cellSize?: number;
  beamCount?: number;
  showAurora?: boolean;
}

interface GridBeam {
  horizontal: boolean;
  lineIndex: number;
  pos: number;
  speed: number;
  length: number;
  dir: 1 | -1;
}

function parseHexToRgb(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  return fallback;
}

export function InteractiveGridCanvas({
  className,
  cellSize = 56,
  beamCount = 5,
  showAurora = false,
}: InteractiveGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const primaryRgb = parseHexToRgb(
      styles.getPropertyValue("--brand-primary") || "#8a3751",
      [138, 55, 81]
    );
    const brightRgb = parseHexToRgb(
      styles.getPropertyValue("--brand-primary-bright") || "#a84565",
      [168, 69, 101]
    );
    const sandRgb = parseHexToRgb(
      styles.getPropertyValue("--brand-sand") || "#d3b0a5",
      [211, 176, 165]
    );

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseOrMobileQuery = window.matchMedia("(max-width: 1023px), (pointer: coarse)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    // Smooth cursor state in local canvas coords
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    const beams: GridBeam[] = [];

    function spawnBeam(cols: number, rows: number): GridBeam {
      const horizontal = Math.random() > 0.45;
      const maxIdx = Math.max(1, horizontal ? rows : cols);
      const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      const span = horizontal ? width : height;
      return {
        horizontal,
        lineIndex: Math.floor(Math.random() * maxIdx),
        pos: dir === 1 ? -140 : span + 140,
        speed: 1.4 + Math.random() * 1.8,
        length: 90 + Math.random() * 90,
        dir,
      };
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = coarseOrMobileQuery.matches ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotionQuery.matches || coarseOrMobileQuery.matches) {
        drawStaticGrid();
        return;
      }

      if (beams.length === 0) {
        const cols = Math.ceil(width / cellSize);
        const rows = Math.ceil(height / cellSize);
        for (let i = 0; i < beamCount; i++) {
          const b = spawnBeam(cols, rows);
          b.pos = Math.random() * (b.horizontal ? width : height);
          beams.push(b);
        }
      }
    }

    function drawStaticGrid() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += cellSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    }

    function render() {
      if (!ctx || !isVisible) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer inertia
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.08;

      const cols = Math.ceil(width / cellSize);
      const rows = Math.ceil(height / cellSize);

      // 1. Optional mouse-following radial burgundy aurora (disabled by default for solid flat heroes)
      if (showAurora && pointer.strength > 0.01) {
        const aurora = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          260
        );
        aurora.addColorStop(
          0,
          `rgba(${brightRgb[0]}, ${brightRgb[1]}, ${brightRgb[2]}, ${0.22 * pointer.strength})`
        );
        aurora.addColorStop(
          0.45,
          `rgba(${primaryRgb[0]}, ${primaryRgb[1]}, ${primaryRgb[2]}, ${0.09 * pointer.strength})`
        );
        aurora.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aurora;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Base crisp architectural grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 3. Mouse-proximity highlighted grid lines & intersection nodes
      if (pointer.strength > 0.02) {
        const radius = 190;
        const minC = Math.max(0, Math.floor((pointer.x - radius) / cellSize));
        const maxC = Math.min(cols, Math.ceil((pointer.x + radius) / cellSize));
        const minR = Math.max(0, Math.floor((pointer.y - radius) / cellSize));
        const maxR = Math.min(rows, Math.ceil((pointer.y + radius) / cellSize));

        for (let c = minC; c <= maxC; c++) {
          const x = c * cellSize;
          const distX = Math.abs(x - pointer.x);
          if (distX < radius) {
            const alpha = (1 - distX / radius) * 0.24 * pointer.strength;
            const yStart = Math.max(0, pointer.y - radius);
            const yEnd = Math.min(height, pointer.y + radius);
            const grad = ctx.createLinearGradient(x, yStart, x, yEnd);
            grad.addColorStop(0, "rgba(0,0,0,0)");
            grad.addColorStop(0.5, `rgba(${brightRgb[0]}, ${brightRgb[1]}, ${brightRgb[2]}, ${alpha})`);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(x + 0.5, yStart);
            ctx.lineTo(x + 0.5, yEnd);
            ctx.stroke();
          }
        }

        for (let r = minR; r <= maxR; r++) {
          const y = r * cellSize;
          const distY = Math.abs(y - pointer.y);
          if (distY < radius) {
            const alpha = (1 - distY / radius) * 0.24 * pointer.strength;
            const xStart = Math.max(0, pointer.x - radius);
            const xEnd = Math.min(width, pointer.x + radius);
            const grad = ctx.createLinearGradient(xStart, y, xEnd, y);
            grad.addColorStop(0, "rgba(0,0,0,0)");
            grad.addColorStop(0.5, `rgba(${brightRgb[0]}, ${brightRgb[1]}, ${brightRgb[2]}, ${alpha})`);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(xStart, y + 0.5);
            ctx.lineTo(xEnd, y + 0.5);
            ctx.stroke();
          }
        }

        // Intersection dots
        for (let c = minC; c <= maxC; c++) {
          for (let r = minR; r <= maxR; r++) {
            const ix = c * cellSize;
            const iy = r * cellSize;
            const dist = Math.hypot(ix - pointer.x, iy - pointer.y);
            if (dist < radius) {
              const t = 1 - dist / radius;
              ctx.fillStyle = `rgba(${sandRgb[0]}, ${sandRgb[1]}, ${sandRgb[2]}, ${t * 0.75 * pointer.strength})`;
              ctx.beginPath();
              ctx.arc(ix + 0.5, iy + 0.5, 1.4 + t * 1.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 4. Ambient traveling light pulses along grid lines
      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        b.pos += b.speed * b.dir;

        if (b.horizontal) {
          const y = b.lineIndex * cellSize + 0.5;
          const x1 = b.pos;
          const x2 = b.pos - b.length * b.dir;
          const grad = ctx.createLinearGradient(x1, y, x2, y);
          grad.addColorStop(0, `rgba(${sandRgb[0]}, ${sandRgb[1]}, ${sandRgb[2]}, 0.75)`);
          grad.addColorStop(0.35, `rgba(${brightRgb[0]}, ${brightRgb[1]}, ${brightRgb[2]}, 0.55)`);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();

          if ((b.dir === 1 && b.pos - b.length > width) || (b.dir === -1 && b.pos + b.length < 0)) {
            beams[i] = spawnBeam(cols, rows);
          }
        } else {
          const x = b.lineIndex * cellSize + 0.5;
          const y1 = b.pos;
          const y2 = b.pos - b.length * b.dir;
          const grad = ctx.createLinearGradient(x, y1, x, y2);
          grad.addColorStop(0, `rgba(${sandRgb[0]}, ${sandRgb[1]}, ${sandRgb[2]}, 0.75)`);
          grad.addColorStop(0.35, `rgba(${brightRgb[0]}, ${brightRgb[1]}, ${brightRgb[2]}, 0.55)`);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, y1);
          ctx.lineTo(x, y2);
          ctx.stroke();

          if ((b.dir === 1 && b.pos - b.length > height) || (b.dir === -1 && b.pos + b.length < 0)) {
            beams[i] = spawnBeam(cols, rows);
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    }

    function handlePointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80;
      pointer.active = inside;
      if (inside) {
        pointer.targetX = e.clientX - rect.left;
        pointer.targetY = e.clientY - rect.top;
      }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let io: IntersectionObserver | null = null;

    if (reducedMotionQuery.matches || coarseOrMobileQuery.matches) {
      drawStaticGrid();
    } else {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      io = new IntersectionObserver(
        ([entry]) => {
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible && !rafId) {
            rafId = window.requestAnimationFrame(render);
          } else if (!isVisible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "120px" }
      );
      io.observe(canvas);
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [cellSize, beamCount, showAurora]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
