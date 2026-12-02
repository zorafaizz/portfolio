"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { BrandMark } from "@/components/icons/BrandMark";
import { ConsolePromptIcon, SignalPulseIcon } from "@/components/icons/CustomIcons";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useLanguage } from "@/lib/i18n";

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface LandoRevealHeroProps {
  identity?: PortfolioData["identity"];
  assets?: {
    heroBg: string;
    xRayPortrait: string;
  };
}

type HeroInteractionMode = "playground" | "explore";

export function LandoRevealHero({ identity: customIdentity, assets }: LandoRevealHeroProps) {
  const identity = customIdentity || PORTFOLIO_DATA.identity;
  const { locale } = useLanguage();
  const heroBgSrc = assets?.heroBg || "/bg.jpg";
  const xRayPortraitSrc = assets?.xRayPortrait || "/tp.png";
  const nameParts = identity.name.trim().split(/\s+/);
  const firstLineName = nameParts.slice(0, 2).join(" ").toUpperCase();
  const secondLineName = nameParts.slice(2).join(" ").toUpperCase();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  const [heroMode, setHeroMode] = useState<HeroInteractionMode>("playground");
  const heroModeRef = useRef<HeroInteractionMode>("playground");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [reducedRevealOpen, setReducedRevealOpen] = useState(false);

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

  const tpImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    heroModeRef.current = heroMode;
  }, [heroMode]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Crisp subtle entrance polish respecting prefers-reduced-motion
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const tpImg = new window.Image();
    tpImg.src = xRayPortraitSrc;
    tpImgRef.current = tpImg;
  }, [xRayPortraitSrc]);

  const stampPoint = useCallback((x: number, y: number, speedPxPerSec: number, stageW: number) => {
    const baseRadius = stageW < 768 ? 56 : 86;
    const speedBoost = Math.min(speedPxPerSec / 1400, 1);
    const dynamicRadius = Math.min(baseRadius * (0.95 + speedBoost * 0.55), 220);

    if (pointsRef.current.length >= 64) {
      pointsRef.current.shift();
    }

    pointsRef.current.push({
      x,
      y,
      radius: dynamicRadius,
      alpha: 1.0,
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

      const stepSize = stageW < 768 ? 11 : 15;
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

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const headline = headlineRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    let animFrame = 0;
    let width = 0;
    let height = 0;
    let maxAllowedDpr = 1.5;
    let dpr = 1;
    let inViewport = true;
    let slowFrameCount = 0;

    const applySize = () => {
      const rect = container.getBoundingClientRect();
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

    const ro = new ResizeObserver(applySize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const updateHeadlineTilt = (clientX: number, clientY: number) => {
      if (!headline || width <= 768) return;
      const cX = width / 2;
      const cY = height / 2;
      const rotY = ((clientX - cX) / cX) * 7.5;
      const rotX = ((clientY - cY) / cY) * -5.5;
      headline.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(12px)`;
    };

    const getLocalCoords = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
        w: rect.width || width,
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      // Never steal taps from buttons or the floating dock
      if ((e.target as HTMLElement | null)?.closest('button, a, [data-testid="hero-mobile-dock"]')) {
        return;
      }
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

      try {
        container.setPointerCapture(e.pointerId);
      } catch {}

      const { x, y, w } = getLocalCoords(e.clientX, e.clientY);
      addInterpolatedStroke(x, y, performance.now(), w);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        if (heroModeRef.current === "explore") return;
        if (
          pointerStateRef.current.activePointerId !== null &&
          e.pointerId !== pointerStateRef.current.activePointerId
        ) {
          return;
        }
      }

      const { x, y, w } = getLocalCoords(e.clientX, e.clientY);
      addInterpolatedStroke(x, y, performance.now(), w);
      if (e.pointerType === "mouse") {
        updateHeadlineTilt(x, y);
      }
    };

    const endPointer = (e: PointerEvent) => {
      if (pointerStateRef.current.activePointerId === e.pointerId) {
        pointerStateRef.current.activePointerId = null;
      }
      pointerStateRef.current.hasLast = false;
      try {
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      } catch {}
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointerStateRef.current.hasLast = false;
        if (headline) {
          headline.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
        }
      }
    };

    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerup", endPointer, { passive: true });
    container.addEventListener("pointercancel", endPointer, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let ambientAngle = 0;
    let prevTime = performance.now();
    const startTime = prevTime;

    const render = (time: number) => {
      animFrame = requestAnimationFrame(render);
      if (document.hidden || !inViewport || width <= 0 || height <= 0) {
        prevTime = time;
        return;
      }

      const rawDtMs = time - prevTime;
      prevTime = time;
      const dt = Math.min(Math.max(rawDtMs / 1000, 0.001), 0.05);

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

      if (!pointerStateRef.current.interacted && time - startTime < 3000) {
        ambientAngle += dt * 2.4;
        const ambX = width * 0.5 + Math.cos(ambientAngle) * (width * 0.22);
        const ambY = height * 0.45 + Math.sin(ambientAngle * 1.5) * (height * 0.15);
        stampPoint(ambX, ambY, 450, width);
      }

      if (pointsRef.current.length === 0) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      maskCtx.clearRect(0, 0, width, height);

      // Frame-rate-independent decay (~60Hz & ~120Hz parity)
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
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${(pt.alpha * 0.7).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        maskCtx.fill();
      }

      ctx.clearRect(0, 0, width, height);
      if (pointsRef.current.length === 0) return;

      ctx.save();
      ctx.fillStyle = "#0c1117";
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(228, 228, 231, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      const tpImg = tpImgRef.current;
      if (tpImg && tpImg.complete && tpImg.naturalWidth > 0) {
        const aspect = tpImg.naturalWidth / tpImg.naturalHeight;
        let drawH = height * 0.95;
        let drawW = drawH * aspect;
        if (drawW > width * 0.8) {
          drawW = width * 0.8;
          drawH = drawW / aspect;
        }
        const drawX = (width - drawW) * 0.5;
        const drawY = height - drawH;

        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(tpImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrame);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", endPointer);
      container.removeEventListener("pointercancel", endPointer);
      container.removeEventListener("pointerleave", onPointerLeave);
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
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    stampPoint(rect.width * 0.5, rect.height * 0.45, 700, rect.width);
  };

  const isId = locale === "id";
  const touchClass = heroMode === "playground" ? "touch-none" : "touch-pan-y";

  return (
    <div
      ref={containerRef}
      data-testid="hero-xray-stage"
      data-hero-mode={heroMode}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleKeyToggleReveal();
        }
      }}
      className={`relative w-full min-h-[100dvh] lg:min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#09090b] select-none ${touchClass}`}
    >
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 filter grayscale contrast-125 mix-blend-luminosity">
          <Image
            src={heroBgSrc}
            alt="Hardware and Architecture Silhouette"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-[#09090b]/80" />

        <div className="absolute w-[600px] h-[600px] rounded-full border border-white/[0.05] pointer-events-none flex items-center justify-center">
          <div className="w-[450px] h-[450px] rounded-full border border-white/[0.04] border-dashed" />
          <div className="w-[280px] h-[280px] rounded-full border border-white/[0.06]" />
        </div>
      </div>

      {/* Reduced motion static split schematic fallback */}
      {prefersReducedMotion && reducedRevealOpen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-15 bg-[#0c1117]/90 flex justify-center items-end"
          style={{ clipPath: "inset(0 0 0 50%)" }}
        >
          <img
            src={xRayPortraitSrc}
            alt=""
            draggable={false}
            className="h-[88%] w-auto object-contain object-bottom opacity-85"
          />
          <span className="font-mono text-xs text-emerald-400 absolute bottom-24 right-6">
            REDUCED MOTION // SPLIT SCHEMATIC
          </span>
        </div>
      )}

      {/* Hero Top Status Strip */}
      <div className="hero-stagger relative z-10 w-full px-6 pt-24 pb-2 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-2.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 animate-pulse" />
            ONLINE
          </span>
          <span className="text-zinc-400">
            <ScrambleText text={identity.education.fieldCode} />
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-zinc-400">
          <div className="flex items-center space-x-1.5">
            <SignalPulseIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>TPS <strong className="text-zinc-200">{identity.telemetry.currentTPS}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Kinetic Typography Display */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 sm:py-10 flex flex-col justify-center flex-grow">
        <div className="max-w-4xl space-y-5">
          <div className="hero-stagger inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono tracking-wider uppercase text-zinc-400 border border-white/[0.08] px-3 py-1 rounded bg-zinc-900/60 backdrop-blur-sm">
            <ConsolePromptIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>{identity.education.status}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200 font-medium">{identity.education.major}</span>
            {identity.education.institution && (
              <>
                <span className="text-zinc-600">@</span>
                <span className="text-emerald-400 font-medium">{identity.education.institution}</span>
              </>
            )}
          </div>

          <h1
            ref={headlineRef}
            style={{
              transition: "transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1)",
              transformStyle: "preserve-3d",
            }}
            className="hero-stagger text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-zinc-100 leading-[0.92] select-none will-change-transform"
          >
            {firstLineName || "SULTAN FAIZ"}
            {secondLineName && (
              <>
                <br />
                <span className="text-zinc-400 font-normal">{secondLineName}</span>
              </>
            )}
          </h1>

          <p className="hero-stagger text-sm sm:text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed font-normal">
            {identity.positioningStatement}
          </p>
        </div>
      </div>

      {/* Bottom Bar & Touch Mode / Explore Controls */}
      <div
        data-testid="hero-mobile-dock"
        className="hero-stagger relative z-30 w-full bg-gradient-to-t from-[#09090b] via-[#09090b]/85 to-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))] touch-pan-y"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase text-zinc-400">
          <div className="hidden sm:flex items-center gap-3 tracking-[0.2em]">
            <BrandMark className="w-3.5 h-3.5 text-zinc-300" />
            <span>{identity.handle}</span>
            <span className="text-zinc-600">//</span>
            <span>{identity.location}</span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
            {/* Mobile Play X-Ray vs Scroll Mode Switcher */}
            <div
              role="group"
              aria-label="Hero Interaction Mode"
              className="lg:hidden flex items-center rounded-lg border border-white/[0.1] bg-zinc-900/90 p-0.5 text-[11px]"
            >
              <button
                type="button"
                data-testid="mode-playground-btn"
                onClick={() => setHeroMode("playground")}
                aria-pressed={heroMode === "playground"}
                className={`min-h-[38px] px-3 rounded-md font-semibold transition-colors cursor-pointer ${
                  heroMode === "playground"
                    ? "bg-emerald-500 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Play X-Ray
              </button>
              <button
                type="button"
                data-testid="mode-explore-btn"
                onClick={() => setHeroMode("explore")}
                aria-pressed={heroMode === "explore"}
                className={`min-h-[38px] px-3 rounded-md font-semibold transition-colors cursor-pointer ${
                  heroMode === "explore"
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Scroll
              </button>
            </div>

            {prefersReducedMotion && (
              <MagneticButton
                variant="ghost"
                onClick={handleKeyToggleReveal}
                className="hidden sm:inline-flex"
              >
                {reducedRevealOpen ? "Hide Schematic" : "Toggle Schematic"}
              </MagneticButton>
            )}

            <MagneticButton
              variant="emerald"
              testId="hero-explore-btn"
              onClick={handleExploreClick}
              className="flex-1 sm:flex-initial whitespace-nowrap"
            >
              {isId ? "Explore ↓" : "Explore ↓"}
            </MagneticButton>
          </div>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        data-testid="hero-xray-canvas"
        className="absolute inset-0 z-20 pointer-events-none w-full h-full"
      />
    </div>
  );
}
