"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { MagneticButton } from "@/components/motion/MagneticButton";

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

  const stageRef = useRef<HTMLDivElement | null>(null);
  const portraitBoxRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const typeLayerTopRef = useRef<HTMLDivElement | null>(null);
  const typeLayerBotRef = useRef<HTMLDivElement | null>(null);

  const [heroMode, setHeroMode] = useState<HeroInteractionMode>("playground");
  const heroModeRef = useRef<HeroInteractionMode>("playground");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [reducedRevealOpen, setReducedRevealOpen] = useState(false);

  const portraitSrc = assets?.xRayPortrait || "/tp.png";
  const heroBgSrc = assets?.heroBg || "/bg.jpg";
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

  // Preload untouched portrait for X-Ray canvas composite
  useEffect(() => {
    const img = new window.Image();
    img.src = portraitSrc;
    tpImgRef.current = img;
  }, [portraitSrc]);

  // Cartoonish kinetic entrance + scroll-driven parallax split on behind-portrait typography
  useEffect(() => {
    if (prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".hero-char-pop", {
        y: 55,
        rotate: -7,
        scale: 0.84,
        opacity: 0,
        duration: 0.72,
        stagger: 0.028,
        ease: "back.out(1.7)",
        clearProps: "transform",
      });

      gsap.from(".hero-float-in", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.2,
      });

      if (typeLayerTopRef.current && typeLayerBotRef.current && stageRef.current) {
        gsap.to(typeLayerTopRef.current, {
          xPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(typeLayerBotRef.current, {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const stampPoint = useCallback((x: number, y: number, speedPxPerSec: number, stageW: number) => {
    const isNarrow = stageW < 500;
    const baseRadius = isNarrow ? 58 : 92;
    const speedFactor = Math.min(speedPxPerSec / 1400, 1);
    const radius = baseRadius * (0.9 + speedFactor * 0.48);

    if (pointsRef.current.length >= 70) {
      pointsRef.current.shift();
    }

    pointsRef.current.push({
      x,
      y,
      radius,
      alpha: 1,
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

      const stepSize = stageW < 500 ? 11 : 15;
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

  // Full-stage restored 208b5aa fluid X-Ray reveal canvas with vivid Emerald + Violet + Amber blueprint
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
      // Never intercept clicks/taps meant for interactive controls or floating dock buttons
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
        stage.setPointerCapture(e.pointerId);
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

      // Subtle interactive parallax tilt on behind-portrait typography
      if (e.pointerType === "mouse" && width > 768) {
        const nx = (x / width - 0.5) * 14;
        if (typeLayerTopRef.current) {
          typeLayerTopRef.current.style.transform = `translate3d(${(-nx).toFixed(1)}px, 0, 0)`;
        }
        if (typeLayerBotRef.current) {
          typeLayerBotRef.current.style.transform = `translate3d(${nx.toFixed(1)}px, 0, 0)`;
        }
      }
    };

    const endPointer = (e: PointerEvent) => {
      if (pointerStateRef.current.activePointerId === e.pointerId) {
        pointerStateRef.current.activePointerId = null;
      }
      pointerStateRef.current.hasLast = false;
      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {}
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointerStateRef.current.hasLast = false;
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

      // First-glance ambient preview orbit over eye/torso X-ray region
      if (!pointerStateRef.current.interacted && now - mountTime < 3000) {
        ambientPhase += dt * 2.3;
        const cx = width * 0.5 + Math.cos(ambientPhase) * Math.min(width * 0.16, 140);
        const cy = height * 0.42 + Math.sin(ambientPhase * 1.4) * (height * 0.1);
        stampPoint(cx, cy, 460, width);
      }

      maskCtx.clearRect(0, 0, width, height);

      // Frame-rate-independent exponential decay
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
        grad.addColorStop(0.52, `rgba(255, 255, 255, ${(pt.alpha * 0.72).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        maskCtx.fill();
      }

      ctx.clearRect(0, 0, width, height);
      if (pointsRef.current.length === 0) return;

      ctx.save();

      // Original rich dark obsidian blueprint backdrop
      ctx.fillStyle = "#0b0e14";
      ctx.fillRect(0, 0, width, height);

      // Vivid Emerald grid matrix
      ctx.strokeStyle = "rgba(16, 185, 129, 0.14)";
      ctx.lineWidth = 1;
      const gridSize = width < 500 ? 32 : 42;
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Compute exact image draw rectangle relative to the rendered portrait <img> box
      const stageRect = stage.getBoundingClientRect();
      const imgEl = portraitImgRef.current;
      const imgRect = imgEl ? imgEl.getBoundingClientRect() : stageRect;
      const tpImg = tpImgRef.current;

      let drawX = (width - height * 0.75) * 0.5;
      let drawY = height * 0.12;
      let drawW = height * 0.75;
      let drawH = height * 0.88;

      if (tpImg && tpImg.complete && tpImg.naturalWidth > 0 && imgRect.width > 0 && imgRect.height > 0) {
        const aspect = tpImg.naturalWidth / tpImg.naturalHeight;
        drawH = imgRect.height;
        drawW = drawH * aspect;
        if (drawW > imgRect.width) {
          drawW = imgRect.width;
          drawH = drawW / aspect;
        }
        drawX = imgRect.left - stageRect.left + (imgRect.width - drawW) * 0.5;
        drawY = imgRect.top - stageRect.top + (imgRect.height - drawH);

        ctx.save();
        ctx.filter = "grayscale(100%) contrast(1.35) brightness(0.84)";
        ctx.globalAlpha = 0.88;
        ctx.drawImage(tpImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      // Aligned Emerald + Violet Holographic Helmet Schematic over measured portrait landmarks
      const headCx = drawX + drawW * PORTRAIT_LANDMARKS.centerX;
      const eyeY = drawY + drawH * PORTRAIT_LANDMARKS.eyeY;
      const crownY = drawY + drawH * PORTRAIT_LANDMARKS.crownY;
      const jawY = drawY + drawH * PORTRAIT_LANDMARKS.jawY;
      const collarY = drawY + drawH * PORTRAIT_LANDMARKS.collarY;
      const templeW = drawW * (PORTRAIT_LANDMARKS.templeRightX - PORTRAIT_LANDMARKS.templeLeftX);
      const shellRx = templeW * 0.66;
      const shellRy = (jawY - crownY) * 0.58;
      const shellCy = (crownY + jawY) * 0.49;

      // Ambient Violet-Emerald Orbital Aura
      ctx.strokeStyle = "rgba(139, 92, 246, 0.35)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(headCx, eyeY, Math.min(width, height) * 0.32, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.55)";
      ctx.beginPath();
      ctx.ellipse(headCx, shellCy, shellRx, shellRy, 0, Math.PI * 0.9, Math.PI * 2.1);
      ctx.stroke();

      // Visor Optical Polygon (Emerald & Violet Telemetry)
      const visorTop = eyeY - drawH * 0.044;
      const visorBot = eyeY + drawH * 0.046;
      const visorGrad = ctx.createLinearGradient(headCx - shellRx, eyeY, headCx + shellRx, eyeY);
      visorGrad.addColorStop(0, "rgba(16, 185, 129, 0.28)");
      visorGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.24)");
      visorGrad.addColorStop(1, "rgba(16, 185, 129, 0.28)");

      ctx.fillStyle = visorGrad;
      ctx.beginPath();
      ctx.moveTo(headCx - shellRx * 0.88, eyeY);
      ctx.lineTo(headCx - shellRx * 0.64, visorTop);
      ctx.lineTo(headCx + shellRx * 0.64, visorTop);
      ctx.lineTo(headCx + shellRx * 0.88, eyeY);
      ctx.lineTo(headCx + shellRx * 0.6, visorBot);
      ctx.lineTo(headCx - shellRx * 0.6, visorBot);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Jaw & Collar Kinematics
      ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(headCx - shellRx * 0.88, eyeY);
      ctx.lineTo(drawX + drawW * PORTRAIT_LANDMARKS.jawLeftX, jawY);
      ctx.lineTo(headCx, collarY);
      ctx.lineTo(drawX + drawW * PORTRAIT_LANDMARKS.jawRightX, jawY);
      ctx.lineTo(headCx + shellRx * 0.88, eyeY);
      ctx.stroke();

      // Minimal corner telemetry strokes inside revealed veil only
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(16, 185, 129, 0.92)";
      ctx.textAlign = "left";
      ctx.fillText("SYS // X-RAY BLUEPRINT ACTIVE", 28, Math.max(96, height * 0.16));
      ctx.fillStyle = "rgba(167, 139, 250, 0.9)";
      ctx.fillText("WG0 // 20.0 TPS // RUST", 28, Math.max(114, height * 0.16 + 18));

      // Apply fluid organic brush mask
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
    stampPoint(rect.width * 0.5, rect.height * 0.36, 750, rect.width);
  };

  const isId = locale === "id";
  const nameWords = identity.name.split(" ");
  const topLine = nameWords.slice(0, 2).join(" ");
  const botLine = nameWords.slice(2).join(" ") || identity.handle;
  const stageTouchClass = heroMode === "playground" ? "touch-none" : "touch-pan-y";

  const renderPopLetters = (text: string) =>
    text.split("").map((ch, idx) => (
      <span
        key={idx}
        className={`hero-char-pop kinetic-char ${ch === " " ? "w-[0.26em]" : ""}`}
      >
        {ch === " " ? "\u00A0" : ch}
      </span>
    ));

  return (
    <section
      id="hero"
      ref={stageRef}
      data-testid="hero-xray-stage"
      data-hero-mode={heroMode}
      tabIndex={0}
      aria-label="Hero Interactive Stage"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleKeyToggleReveal();
        }
      }}
      className={`relative w-full h-[100dvh] min-h-[600px] bg-[#09090b] text-[#f4f4f5] overflow-hidden select-none flex flex-col justify-between ${stageTouchClass}`}
    >
      {/* Layer 0: Atmospheric Emerald & Violet Glow + Faint Hardware Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src={heroBgSrc}
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-center opacity-[0.14] grayscale contrast-125 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 42%, rgba(16,185,129,0.22) 0%, rgba(139,92,246,0.16) 38%, rgba(9,9,11,0.96) 76%)",
          }}
        />
      </div>

      {/* Layer 1: Edge-to-Edge Cartoonish Fredoka Kinetic Type BEHIND Cutout Portrait */}
      <div className="relative z-10 pointer-events-none w-full flex-1 flex flex-col justify-between pt-20 sm:pt-24 pb-24 px-3 sm:px-8 overflow-hidden">
        <h1 className="w-full flex flex-col items-center text-center">
          <span
            ref={typeLayerTopRef}
            className="font-display font-bold tracking-[-0.02em] leading-[0.9] text-[13vw] sm:text-[11vw] lg:text-[9.5vw] text-[#f4f4f5] drop-shadow-[0_10px_35px_rgba(16,185,129,0.2)] will-change-transform"
          >
            {renderPopLetters(topLine)}
          </span>
          <span
            ref={typeLayerBotRef}
            className="font-display font-bold tracking-[-0.02em] leading-[0.9] text-[12vw] sm:text-[10vw] lg:text-[8.5vw] bg-gradient-to-r from-[#10b981] via-[#34d399] to-[#a78bfa] bg-clip-text text-transparent mt-1 sm:mt-2 will-change-transform"
          >
            {botLine}
          </span>
        </h1>
      </div>

      {/* Layer 2: Centered Unobstructed Cutout Portrait Overlapping Type */}
      <div
        ref={portraitBoxRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center items-end h-[70dvh] sm:h-[78dvh] lg:h-[86dvh]"
      >
        <img
          ref={portraitImgRef}
          src={portraitSrc}
          alt={identity.name}
          draggable={false}
          className="h-full w-auto max-w-[94vw] object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
        />

        {/* Reduced-motion static split schematic overlay */}
        {prefersReducedMotion && reducedRevealOpen && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex justify-center items-end"
            style={{ clipPath: "inset(0 0 0 50%)" }}
          >
            <img
              src={portraitSrc}
              alt=""
              draggable={false}
              className="h-full w-auto max-w-[94vw] object-contain object-bottom grayscale contrast-125 brightness-75 drop-shadow-[0_0_24px_rgba(16,185,129,0.5)]"
            />
            <span className="absolute bottom-24 right-6 font-mono text-xs bg-[#09090b]/85 px-3 py-1 rounded-full text-[#10b981]">
              REDUCED MOTION // SPLIT SCHEMATIC
            </span>
          </div>
        )}
      </div>

      {/* Layer 3: Full-Bleed Fluid X-Ray Canvas */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          data-testid="hero-xray-canvas"
          className="pointer-events-none absolute inset-0 w-full h-full z-30"
        />
      )}

      {/* Layer 4: Floating Borderless Controls & Safe-Area Dock */}
      <div
        data-testid="hero-mobile-dock"
        className="relative z-40 w-full px-4 sm:px-8 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 touch-pan-y pointer-events-auto"
      >
        {/* Mobile Controls (Touch-locked Playground vs Scroll + Liquid Magnetic Explore CTA) */}
        <div className="lg:hidden flex flex-col gap-2 max-w-md mx-auto">
          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Interaction Mode"
              className="flex items-center rounded-full bg-[#111113]/85 backdrop-blur-md p-1 shadow-[0_10px_30px_rgba(0,0,0,0.6)] shrink-0"
            >
              <button
                type="button"
                data-testid="mode-playground-btn"
                onClick={() => setHeroMode("playground")}
                aria-pressed={heroMode === "playground"}
                className={`min-h-[40px] px-3.5 rounded-full text-xs font-display font-semibold transition-colors cursor-pointer ${
                  heroMode === "playground"
                    ? "bg-[#10b981] text-[#09090b]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                Play X-Ray
              </button>
              <button
                type="button"
                data-testid="mode-explore-btn"
                onClick={() => setHeroMode("explore")}
                aria-pressed={heroMode === "explore"}
                className={`min-h-[40px] px-3.5 rounded-full text-xs font-display font-semibold transition-colors cursor-pointer ${
                  heroMode === "explore"
                    ? "bg-[#8b5cf6] text-[#f4f4f5]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                Scroll
              </button>
            </div>

            <MagneticButton
              variant="emerald"
              testId="hero-explore-btn"
              onClick={handleExploreClick}
              className="flex-1 whitespace-nowrap px-4"
            >
              {isId ? "Explore ↓" : "Explore ↓"}
            </MagneticButton>
          </div>
        </div>

        {/* Desktop Floating Bottom Corners */}
        <div className="hidden lg:flex items-end justify-between w-full max-w-[1440px] mx-auto">
          <div className="hero-float-in space-y-1.5 backdrop-blur-md bg-[#09090b]/55 px-5 py-3.5 rounded-2xl">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#10b981]">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span>{identity.telemetry.status}</span>
              <span className="text-zinc-600">//</span>
              <span className="text-violet-400">20.0 TPS · WIREGUARD</span>
            </div>
            <p className="text-sm text-zinc-200 max-w-md font-sans">
              {isId
                ? "Siswa TKJ kelas 12 yang ngerakit sistem jaringan, server 20.0 TPS, AI router & market telemetry."
                : "Grade 12 TKJ systems builder architecting low-latency networks, 20.0 TPS clusters & AI tooling."}
            </p>
          </div>

          <div className="hero-float-in flex items-center gap-3">
            <MagneticButton variant="ghost" onClick={handleKeyToggleReveal}>
              {prefersReducedMotion
                ? reducedRevealOpen
                  ? "Hide Schematic"
                  : "Toggle Schematic"
                : "Pulse X-Ray"}
            </MagneticButton>
            <MagneticButton variant="emerald" onClick={handleExploreClick}>
              {isId ? "Jelajahi Karya ↓" : "Explore Work ↓"}
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
