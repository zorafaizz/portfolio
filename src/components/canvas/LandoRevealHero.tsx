"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { BrandMark } from "@/components/icons/BrandMark";
import { ConsolePromptIcon, SignalPulseIcon } from "@/components/icons/CustomIcons";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { HeroShaderBackdrop } from "@/components/canvas/HeroShaderBackdrop";
import { useLanguage } from "@/lib/i18n";

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  isViolet: boolean;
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
  const constellationCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  const [heroMode, setHeroMode] = useState<HeroInteractionMode>("playground");
  const heroModeRef = useRef<HeroInteractionMode>("playground");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [reducedRevealOpen, setReducedRevealOpen] = useState(false);

  const pointsRef = useRef<TrailPoint[]>([]);
  const shockwavesRef = useRef<Shockwave[]>([]);
  const pointerPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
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
      pointerPosRef.current = { x, y, active: true };
      if (shockwavesRef.current.length >= 6) {
        shockwavesRef.current.shift();
      }
      shockwavesRef.current.push({
        x,
        y,
        radius: 12,
        maxRadius: w < 768 ? 135 : 185,
        alpha: 0.9,
        isViolet: shockwavesRef.current.length % 2 === 1,
      });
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
      pointerPosRef.current = { x, y, active: true };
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
      if (e.pointerType !== "mouse") {
        pointerPosRef.current.active = false;
      }
      try {
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      } catch {}
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointerStateRef.current.hasLast = false;
        pointerPosRef.current.active = false;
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

      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const ring = shockwavesRef.current[i];
        ring.radius += dt * 360;
        ring.alpha = Math.max(0, 1 - ring.radius / ring.maxRadius);
        if (ring.alpha <= 0.02 || ring.radius >= ring.maxRadius) {
          shockwavesRef.current.splice(i, 1);
        }
      }

      if (pointsRef.current.length === 0 && shockwavesRef.current.length === 0) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (pointsRef.current.length > 0) {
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

        if (pointsRef.current.length > 0) {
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

          // Vertical holographic emerald radar scanline
          const scanX = (time * 0.14) % Math.max(1, width);
          const scanGrad = ctx.createLinearGradient(scanX - 55, 0, scanX + 2, 0);
          scanGrad.addColorStop(0, "rgba(16, 185, 129, 0)");
          scanGrad.addColorStop(1, "rgba(16, 185, 129, 0.28)");
          ctx.fillStyle = scanGrad;
          ctx.fillRect(scanX - 55, 0, 57, height);
          ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
          ctx.beginPath();
          ctx.moveTo(scanX, 0);
          ctx.lineTo(scanX, height);
          ctx.stroke();

          // Counter-rotating violet orbital dashed arc
          ctx.save();
          ctx.strokeStyle = "rgba(139, 92, 246, 0.35)";
          ctx.lineWidth = 1.25;
          ctx.setLineDash([6, 8]);
          ctx.lineDashOffset = -time * 0.03;
          ctx.beginPath();
          ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.37, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          ctx.strokeStyle = "rgba(228, 228, 231, 0.25)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.35, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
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

          // Live target reticle & telemetry coordinates inside revealed aperture
          if (pointerPosRef.current.active) {
            const px = pointerPosRef.current.x;
            const py = pointerPosRef.current.y;
            ctx.save();
            ctx.strokeStyle = "rgba(52, 211, 153, 0.65)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(px, py, 16, 0, Math.PI * 2);
            ctx.moveTo(px - 24, py);
            ctx.lineTo(px - 8, py);
            ctx.moveTo(px + 8, py);
            ctx.lineTo(px + 24, py);
            ctx.moveTo(px, py - 24);
            ctx.lineTo(px, py - 8);
            ctx.moveTo(px, py + 8);
            ctx.lineTo(px, py + 24);
            ctx.stroke();

            ctx.fillStyle = "rgba(52, 211, 153, 0.85)";
            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillText(`X:${Math.round(px)} Y:${Math.round(py)}`, px + 18, py - 12);
            ctx.restore();
          }

          ctx.globalCompositeOperation = "destination-in";
          ctx.drawImage(maskCanvas, 0, 0, width, height);
          ctx.globalCompositeOperation = "source-over";
          ctx.restore();
        }
      }

      // Kinetic tap/click shockwave rings outside mask for responsive feel
      for (let i = 0; i < shockwavesRef.current.length; i++) {
        const ring = shockwavesRef.current[i];
        ctx.save();
        ctx.strokeStyle = ring.isViolet
          ? `rgba(139, 92, 246, ${(ring.alpha * 0.65).toFixed(3)})`
          : `rgba(16, 185, 129, ${(ring.alpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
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

  // Subtle 34-node interactive Neural Constellation backdrop (z-[2])
  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    const canvas = constellationCanvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame = 0;
    let width = 0;
    let height = 0;
    let inViewport = true;

    interface MeshNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
      isViolet: boolean;
      radius: number;
    }

    const nodeCount = 34;
    const nodes: MeshNode[] = [];

    const initNodes = (w: number, h: number) => {
      nodes.length = 0;
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 22,
          vy: (Math.random() - 0.5) * 22,
          isViolet: i % 3 === 0,
          radius: i % 4 === 0 ? 1.8 : 1.2,
        });
      }
    };

    const applySize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes(width, height);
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

    let prevTime = performance.now();

    const drawMesh = (now: number) => {
      animFrame = requestAnimationFrame(drawMesh);
      if (document.hidden || !inViewport || width <= 0 || height <= 0) {
        prevTime = now;
        return;
      }

      const dt = Math.min(Math.max((now - prevTime) / 1000, 0.001), 0.05);
      prevTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > width) {
          n.vx *= -1;
          n.x = Math.max(0, Math.min(width, n.x));
        }
        if (n.y < 0 || n.y > height) {
          n.vy *= -1;
          n.y = Math.max(0, Math.min(height, n.y));
        }
      }

      const maxDist = 145;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.16;
            ctx.strokeStyle = a.isViolet && b.isViolet
              ? `rgba(139, 92, 246, ${alpha.toFixed(3)})`
              : `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointerPosRef.current.active) {
          const pd = Math.hypot(a.x - pointerPosRef.current.x, a.y - pointerPosRef.current.y);
          if (pd < maxDist) {
            const alpha = (1 - pd / maxDist) * 0.28;
            ctx.strokeStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointerPosRef.current.x, pointerPosRef.current.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.isViolet
          ? "rgba(139, 92, 246, 0.45)"
          : "rgba(16, 185, 129, 0.48)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animFrame = requestAnimationFrame(drawMesh);
    return () => {
      cancelAnimationFrame(animFrame);
      ro.disconnect();
      io.disconnect();
    };
  }, [prefersReducedMotion]);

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

      {/* Custom GLSL Domain-Warped Caustic Shader Backdrop */}
      <HeroShaderBackdrop />

      {/* Neural Constellation Interactive Mesh */}
      <canvas
        ref={constellationCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none w-full h-full"
      />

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
      <div className="hero-stagger relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-24 pb-2 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center gap-2 text-emerald-400 tracking-[0.2em] uppercase text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.85)]" />
            ONLINE
          </span>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-400 tracking-[0.16em]">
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
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-8 sm:py-10 flex flex-col justify-center flex-grow">
        <div className="max-w-5xl space-y-5">
          <div className="hero-stagger inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-400 pb-2 border-b border-white/[0.08]">
            <ConsolePromptIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>{identity.education.status}</span>
            <span className="text-zinc-700">/</span>
            <span className="text-zinc-200 font-medium">{identity.education.major}</span>
            {identity.education.institution && (
              <>
                <span className="text-zinc-700">@</span>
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
            className="hero-stagger font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-extrabold tracking-tight text-zinc-100 leading-[0.94] select-none will-change-transform"
          >
            {firstLineName || "SULTAN FAIZ"}
            {secondLineName && (
              <>
                <br />
                <span className="bg-gradient-to-r from-zinc-200 via-emerald-300/90 to-violet-300/80 bg-clip-text text-transparent font-bold">
                  {secondLineName}
                </span>
              </>
            )}
          </h1>

          <p className="hero-stagger font-sans text-sm sm:text-base md:text-lg text-zinc-300/90 max-w-xl leading-relaxed font-normal">
            {identity.positioningStatement}
          </p>
        </div>
      </div>

      {/* Bottom Bar & Touch Mode / Explore Controls */}
      <div
        data-testid="hero-mobile-dock"
        className="hero-stagger relative z-30 w-full bg-gradient-to-t from-[#09090b] via-[#09090b]/85 to-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))] touch-pan-y"
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase text-zinc-400">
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
