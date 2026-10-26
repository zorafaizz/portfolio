"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Terminal, Shield, Cpu, Activity, ArrowDownRight } from "lucide-react";

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  maxAlpha: number;
}

export function LandoRevealHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // References for fluid trail points and pointer
  const pointsRef = useRef<TrailPoint[]>([]);
  const pointerRef = useRef<{ x: number; y: number; prevX: number; prevY: number; active: boolean }>({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    active: false,
  });

  // Preload images into memory for canvas rendering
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
    bgImg.src = "/bg.jpg";
    bgImg.onload = checkAllLoaded;
    bgImg.onerror = checkAllLoaded;
    bgImgRef.current = bgImg;

    const tpImg = new window.Image();
    tpImg.src = "/tp.png";
    tpImg.onload = checkAllLoaded;
    tpImg.onerror = checkAllLoaded;
    tpImgRef.current = tpImg;
  }, []);

  const addPoint = useCallback((x: number, y: number, velocity: number) => {
    // Dynamic brush radius scaling based on cursor speed
    const baseRadius = window.innerWidth < 768 ? 55 : 85;
    const dynamicRadius = Math.min(baseRadius + velocity * 2.8, 220);

    // Limit point pool to prevent memory bloat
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
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    // Offscreen mask canvas for compositing the fluid mask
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

    // Pointer event listeners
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
    container.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Initial ambient fluid teaser reveal
    let ambientAngle = 0;
    const startTime = performance.now();

    // Main animation loop
    const render = (time: number) => {
      animFrame = requestAnimationFrame(render);

      // Ambient teaser circle when user hasn't interacted yet
      if (!pointerRef.current.active && time - startTime < 4000) {
        ambientAngle += 0.04;
        const ambX = width * 0.5 + Math.cos(ambientAngle) * (width * 0.22);
        const ambY = height * 0.45 + Math.sin(ambientAngle * 1.5) * (height * 0.15);
        addPoint(ambX, ambY, 15);
      }

      // Step 1: Render Fluid Trail on Mask Canvas
      maskCtx.clearRect(0, 0, width, height);

      // Decay points and draw soft radial gradients
      for (let i = pointsRef.current.length - 1; i >= 0; i--) {
        const pt = pointsRef.current[i];
        pt.alpha *= 0.95; // Smooth alpha decay
        pt.radius *= 0.99;

        if (pt.alpha <= 0.01 || pt.radius <= 5) {
          pointsRef.current.splice(i, 1);
          continue;
        }

        // Draw soft liquid metaball
        const grad = maskCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${pt.alpha})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${pt.alpha * 0.7})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        maskCtx.fill();
      }

      // Step 2: Render Layer 2 (Hidden Technical Blueprint) on Main Canvas
      ctx.clearRect(0, 0, width, height);

      // If no points, skip heavy compositing
      if (pointsRef.current.length === 0) return;

      // Draw Blueprint Grid & Wireframe
      ctx.save();

      // Background tint of blueprint layer
      ctx.fillStyle = "#0c1117";
      ctx.fillRect(0, 0, width, height);

      // High-precision blueprint coordinate grid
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

      // Diagnostic wireframe circles
      ctx.strokeStyle = "rgba(228, 228, 231, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      // Render Cutout Portrait (tp.png) inside the blueprint layer if available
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

        // Draw portrait with cyan/emerald holographic filter
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(tpImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      // Schematic telemetry annotations on Layer 2
      ctx.font = "10px JetBrains Mono, monospace";
      ctx.fillStyle = "rgba(16, 185, 129, 0.8)";
      ctx.fillText("X-RAY // SCHEMATIC TOPOLOGY OVERLAY", 24, 60);
      ctx.fillText("MEM_ADDR: 0x7FFEED42A000 [OK]", 24, 76);
      ctx.fillText("WIREGUARD_INTERFACE: wg0 [ESTABLISHED]", 24, 92);
      ctx.fillText("MINECRAFT_CORE_TICK: 20.000 TPS", 24, 108);

      ctx.fillStyle = "rgba(245, 158, 11, 0.8)";
      ctx.fillText("AI_ROUTER: 9ROUTER_ROUNDROBIN_READY", width - 260, 60);
      ctx.fillText("SMC_ALGO: LIQUIDITY_SWEEP_TRACKER", width - 260, 76);
      ctx.fillText("KERNEL: 6.8.0-GENERIC HARDENED", width - 260, 92);

      // Step 3: Composite Mask onto Layer 2 via destination-in
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0, width, height);

      // Restore composite mode
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [addPoint]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[92vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#09090b] select-none touch-none"
    >
      {/* ---------------------------------------------------- */}
      {/* LAYER 1: DEFAULT MONOCHROME SURFACE */}
      {/* ---------------------------------------------------- */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        {/* Subtle background photo overlay (bg.jpg) */}
        <div className="absolute inset-0 opacity-20 filter grayscale contrast-125 mix-blend-luminosity">
          <Image
            src="/bg.jpg"
            alt="Hardware and Architecture Silhouette"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Ambient Dark Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-[#09090b]/80" />

        {/* Central Geometric Compass Wireframe */}
        <div className="absolute w-[600px] h-[600px] rounded-full border border-white/[0.05] pointer-events-none flex items-center justify-center">
          <div className="w-[450px] h-[450px] rounded-full border border-white/[0.04] border-dashed" />
          <div className="w-[280px] h-[280px] rounded-full border border-white/[0.06]" />
        </div>
      </div>

      {/* Hero Header Telemetry Bar */}
      <div className="relative z-10 w-full px-6 pt-24 pb-4 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 animate-pulse" />
            {PORTFOLIO_DATA.identity.telemetry.status}
          </span>
          <span className="text-zinc-600">//</span>
          <span className="text-zinc-300">
            <ScrambleText text={PORTFOLIO_DATA.identity.education.fieldCode} />
          </span>
        </div>

        <div className="flex items-center space-x-6 text-[11px] text-zinc-500">
          <div className="flex items-center space-x-2">
            <Activity className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>TPS: <strong className="text-zinc-200">{PORTFOLIO_DATA.identity.telemetry.currentTPS}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>CLEARANCE: <strong className="text-zinc-200">LVL-4 ROOT</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>UPTIME: <strong className="text-zinc-200">{PORTFOLIO_DATA.identity.telemetry.uptime}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Kinetic Typography Display */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col justify-center flex-grow">
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-wider uppercase text-zinc-400 border border-white/[0.08] px-3 py-1 rounded bg-zinc-900/60 backdrop-blur-sm">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>{PORTFOLIO_DATA.identity.education.status}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200 font-medium">TKJ (TEKNIK KOMPUTER & JARINGAN)</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-zinc-100 leading-[0.92] select-none">
            SULTAN FAIZ
            <br />
            <span className="text-zinc-400 font-normal">AR RASYID</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed pt-2 font-normal">
            {PORTFOLIO_DATA.identity.positioningStatement}
          </p>
        </div>
      </div>

      {/* Bottom Telemetry & Fluid Reveal Prompt */}
      <div className="relative z-10 w-full border-t border-white/[0.08] bg-zinc-950/60 backdrop-blur-sm px-6 py-4 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500">
        <div className="flex items-center space-x-2 text-zinc-400">
          <ArrowDownRight className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span className="text-zinc-200 font-medium">INTERACTIVE X-RAY TELEMETRY //</span>
          <span className="text-zinc-400 hidden md:inline">
            GERAKKAN KURSOR ATAU SENTUH LAYAR UNTUK MENGUNGKAP CETAK BIRU SISTEM
          </span>
        </div>

        <div className="flex items-center space-x-4 text-zinc-400 text-[11px]">
          <span>HOST: <span className="text-zinc-200">LINUX x86_64</span></span>
          <span className="text-zinc-600">|</span>
          <span>LOCATION: <span className="text-zinc-200">JAKARTA, ID</span></span>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* LAYER 2: INTERACTIVE FLUID TRAIL CANVAS MASK */}
      {/* ---------------------------------------------------- */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-20 pointer-events-none w-full h-full"
      />
    </div>
  );
}
