"use client";

import React, { useEffect, useRef, useState } from "react";
import { playWordmarkBlast } from "@/lib/sfx";

interface WordmarkParticle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  baseR: number;
  baseG: number;
  baseB: number;
  phase: number;
  energy: number;
}

interface BlastWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function InteractiveWordmark() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    let animFrame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let inViewport = true;
    let disposed = false;
    let resizeTimer: number | null = null;

    const particles: WordmarkParticle[] = [];
    const blasts: BlastWave[] = [];
    const pointer = { x: -9999, y: -9999, active: false, blastWaveTime: -10, blastX: 0 };

    const sampleWordmark = () => {
      if (disposed || width <= 0 || height <= 0) return;

      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(width));
      off.height = Math.max(1, Math.floor(height));
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      // Read resolved Plus Jakarta Sans font family from body if available
      const computedDisplay = window.getComputedStyle(document.documentElement).getPropertyValue("--font-display");
      const fontStack = computedDisplay
        ? `${computedDisplay}, "Plus Jakarta Sans", "Open Sans", sans-serif`
        : `"Plus Jakarta Sans", "Open Sans", sans-serif`;

      let fontSize = Math.min(width * 0.2, height * 0.78);
      const setFont = (sz: number) => {
        octx.font = `800 ${Math.round(sz)}px ${fontStack}`;
      };
      setFont(fontSize);

      const fullWidth = octx.measureText("FAIZ.SYS").width;
      if (fullWidth > width * 0.9) {
        fontSize *= (width * 0.9) / Math.max(1, fullWidth);
        setFont(fontSize);
      }

      const wFaiz = octx.measureText("FAIZ").width;
      const wDot = octx.measureText(".").width;
      const wSys = octx.measureText("SYS").width;
      const totalW = wFaiz + wDot + wSys;
      const startX = (width - totalW) * 0.5;
      const centerY = height * 0.54;

      octx.textBaseline = "middle";
      octx.textAlign = "left";

      // Segment 1: FAIZ (brushed chrome silver)
      const faizGrad = octx.createLinearGradient(startX, centerY - fontSize * 0.4, startX, centerY + fontSize * 0.4);
      faizGrad.addColorStop(0, "#f8fafc");
      faizGrad.addColorStop(1, "#94a3b8");
      octx.fillStyle = faizGrad;
      octx.fillText("FAIZ", startX, centerY);

      // Segment 2: . (ice cyan focal dot)
      octx.fillStyle = "#38bdf8";
      octx.fillText(".", startX + wFaiz, centerY);

      // Segment 3: SYS (ice cyan -> brushed chrome gradient)
      const sysStart = startX + wFaiz + wDot;
      const sysGrad = octx.createLinearGradient(sysStart, centerY, sysStart + wSys, centerY);
      sysGrad.addColorStop(0, "#38bdf8");
      sysGrad.addColorStop(0.55, "#bae6fd");
      sysGrad.addColorStop(1, "#cbd5e1");
      octx.fillStyle = sysGrad;
      octx.fillText("SYS", sysStart, centerY);

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      particles.length = 0;

      // Adapt step dynamically so particle budget sits cleanly ~900-1350 across mobile & desktop
      let step = Math.max(4, Math.round(width / 150));
      if (width < 480) step = 4;
      else if (width < 900) step = 5;
      else step = 7;

      for (let py = 0; py < off.height; py += step) {
        for (let px = 0; px < off.width; px += step) {
          const idx = (py * off.width + px) * 4;
          const alpha = img[idx + 3];
          if (alpha > 110) {
            particles.push({
              x: px + (Math.random() - 0.5) * 6,
              y: py + (Math.random() - 0.5) * 6,
              ox: px,
              oy: py,
              vx: 0,
              vy: 0,
              size: Math.max(1.55, step * 0.42),
              baseR: img[idx],
              baseG: img[idx + 1],
              baseB: img[idx + 2],
              phase: Math.random() * Math.PI * 2,
              energy: 0,
            });
          }
        }
      }
    };

    const applySize = () => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sampleWordmark();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!disposed) applySize();
      });
    } else {
      applySize();
    }

    const ro = new ResizeObserver(() => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(applySize, 120);
    });
    ro.observe(wrapper);

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(wrapper);

    const getLocal = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = getLocal(e.clientX, e.clientY);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = getLocal(e.clientX, e.clientY);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
      pointer.blastWaveTime = performance.now();
      pointer.blastX = pt.x;
      playWordmarkBlast();

      if (blasts.length >= 6) blasts.shift();
      blasts.push({
        x: pt.x,
        y: pt.y,
        radius: 10,
        maxRadius: Math.max(200, Math.min(width * 0.45, 320)),
        alpha: 0.95,
      });

      const blastRadius = 260;
      const blastRadiusSq = blastRadius * blastRadius;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - pt.x;
        const dy = p.y - pt.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < blastRadiusSq && dSq > 0.01) {
          const d = Math.sqrt(dSq);
          const norm = 1 - d / blastRadius;
          const force = norm * 24;
          p.vx += (dx / d) * force + (Math.random() - 0.5) * 4;
          p.vy += (dy / d) * force + (Math.random() - 0.5) * 4;
          p.energy = Math.min(1, p.energy + norm * 1.15);
        }
      }
    };

    let dragonBlastCount = 0;
    const onDragonBreath = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          clientX: number;
          clientY: number;
          pointerX?: number;
          pointerY?: number;
          dirX: number;
          dirY: number;
          strength?: number;
        }>
      ).detail;
      if (!detail || !inViewport) return;

      const rect = canvas.getBoundingClientRect();
      // Only react if dragon breath origin or pointer is reasonably near/over the wordmark
      const refX = detail.clientX - rect.left;
      const refY = detail.clientY - rect.top;
      const ptrX = (detail.pointerX ?? detail.clientX) - rect.left;
      const ptrY = (detail.pointerY ?? detail.clientY) - rect.top;
      const originX =
        Math.abs(ptrX - width * 0.5) < Math.abs(refX - width * 0.5) ? ptrX : refX;
      const originY =
        Math.abs(ptrY - height * 0.5) < Math.abs(refY - height * 0.5) ? ptrY : refY;

      if (
        originX < -180 ||
        originX > width + 180 ||
        originY < -180 ||
        originY > height + 180
      ) {
        return;
      }

      dragonBlastCount += 1;
      canvas.setAttribute("data-dragon-blast", String(dragonBlastCount));

      if (blasts.length >= 6) blasts.shift();
      blasts.push({
        x: Math.max(0, Math.min(width, originX)),
        y: Math.max(0, Math.min(height, originY)),
        radius: 14,
        maxRadius: Math.max(240, Math.min(width * 0.52, 360)),
        alpha: 0.92,
      });

      const blastRadius = 360;
      const blastRadiusSq = blastRadius * blastRadius;
      const strength = detail.strength ?? 22;
      const dirX = detail.dirX ?? 0;
      const dirY = detail.dirY ?? 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - originX;
        const dy = p.y - originY;
        const dSq = dx * dx + dy * dy;
        if (dSq < blastRadiusSq && dSq > 0.01) {
          const d = Math.sqrt(dSq);
          const norm = 1 - d / blastRadius;
          const radial = norm * strength * 0.72;
          p.vx += (dx / d) * radial + dirX * norm * 13 + (Math.random() - 0.5) * 4;
          p.vy += (dy / d) * radial + dirY * norm * 13 + (Math.random() - 0.5) * 4;
          p.energy = Math.min(1, p.energy + norm * 1.1);
        }
      }
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("dragon-breath-impulse", onDragonBreath);

    let prevTime = performance.now();

    const render = (now: number) => {
      animFrame = requestAnimationFrame(render);
      if (document.hidden || !inViewport || width <= 0 || height <= 0) {
        prevTime = now;
        return;
      }

      const dt = Math.min(Math.max((now - prevTime) / 1000, 0.001), 0.05);
      prevTime = now;
      const frameScale = dt * 60;

      ctx.clearRect(0, 0, width, height);

      const repulseRadius = width < 640 ? 90 : 125;
      const repulseRadiusSq = repulseRadius * repulseRadius;
      const blastElapsed = (now - pointer.blastWaveTime) / 1000;
      const tSec = now * 0.0018;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < repulseRadiusSq && dSq > 0.01) {
            const d = Math.sqrt(dSq);
            const force = ((repulseRadius - d) / repulseRadius) * 2.1 * frameScale;
            const nx = dx / d;
            const ny = dy / d;
            // Radial magnetic repulsion + tangential vortex swirl
            p.vx += (nx * 1.15 - ny * 0.48) * force;
            p.vy += (ny * 1.15 + nx * 0.48) * force;
            p.energy = Math.min(1, p.energy + 0.14 * frameScale);
          }
        }

        // Elastic spring back to glyph home coordinates
        const homeDx = p.ox - p.x;
        const homeDy = p.oy - p.y;
        p.vx += homeDx * 0.085 * frameScale;
        p.vy += homeDy * 0.085 * frameScale;

        const damp = Math.pow(0.84, frameScale);
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx * frameScale;
        p.y += p.vy * frameScale;
        p.energy *= Math.pow(0.92, frameScale);

        // Gentle traveling color pulse across glyphs on click blast
        let waveBoost = 0;
        if (blastElapsed >= 0 && blastElapsed < 1.1) {
          const distFromBlast = Math.abs(p.ox - pointer.blastX);
          const waveFront = blastElapsed * 900;
          if (Math.abs(distFromBlast - waveFront) < 75) {
            waveBoost = 1 - Math.abs(distFromBlast - waveFront) / 75;
          }
        }

        const shimmer = 0.82 + 0.18 * Math.sin(tSec + p.phase);
        const excitement = Math.min(1, p.energy + waveBoost * 0.85);

        const r = Math.min(255, Math.round(p.baseR + excitement * (125 - p.baseR) * 0.65));
        const g = Math.min(255, Math.round(p.baseG + excitement * (211 - p.baseG) * 0.72));
        const b = Math.min(255, Math.round(p.baseB + excitement * (252 - p.baseB) * 0.65));
        const alpha = Math.min(1, shimmer * 0.88 + excitement * 0.35);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.48 + excitement * 0.32), 0, Math.PI * 2);
        ctx.fill();
      }

      // Render click/tap expanding ice-cyan & chrome-silver shockwave rings
      for (let i = blasts.length - 1; i >= 0; i--) {
        const b = blasts[i];
        b.radius += dt * 420;
        b.alpha = Math.max(0, 1 - b.radius / b.maxRadius);
        if (b.alpha <= 0.02 || b.radius >= b.maxRadius) {
          blasts.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(56, 189, 248, ${(b.alpha * 0.65).toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(226, 232, 240, ${(b.alpha * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius * 0.68, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(animFrame);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("dragon-breath-impulse", onDragonBreath);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-label="FAIZ.SYS"
        className="relative z-10 flex items-center justify-center font-display text-[clamp(3.2rem,17vw,12rem)] font-extrabold tracking-[-0.04em] leading-[0.86] text-slate-200 select-none"
      >
        <span>FAIZ</span>
        <span className="text-sky-400">.</span>
        <span className="bg-gradient-to-r from-sky-400 via-sky-200 to-slate-300 bg-clip-text text-transparent">
          SYS
        </span>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      aria-label="FAIZ.SYS"
      className="relative z-10 w-full min-h-[140px] sm:min-h-[190px] md:min-h-[240px] select-none touch-pan-y cursor-crosshair"
    >
      <canvas
        ref={canvasRef}
        data-testid="interactive-wordmark-canvas"
        aria-label="FAIZ.SYS"
        className="w-full h-full block"
      />
    </div>
  );
}
