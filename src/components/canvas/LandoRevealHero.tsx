"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  maxAlpha: number;
}

interface LandoRevealHeroProps {
  identity?: PortfolioData["identity"];
  assets?: {
    heroBg: string;
    xRayPortrait: string;
  };
}

type HeroInteractionMode = "playground" | "explore";

// Normalized facial & cranial landmarks derived from untouched 1086x1448 /tp.png
const PORTRAIT_LANDMARKS = {
  crownY: 0.086,
  templeY: 0.242,
  templeLeftX: 0.273,
  templeRightX: 0.715,
  eyeY: 0.318,
  centerX: 0.494,
  jawY: 0.449,
  jawLeftX: 0.367,
  jawRightX: 0.622,
  collarY: 0.518,
};

export function LandoRevealHero({
  identity: customIdentity,
  assets,
}: LandoRevealHeroProps) {
  const identity = customIdentity || PORTFOLIO_DATA.identity;
  const { locale } = useLanguage();

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [heroMode, setHeroMode] = useState<HeroInteractionMode>("playground");
  const heroModeRef = useRef<HeroInteractionMode>("playground");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [reducedRevealOpen, setReducedRevealOpen] = useState(false);
  const [isStageActive, setIsStageActive] = useState(false);

  const portraitSrc = assets?.xRayPortrait || "/tp.png";
  const tpImgRef = useRef<HTMLImageElement | null>(null);
  const pointsRef = useRef<TrailPoint[]>([]);

  const pointerStateRef = useRef<{
    activePointerId: number | null;
    lastX: number;
    lastY: number;
    hasLast: boolean;
    emaSpeed: number;
    lastEventTime: number;
    interacted: boolean;
  }>({
    activePointerId: null,
    lastX: 0,
    lastY: 0,
    hasLast: false,
    emaSpeed: 0,
    lastEventTime: 0,
    interacted: false,
  });

  useEffect(() => {
    heroModeRef.current = heroMode;
  }, [heroMode]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // Subtle entrance motion cleanly separated from the portrait face
  useEffect(() => {
    if (prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Preload untouched transparency portrait
  useEffect(() => {
    const img = new window.Image();
    img.src = portraitSrc;
    tpImgRef.current = img;
  }, [portraitSrc]);

  const stampPoint = useCallback((x: number, y: number, speedPxPerSec: number, stageW: number) => {
    const isNarrow = stageW < 420;
    const baseRadius = isNarrow ? 54 : 84;
    // Pressure-inspired smooth velocity modulation without requiring hardware pressure sensor
    const speedFactor = Math.min(speedPxPerSec / 1400, 1);
    const radius = baseRadius * (0.9 + speedFactor * 0.42);

    if (pointsRef.current.length >= 68) {
      pointsRef.current.shift();
    }

    pointsRef.current.push({
      x,
      y,
      radius,
      alpha: 1,
      maxAlpha: 1,
    });
  }, []);

  const addInterpolatedStroke = useCallback(
    (x: number, y: number, now: number, stageW: number) => {
      const st = pointerStateRef.current;
      const dtSec = st.lastEventTime > 0 ? Math.max((now - st.lastEventTime) / 1000, 0.002) : 0.016;
      st.lastEventTime = now;

      if (!st.hasLast) {
        st.lastX = x;
        st.lastY = y;
        st.hasLast = true;
        st.interacted = true;
        stampPoint(x, y, 0, stageW);
        return;
      }

      const dx = x - st.lastX;
      const dy = y - st.lastY;
      const dist = Math.hypot(dx, dy);
      const instantSpeed = Math.min(dist / dtSec, 3200);
      st.emaSpeed = st.emaSpeed * 0.72 + instantSpeed * 0.28;

      const stepSize = stageW < 420 ? 11 : 15;
      const steps = Math.min(Math.max(1, Math.floor(dist / stepSize)), 16);

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        stampPoint(st.lastX + dx * t, st.lastY + dy * t, st.emaSpeed, stageW);
      }

      st.lastX = x;
      st.lastY = y;
      st.interacted = true;
    },
    [stampPoint]
  );

  // Main restored 208b5aa canvas loop upgraded with delta-time normalized decay & adaptive DPR
  useEffect(() => {
    if (prefersReducedMotion) return;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    let width = 0;
    let height = 0;
    let maxAllowedDpr = 1.5;
    let dpr = 1;
    let animId = 0;
    let inViewport = true;
    let slowFrameCount = 0;

    const applySize = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, maxAllowedDpr);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    applySize();

    const resizeObserver = new ResizeObserver(() => {
      applySize();
    });
    resizeObserver.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(stage);

    const getLocalCoords = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
        w: rect.width || width,
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      // Multi-touch guard: allow pinch/browser gestures when 2+ pointers down or in explore touch mode
      if (!e.isPrimary) {
        pointerStateRef.current.activePointerId = null;
        pointerStateRef.current.hasLast = false;
        return;
      }
      if (e.pointerType === "touch" && heroModeRef.current === "explore") {
        return;
      }

      pointerStateRef.current.activePointerId = e.pointerId;
      pointerStateRef.current.hasLast = false;
      setIsStageActive(true);

      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if synthetic event cannot capture
      }

      const { x, y, w } = getLocalCoords(e.clientX, e.clientY);
      addInterpolatedStroke(x, y, performance.now(), w);
    };

    const onPointerMove = (e: PointerEvent) => {
      // On desktop mouse, hover moves brush seamlessly; on touch, obey Playground vs Explore
      if (e.pointerType === "touch") {
        if (heroModeRef.current === "explore") return;
        if (
          pointerStateRef.current.activePointerId !== null &&
          e.pointerId !== pointerStateRef.current.activePointerId
        ) {
          return;
        }
      }

      setIsStageActive(true);
      const { x, y, w } = getLocalCoords(e.clientX, e.clientY);
      addInterpolatedStroke(x, y, performance.now(), w);
    };

    const endPointer = (e: PointerEvent) => {
      if (pointerStateRef.current.activePointerId === e.pointerId) {
        pointerStateRef.current.activePointerId = null;
      }
      pointerStateRef.current.hasLast = false;
      if (e.pointerType === "touch") {
        setIsStageActive(false);
      }
      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointerStateRef.current.hasLast = false;
        setIsStageActive(false);
      }
    };

    stage.addEventListener("pointerdown", onPointerDown, { passive: true });
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerup", endPointer, { passive: true });
    stage.addEventListener("pointercancel", endPointer, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let prevTime = performance.now();
    const mountTime = prevTime;
    let ambientPhase = 0;

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (document.hidden || !inViewport || width <= 0 || height <= 0) {
        prevTime = now;
        return;
      }

      const rawDtMs = now - prevTime;
      prevTime = now;
      const dt = Math.min(Math.max(rawDtMs / 1000, 0.001), 0.05);

      // Adaptive quality: downscale DPR to 1.0 if consecutive slow frames occur
      if (rawDtMs > 24 && maxAllowedDpr > 1.0) {
        slowFrameCount++;
        if (slowFrameCount >= 8) {
          maxAllowedDpr = 1.0;
          applySize();
          slowFrameCount = 0;
        }
      } else {
        slowFrameCount = 0;
      }

      // Gentle breathing preview sweep before first pointer interaction (first 3.2s only)
      if (!pointerStateRef.current.interacted && now - mountTime < 3200) {
        ambientPhase += dt * 2.1;
        const cx = width * 0.5 + Math.cos(ambientPhase) * (width * 0.14);
        const cy = height * PORTRAIT_LANDMARKS.eyeY + Math.sin(ambientPhase * 1.4) * (height * 0.08);
        stampPoint(cx, cy, 420, width);
      }

      maskCtx.clearRect(0, 0, width, height);

      // Frame-rate-independent decay normalized to ~0.75s half/fade window (parity at 60Hz & 120Hz)
      const alphaFactor = Math.pow(0.05, dt / 0.78);
      const radiusFactor = Math.pow(0.54, dt);

      for (let i = pointsRef.current.length - 1; i >= 0; i--) {
        const pt = pointsRef.current[i];
        pt.alpha *= alphaFactor;
        pt.radius *= radiusFactor;

        if (pt.alpha <= 0.015 || pt.radius <= 6) {
          pointsRef.current.splice(i, 1);
          continue;
        }

        const grad = maskCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${pt.alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(255, 255, 255, ${(pt.alpha * 0.68).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        maskCtx.fill();
      }

      ctx.clearRect(0, 0, width, height);
      if (pointsRef.current.length === 0) return;

      ctx.save();

      // Chiaroscuro X-Ray Chassis & Precision Helmet Schematic Underlay
      ctx.fillStyle = "#16181D";
      ctx.fillRect(0, 0, width, height);

      // Subtle calibration grid in Titanium hairline
      ctx.strokeStyle = "rgba(166, 175, 185, 0.11)";
      ctx.lineWidth = 0.75;
      const gridStep = width < 420 ? 28 : 36;
      for (let gx = 0; gx < width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Compute exact image draw rectangle matching object-contain bottom-aligned portrait
      const tpImg = tpImgRef.current;
      let drawX = 0;
      let drawY = 0;
      let drawW = width;
      let drawH = height;

      if (tpImg && tpImg.complete && tpImg.naturalWidth > 0) {
        const aspect = tpImg.naturalWidth / tpImg.naturalHeight;
        drawH = height;
        drawW = drawH * aspect;
        if (drawW > width) {
          drawW = width;
          drawH = drawW / aspect;
        }
        drawX = (width - drawW) * 0.5;
        drawY = height - drawH;

        ctx.save();
        ctx.filter = "grayscale(100%) contrast(1.28) brightness(0.74)";
        ctx.globalAlpha = 0.88;
        ctx.drawImage(tpImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      // Optical Helmet Registration Schematic aligned to real portrait landmarks
      const headCx = drawX + drawW * PORTRAIT_LANDMARKS.centerX;
      const eyeY = drawY + drawH * PORTRAIT_LANDMARKS.eyeY;
      const crownY = drawY + drawH * PORTRAIT_LANDMARKS.crownY;
      const jawY = drawY + drawH * PORTRAIT_LANDMARKS.jawY;
      const collarY = drawY + drawH * PORTRAIT_LANDMARKS.collarY;
      const templeW = drawW * (PORTRAIT_LANDMARKS.templeRightX - PORTRAIT_LANDMARKS.templeLeftX);
      const shellRx = templeW * 0.64;
      const shellRy = (jawY - crownY) * 0.56;
      const shellCy = (crownY + jawY) * 0.49;

      // Subtle Crimson visor field around eye-line
      const visorGrad = ctx.createRadialGradient(
        headCx,
        eyeY,
        shellRx * 0.1,
        headCx,
        eyeY,
        shellRx * 1.15
      );
      visorGrad.addColorStop(0, "rgba(199, 46, 54, 0.24)");
      visorGrad.addColorStop(0.65, "rgba(38, 40, 45, 0.22)");
      visorGrad.addColorStop(1, "rgba(16, 17, 20, 0)");
      ctx.fillStyle = visorGrad;
      ctx.fillRect(drawX, crownY - 24, drawW, collarY - crownY + 48);

      // Outer cranial shell contour
      ctx.strokeStyle = "rgba(222, 221, 213, 0.62)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.ellipse(headCx, shellCy, shellRx, shellRy, 0, Math.PI * 0.92, Math.PI * 2.08);
      ctx.stroke();

      // Visor aperture band across eyes
      const visorTop = eyeY - drawH * 0.045;
      const visorBot = eyeY + drawH * 0.048;
      ctx.strokeStyle = "#C72E36";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(headCx - shellRx * 0.88, eyeY);
      ctx.lineTo(headCx - shellRx * 0.65, visorTop);
      ctx.lineTo(headCx + shellRx * 0.65, visorTop);
      ctx.lineTo(headCx + shellRx * 0.88, eyeY);
      ctx.lineTo(headCx + shellRx * 0.62, visorBot);
      ctx.lineTo(headCx - shellRx * 0.62, visorBot);
      ctx.closePath();
      ctx.stroke();

      // Jaw & collar kinematic hinge guides
      ctx.strokeStyle = "rgba(166, 175, 185, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(headCx - shellRx * 0.88, eyeY);
      ctx.lineTo(drawX + drawW * PORTRAIT_LANDMARKS.jawLeftX, jawY);
      ctx.lineTo(headCx, collarY);
      ctx.lineTo(drawX + drawW * PORTRAIT_LANDMARKS.jawRightX, jawY);
      ctx.lineTo(headCx + shellRx * 0.88, eyeY);
      ctx.stroke();

      // Reticle crosshairs at eye axis
      ctx.strokeStyle = "rgba(224, 77, 85, 0.72)";
      ctx.beginPath();
      ctx.moveTo(headCx - shellRx * 1.12, eyeY);
      ctx.lineTo(headCx - shellRx * 0.92, eyeY);
      ctx.moveTo(headCx + shellRx * 0.92, eyeY);
      ctx.lineTo(headCx + shellRx * 1.12, eyeY);
      ctx.moveTo(headCx, crownY - 14);
      ctx.lineTo(headCx, crownY + 10);
      ctx.stroke();

      // Compact non-overlapping calibration readout near collar base
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(222, 221, 213, 0.78)";
      ctx.textAlign = "center";
      ctx.fillText(
        "SCHEMATIC LAYER // HUMAN <-> MACHINE",
        headCx,
        Math.min(height - 16, collarY + drawH * 0.14)
      );

      // Apply fluid decaying reveal brush mask
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      io.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endPointer);
      stage.removeEventListener("pointercancel", endPointer);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [addInterpolatedStroke, prefersReducedMotion, stampPoint]);

  const handleExploreClick = () => {
    window.dispatchEvent(new CustomEvent("portfolio-scroll-to", { detail: "#manifesto" }));
  };

  const handleKeyToggleReveal = () => {
    if (prefersReducedMotion) {
      setReducedRevealOpen((prev) => !prev);
      return;
    }
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    stampPoint(
      rect.width * PORTRAIT_LANDMARKS.centerX,
      rect.height * PORTRAIT_LANDMARKS.eyeY,
      700,
      rect.width
    );
  };

  const isId = locale === "id";
  const stageTouchClass = heroMode === "playground" ? "touch-none" : "touch-pan-y";

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero Interactive Stage"
      className="relative w-full min-h-[100dvh] lg:min-h-[100svh] bg-[#101114] text-[#DEDDD5] border-b border-[rgba(166,175,185,0.16)] flex flex-col justify-between overflow-x-clip pt-16 sm:pt-20 pb-[max(0.85rem,env(safe-area-inset-bottom))]"
    >
      {/* Chiaroscuro ambient studio spotlight — darkroom warmth centered behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(38, 40, 45, 0.92) 0%, rgba(22, 24, 29, 0.56) 36%, rgba(16, 17, 20, 1) 74%)",
        }}
      />

      {/* Mobile Compact Header Above Portrait (Zero face overlap) */}
      <div className="relative z-20 lg:hidden px-4 sm:px-6 pt-2 pb-1.5 flex items-baseline justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E04D55]">
            {identity.handle}
          </p>
          <h1 className="font-sans text-[1.45rem] sm:text-3xl font-bold tracking-[-0.025em] leading-[1.15] text-[#DEDDD5] mt-0.5">
            {identity.name}
          </h1>
        </div>
        <span className="font-mono text-[10px] text-[#A6AFB9] shrink-0 text-right">
          {identity.location}
        </span>
      </div>

      {/* Main Desktop 3-Column Chiaroscuro Composition / Mobile Centered Portrait Stage */}
      <div className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6">
        {/* Desktop Left Column: Identity & Thesis */}
        <div className="hidden lg:flex lg:col-span-4 flex-col justify-center space-y-5 pr-4">
          <div className="hero-stagger flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6AFB9]">
            <span className="inline-block w-2 h-2 bg-[#C72E36]" />
            <span>00 // HUMAN / MACHINE</span>
          </div>

          <h1 className="hero-stagger font-sans text-4xl xl:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#DEDDD5]">
            {identity.name}
          </h1>

          <p className="hero-stagger text-[15px] xl:text-base leading-[1.6] text-[#A6AFB9] max-w-sm">
            {isId
              ? "Siswa TKJ kelas 12 yang ngerakit sistem jaringan, server Minecraft 20.0 TPS, agent AI, sama telemetry market secara penuh dari hulu ke hilir."
              : "Grade 12 TKJ systems builder architecting network tunnels, 20.0 TPS Minecraft infrastructure, AI agents, and quantitative telemetry."}
          </p>

          <div className="hero-stagger pt-2 flex items-center gap-4">
            <button
              type="button"
              onClick={handleExploreClick}
              className="min-h-[48px] px-6 py-3 bg-[#DEDDD5] text-[#101114] font-sans text-sm font-bold tracking-[-0.01em] hover:bg-[#C72E36] hover:text-[#DEDDD5] transition-colors cursor-pointer"
            >
              {isId ? "Jelajahi Karya ↓" : "Explore Work ↓"}
            </button>
            <button
              type="button"
              onClick={handleKeyToggleReveal}
              className="min-h-[48px] px-4 py-3 border border-[rgba(166,175,185,0.28)] text-xs font-mono text-[#DEDDD5] hover:border-[#E04D55] transition-colors cursor-pointer"
            >
              {prefersReducedMotion
                ? reducedRevealOpen
                  ? "Hide Schematic"
                  : "Toggle Schematic"
                : "Pulse X-Ray"}
            </button>
          </div>
        </div>

        {/* Center Unobstructed Portrait Stage */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center w-full h-full">
          <div
            ref={stageRef}
            data-testid="hero-xray-stage"
            data-hero-mode={heroMode}
            tabIndex={0}
            role="application"
            aria-label={
              isId
                ? "Kanvas interaktif X-Ray potret. Geser kursor atau jari di atas foto untuk melihat lapisan skematik."
                : "Interactive portrait X-Ray canvas. Move pointer or drag across portrait to reveal schematic layer."
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleKeyToggleReveal();
              }
            }}
            className={`relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[440px] aspect-[3/4] max-h-[54dvh] sm:max-h-[60dvh] lg:max-h-[76svh] mx-auto select-none overflow-hidden cursor-crosshair ${stageTouchClass}`}
          >
            {/* Soft Chiaroscuro pedestal glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-0 h-3/4 rounded-full blur-3xl opacity-35"
              style={{
                background:
                  "radial-gradient(circle, rgba(166,175,185,0.22) 0%, rgba(16,17,20,0) 72%)",
              }}
            />

            {/* Untouched original cutout portrait */}
            <img
              src={portraitSrc}
              alt={identity.name}
              draggable={false}
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
            />

            {/* Reduced motion static split aperture fallback */}
            {prefersReducedMotion && reducedRevealOpen && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#16181D]/90 border-l border-[#E04D55]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              >
                <img
                  src={portraitSrc}
                  alt=""
                  draggable={false}
                  className="w-full h-full object-contain object-bottom grayscale contrast-125 brightness-75 opacity-85"
                />
                <span className="absolute bottom-4 right-4 font-mono text-[10px] text-[#E04D55]">
                  REDUCED MOTION // SPLIT SCHEMATIC
                </span>
              </div>
            )}

            {/* Fluid 208b5aa restored reveal canvas */}
            {!prefersReducedMotion && (
              <canvas
                ref={canvasRef}
                data-testid="hero-xray-canvas"
                className="pointer-events-none absolute inset-0 w-full h-full z-10"
              />
            )}

            {/* Subtle optical corner ticks framing portrait without touching face */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-2 left-2 w-3 h-3 border-t border-l transition-colors ${
                isStageActive ? "border-[#E04D55]" : "border-[rgba(166,175,185,0.3)]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-2 right-2 w-3 h-3 border-t border-r transition-colors ${
                isStageActive ? "border-[#E04D55]" : "border-[rgba(166,175,185,0.3)]"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-2 font-mono text-[9px] tracking-[0.16em] text-[#A6AFB9]/75 uppercase"
            >
              {heroMode === "playground" ? "X-RAY STAGE" : "SCROLL STAGE"}
            </span>
          </div>
        </div>

        {/* Desktop Right Column: Architectural Specs & Interaction Guide */}
        <div className="hidden lg:flex lg:col-span-4 flex-col justify-center items-end text-right space-y-6 pl-4">
          <div className="hero-stagger space-y-1.5 border-r-2 border-[#C72E36] pr-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6AFB9]">
              {isId ? "BASIS OPERASIONAL" : "OPERATING BASE"}
            </div>
            <div className="font-sans text-lg font-medium text-[#DEDDD5]">
              {identity.location}
            </div>
            <div className="font-mono text-xs text-[#A6AFB9] tabular-mono">
              {identity.education.institution} · {identity.education.fieldCode}
            </div>
          </div>

          <div className="hero-stagger grid grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-[rgba(166,175,185,0.16)] w-full max-w-[290px] text-left">
            <div>
              <div className="font-mono text-[10px] text-[#A6AFB9] uppercase">THROUGHPUT</div>
              <div className="font-mono text-sm text-[#DEDDD5] tabular-mono mt-0.5">20.0 TPS</div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#A6AFB9] uppercase">STAGE</div>
              <div className="font-mono text-sm text-[#E04D55] tabular-mono mt-0.5">
                {prefersReducedMotion ? "STATIC" : "X-RAY ON"}
              </div>
            </div>
          </div>

          <p className="hero-stagger font-mono text-[11px] leading-relaxed text-[#A6AFB9] max-w-[260px]">
            {isId
              ? "Arahin kursor ke potret di tengah buat ngelihat lapisan skematik helmet & struktur X-Ray."
              : "Sweep your pointer across the centered portrait to inspect the optical helmet schematic."}
          </p>
        </div>
      </div>

      {/* Dedicated Mobile Safe-Area Scroll & Mode Dock + Desktop Bottom Cue */}
      <div
        data-testid="hero-mobile-dock"
        className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 touch-pan-y"
      >
        {/* Mobile Controls (Touch-locked Playground vs Explore + Big Explore CTA) */}
        <div className="lg:hidden flex flex-col gap-2">
          <div className="flex items-stretch gap-2">
            {/* Segmented Mode Toggle */}
            <div
              role="group"
              aria-label="Interaction Mode"
              className="flex items-center border border-[rgba(166,175,185,0.22)] bg-[#181A1F] p-0.5 shrink-0"
            >
              <button
                type="button"
                data-testid="mode-playground-btn"
                onClick={() => setHeroMode("playground")}
                aria-pressed={heroMode === "playground"}
                className={`min-h-[44px] px-3 text-[11px] font-mono transition-colors cursor-pointer ${
                  heroMode === "playground"
                    ? "bg-[#C72E36] text-[#DEDDD5]"
                    : "text-[#A6AFB9] hover:text-[#DEDDD5]"
                }`}
              >
                Play X-Ray
              </button>
              <button
                type="button"
                data-testid="mode-explore-btn"
                onClick={() => setHeroMode("explore")}
                aria-pressed={heroMode === "explore"}
                className={`min-h-[44px] px-3 text-[11px] font-mono transition-colors cursor-pointer ${
                  heroMode === "explore"
                    ? "bg-[#DEDDD5] text-[#101114]"
                    : "text-[#A6AFB9] hover:text-[#DEDDD5]"
                }`}
              >
                Scroll
              </button>
            </div>

            {/* Dedicated Explore CTA (>=48px) */}
            <button
              type="button"
              data-testid="hero-explore-btn"
              onClick={handleExploreClick}
              className="flex-1 min-h-[48px] px-4 bg-[#DEDDD5] text-[#101114] font-sans text-sm font-bold tracking-[-0.01em] flex items-center justify-center gap-2 active:bg-[#C72E36] active:text-[#DEDDD5] transition-colors cursor-pointer"
            >
              <span>{isId ? "Explore Karya" : "Explore"}</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>

          {/* Dedicated bottom swipe-to-scroll buffer zone so mobile user is never trapped */}
          <div className="flex items-center justify-center gap-2 py-1 text-[10px] font-mono text-[#A6AFB9] touch-pan-y select-none">
            <span className="inline-block w-8 h-[2px] bg-[#A6AFB9]/45" />
            <span>
              {heroMode === "playground"
                ? isId
                  ? "Foto terkunci X-Ray · Tap Explore untuk ke bawah"
                  : "Portrait X-Ray locked · Tap Explore below"
                : isId
                ? "Mode scroll aktif — geser bebas ke bawah"
                : "Scroll mode active — swipe anywhere"}
            </span>
          </div>
        </div>

        {/* Desktop Minimal Scroll Status Strip */}
        <div className="hidden lg:flex items-center justify-between pt-3 border-t border-[rgba(166,175,185,0.14)] font-mono text-[11px] text-[#A6AFB9]">
          <span className="tabular-mono">00 // CHIAROSCURO STAGE</span>
          <button
            type="button"
            onClick={handleExploreClick}
            className="text-[#DEDDD5] hover:text-[#E04D55] transition-colors py-1 px-2 cursor-pointer"
          >
            {isId ? "SCROLL KE MANIFESTO ↓" : "SCROLL TO MANIFESTO ↓"}
          </button>
        </div>
      </div>
    </section>
  );
}
