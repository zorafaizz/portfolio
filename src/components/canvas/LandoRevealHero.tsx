"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { BrandMark } from "@/components/icons/BrandMark";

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

export function LandoRevealHero({ identity: customIdentity, assets }: LandoRevealHeroProps) {
  const identity = customIdentity || PORTFOLIO_DATA.identity;
  const heroBgSrc = assets?.heroBg || "/bg.jpg";
  const xRayPortraitSrc = assets?.xRayPortrait || "/tp.png";
  const nameParts = identity.name.trim().split(/\s+/);
  const firstLineName = nameParts.slice(0, 2).join(" ").toUpperCase();
  const secondLineName = nameParts.slice(2).join(" ").toUpperCase();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const heroInnerRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const [, setImagesLoaded] = useState(false);

  // GSAP Hero Entrance & Scroll Parallax
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = containerRef.current;
    const inner = heroInnerRef.current;
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    if (!container || !inner || !l1) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = l2 ? [l1, l2] : [l1];
      gsap.fromTo(
        targets,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          ease: "power4.out",
          stagger: 0.1,
          clearProps: "transform",
        }
      );

      gsap.to(inner, {
        yPercent: -14,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // References for fluid trail points and pointer
  const pointsRef = useRef<TrailPoint[]>([]);
  const pointerRef = useRef<{ x: number; y: number; prevX: number; prevY: number; active: boolean }>({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    active: false,
  });

  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const tpImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let loadedCount = 0;
    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount >= 2) {
        setImagesLoaded(true);
      }
    };

    const bgImg = new window.Image();
    bgImg.src = heroBgSrc;
    bgImg.onload = checkAllLoaded;
    bgImg.onerror = checkAllLoaded;
    bgImgRef.current = bgImg;

    const tpImg = new window.Image();
    tpImg.src = xRayPortraitSrc;
    tpImg.onload = checkAllLoaded;
    tpImg.onerror = checkAllLoaded;
    tpImgRef.current = tpImg;
  }, [heroBgSrc, xRayPortraitSrc]);

  const addPoint = useCallback((x: number, y: number, velocity: number) => {
    const baseRadius = window.innerWidth < 768 ? 55 : 85;
    const dynamicRadius = Math.min(baseRadius + velocity * 2.8, 220);

    if (pointsRef.current.length > 50) {
      pointsRef.current.shift();
    }

    pointsRef.current.push({
      x,
      y,
      radius: dynamicRadius,
      alpha: 1.0,
      maxAlpha: 1.0,
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const headline = headlineRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    let animFrame: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      maskCanvas.width = width * dpr;
      maskCanvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Pointer event listeners with 3D Headline parallax tilt
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      const p = pointerRef.current;
      const vx = clientX - p.prevX;
      const vy = clientY - p.prevY;
      const velocity = Math.hypot(vx, vy);

      p.prevX = p.x;
      p.prevY = p.y;
      p.x = clientX;
      p.y = clientY;
      p.active = true;

      addPoint(clientX, clientY, velocity);

      // Kinetic typography 3D tilt tracking
      if (headline) {
        const cX = width / 2;
        const cY = height / 2;
        const rotY = ((clientX - cX) / cX) * 7.5;
        const rotX = ((clientY - cY) / cY) * -5.5;
        headline.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(12px)`;
      }
    };

    const handlePointerLeave = () => {
      if (headline) {
        headline.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = container.getBoundingClientRect();
        const clientX = e.touches[0].clientX - rect.left;
        const clientY = e.touches[0].clientY - rect.top;
        const p = pointerRef.current;
        p.prevX = clientX;
        p.prevY = clientY;
        p.x = clientX;
        p.y = clientY;
        p.active = true;
        addPoint(clientX, clientY, 24);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = container.getBoundingClientRect();
        const clientX = e.touches[0].clientX - rect.left;
        const clientY = e.touches[0].clientY - rect.top;

        const p = pointerRef.current;
        const vx = clientX - p.prevX;
        const vy = clientY - p.prevY;
        const velocity = Math.hypot(vx, vy);

        p.prevX = p.x;
        p.prevY = p.y;
        p.x = clientX;
        p.y = clientY;
        p.active = true;

        addPoint(clientX, clientY, velocity);
      }
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerdown", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });

    let ambientAngle = 0;
    const startTime = performance.now();

    const render = (time: number) => {
      animFrame = requestAnimationFrame(render);
      if (document.hidden) return;

      if (!pointerRef.current.active && time - startTime < 3000) {
        ambientAngle += 0.04;
        const ambX = width * 0.5 + Math.cos(ambientAngle) * (width * 0.22);
        const ambY = height * 0.45 + Math.sin(ambientAngle * 1.5) * (height * 0.15);
        addPoint(ambX, ambY, 15);
      }

      if (pointsRef.current.length === 0) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      maskCtx.clearRect(0, 0, width, height);

      for (let i = pointsRef.current.length - 1; i >= 0; i--) {
        const pt = pointsRef.current[i];
        pt.alpha *= 0.95;
        pt.radius *= 0.99;

        if (pt.alpha <= 0.01 || pt.radius <= 5) {
          pointsRef.current.splice(i, 1);
          continue;
        }

        const grad = maskCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${pt.alpha})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${pt.alpha * 0.7})`);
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
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [addPoint]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#050506] select-none touch-pan-y"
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

        <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/70 to-[#050506]/85" />

        <div className="absolute w-[620px] h-[620px] rounded-full border border-white/[0.04] pointer-events-none flex items-center justify-center">
          <div className="w-[440px] h-[440px] rounded-full border border-white/[0.03] border-dashed" />
        </div>
      </div>

      {/* Quiet Editorial Top Strip */}
      <div className="relative z-10 w-full px-5 sm:px-8 pt-24 pb-2 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-zinc-400">
        <span>
          <ScrambleText text={identity.role.toUpperCase()} />
        </span>
        <span className="text-zinc-500 hidden sm:inline">
          {identity.education.major}
        </span>
      </div>

      {/* Main Monumental Kinetic Typography Display */}
      <div
        ref={heroInnerRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col justify-center flex-grow will-change-transform"
      >
        <div className="max-w-6xl space-y-6">
          <h1
            ref={headlineRef}
            style={{
              transition: "transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1)",
              transformStyle: "preserve-3d",
            }}
            className="font-display text-[clamp(3.1rem,11.5vw,10.5rem)] font-extrabold tracking-[-0.04em] text-[#f3f2ee] leading-[0.86] select-none will-change-transform uppercase"
          >
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block">
                {firstLineName || "SULTAN FAIZ"}
              </span>
            </span>
            {secondLineName && (
              <span className="block overflow-hidden mt-1">
                <span
                  ref={line2Ref}
                  className="block text-stroke-bone-strong hover:text-[#f3f2ee] transition-colors duration-300"
                >
                  {secondLineName}
                </span>
              </span>
            )}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed font-sans font-normal">
            {identity.positioningStatement}
          </p>
        </div>
      </div>

      {/* Minimal Bottom Edge */}
      <div className="relative z-10 w-full bg-gradient-to-t from-[#050506] to-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.24em] uppercase text-zinc-500">
          <span className="inline-flex items-center gap-2.5 text-zinc-400">
            <BrandMark className="w-3.5 h-3.5 text-[#f3f2ee]" />
            <span>{identity.location}</span>
          </span>

          <span className="text-zinc-400">SCROLL ↓</span>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-20 pointer-events-none w-full h-full"
      />
    </div>
  );
}
