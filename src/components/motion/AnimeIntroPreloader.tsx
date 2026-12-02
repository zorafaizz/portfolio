"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { BrandMark } from "@/components/icons/BrandMark";
import {
  ConsolePromptIcon,
  BroadcastGlyphIcon,
  CloseCrossIcon,
} from "@/components/icons/CustomIcons";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";

interface AnimeIntroPreloaderProps {
  identity?: PortfolioData["identity"];
}

export function AnimeIntroPreloader({ identity: customIdentity }: AnimeIntroPreloaderProps) {
  const identity = customIdentity || PORTFOLIO_DATA.identity;
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bootLog, setBootLog] = useState<string>("SYSTEM_IDLE");

  const canvas3DRef = useRef<HTMLCanvasElement | null>(null);
  const hudCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const topDoorRef = useRef<HTMLDivElement | null>(null);
  const bottomDoorRef = useRef<HTMLDivElement | null>(null);
  const titleLockupRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const startIntro = useCallback(() => {
    setIsVisible(true);
    setProgress(0);

    const topDoor = topDoorRef.current;
    const bottomDoor = bottomDoorRef.current;
    const titleLockup = titleLockupRef.current;

    if (topDoor && bottomDoor) {
      gsap.set(topDoor, { yPercent: 0 });
      gsap.set(bottomDoor, { yPercent: 0 });
    }

    if (tlRef.current) tlRef.current.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        setIsVisible(false);
        try {
          sessionStorage.setItem("portfolio_intro_seen", "true");
        } catch {}
      },
    });

    tlRef.current = tl;

    // Timeline logs (snappy ~2.3s total boot sequence)
    const logs = [
      `INITIALIZING ${identity.telemetry.kernel || "TKJ-KERNEL 6.8"} // x86_64`,
      "CONSTRUCTING 3D PARTICLE CELESTIAL DRAGON POINT CLOUD",
      "WIREGUARD_TUNNEL: wg0 INTERFACE UP [ChaCha20]",
      `SYSTEM_READY // ${identity.name.toUpperCase()}`,
    ];

    logs.forEach((log, i) => {
      tl.add(() => {
        setBootLog(log);
      }, i * 0.35);
    });

    // Percentage counter (0 to 100%) from 0.2s to 1.5s
    const progressObj = { val: 0 };
    tl.to(
      progressObj,
      {
        val: 100,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => {
          setProgress(Math.round(progressObj.val));
        },
      },
      0.2
    );

    // Title lockup reveal
    if (titleLockup) {
      tl.fromTo(
        titleLockup,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
        1.0
      );
    }

    // 1.7s - 2.25s: Mecha Shutter Doors Open
    if (topDoor && bottomDoor) {
      tl.to(
        topDoor,
        {
          yPercent: -100,
          duration: 0.55,
          ease: "expo.inOut",
        },
        1.7
      );
      tl.to(
        bottomDoor,
        {
          yPercent: 100,
          duration: 0.55,
          ease: "expo.inOut",
        },
        1.7
      );
    }
  }, [identity.name, identity.telemetry.kernel]);

  const skipIntro = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    const topDoor = topDoorRef.current;
    const bottomDoor = bottomDoorRef.current;

    if (topDoor && bottomDoor) {
      gsap.to([topDoor, bottomDoor], {
        yPercent: (i) => (i === 0 ? -100 : 100),
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => {
          setIsVisible(false);
          try {
            sessionStorage.setItem("portfolio_intro_seen", "true");
          } catch {}
        },
      });
    } else {
      setIsVisible(false);
      try {
        sessionStorage.setItem("portfolio_intro_seen", "true");
      } catch {}
    }
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      const seen = sessionStorage.getItem("portfolio_intro_seen");
      if (!seen && !prefersReducedMotion) {
        startIntro();
      }
    } catch {
      if (!prefersReducedMotion) startIntro();
    }

    const handleReplay = () => startIntro();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") skipIntro();
    };

    window.addEventListener("replay-portfolio-intro", handleReplay);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("replay-portfolio-intro", handleReplay);
      window.removeEventListener("keydown", handleKeyDown);
      if (tlRef.current) tlRef.current.kill();
    };
  }, [startIntro, skipIntro]);

  // ----------------------------------------------------
  // THREE.JS SPECTACULAR 3D PARTICLE DRAGON POINT CLOUD
  // ----------------------------------------------------
  useEffect(() => {
    if (!isVisible) return;
    const canvas = canvas3DRef.current;
    if (!canvas) return;

    let animId: number;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(0, 0, 16);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight);

      const dragonGroup = new THREE.Group();
      scene.add(dragonGroup);

      // Procedural Generation of 4,800 Oriental Particle Dragon Vertices
      const particlePositions: number[] = [];
      const particleColors: number[] = [];
      const particleSizes: number[] = [];

      const addPt = (x: number, y: number, z: number, color: THREE.Color, size = 1.0) => {
        particlePositions.push(x, y, z);
        particleColors.push(color.r, color.g, color.b);
        particleSizes.push(size);
      };

      const cWhite = new THREE.Color("#ffffff");
      const cSilver = new THREE.Color("#e4e4e7");
      const cViolet = new THREE.Color("#8b5cf6");
      const cDeepPurple = new THREE.Color("#6366f1");
      const cEmerald = new THREE.Color("#10b981");

      // 1. Dragon Snout & Upper Muzzle (Forward protruding)
      for (let i = 0; i < 450; i++) {
        const u = Math.random();
        const z = 0.5 + u * 3.2;
        const rad = (1.1 - u * 0.45) * (0.6 + Math.random() * 0.5);
        const theta = Math.random() * Math.PI * 2;
        const x = Math.cos(theta) * rad * 1.35;
        const y = Math.sin(theta) * rad * 0.85 - 0.2;
        const col = Math.random() > 0.4 ? cSilver : cViolet;
        addPt(x, y, z, col, 1.2);
      }

      // 2. Cranium & Forehead Dome
      for (let i = 0; i < 600; i++) {
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = Math.random() * Math.PI * 2;
        const r = 1.6 + Math.random() * 0.4;
        const x = r * Math.sin(phi) * Math.cos(theta) * 1.1;
        const y = r * Math.sin(phi) * Math.sin(theta) * 0.9 + 0.5;
        const z = r * Math.cos(phi) * 1.2 - 0.3;
        const col = Math.random() > 0.3 ? cWhite : cViolet;
        addPt(x, y, z, col, 1.4);
      }

      // 3. Central Forehead Lotus/Flame Crest
      for (let tier = 0; tier < 4; tier++) {
        for (let i = 0; i < 80; i++) {
          const t = i / 80;
          const h = tier * 0.6 + t * 0.8;
          const curveX = Math.sin(t * Math.PI) * (0.3 + tier * 0.15);
          const z = 1.0 - tier * 0.25 - t * 0.4;
          addPt(curveX, 1.4 + h, z, cWhite, 1.6);
          addPt(-curveX, 1.4 + h, z, cWhite, 1.6);
        }
      }

      // 4. Sweeping Antlers / Horns
      const hornPointsCount = 280;
      for (const side of [-1, 1]) {
        for (let i = 0; i < hornPointsCount; i++) {
          const t = i / hornPointsCount;
          const hx = side * (0.9 + t * 2.8 + Math.sin(t * Math.PI * 2) * 0.3);
          const hy = 1.6 + t * 3.4 - t * t * 1.2;
          const hz = -0.4 - t * 3.6;

          const jitterX = (Math.random() - 0.5) * 0.18;
          const jitterY = (Math.random() - 0.5) * 0.18;
          const jitterZ = (Math.random() - 0.5) * 0.18;

          const col = t > 0.7 ? cEmerald : cWhite;
          addPt(hx + jitterX, hy + jitterY, hz + jitterZ, col, 1.5 + (1 - t) * 0.8);

          if (i > 80 && i % 40 === 0) {
            for (let b = 0; b < 25; b++) {
              const bt = b / 25;
              const bx = hx + side * (bt * 0.9);
              const by = hy + bt * 0.8;
              const bz = hz + bt * 0.4;
              addPt(bx, by, bz, cViolet, 1.2);
            }
          }
        }
      }

      // 5. Piercing Almond Eyes
      const eyeL = { x: -0.85, y: 0.5, z: 1.3 };
      const eyeR = { x: 0.85, y: 0.5, z: 1.3 };
      for (const eye of [eyeL, eyeR]) {
        for (let i = 0; i < 90; i++) {
          const ang = Math.random() * Math.PI * 2;
          const r = Math.random() * 0.28;
          addPt(eye.x + Math.cos(ang) * r, eye.y + Math.sin(ang) * (r * 0.5), eye.z, cEmerald, 2.2);
          addPt(eye.x + Math.cos(ang) * (r * 1.5), eye.y + Math.sin(ang) * (r * 0.8), eye.z - 0.05, cViolet, 1.8);
        }
      }

      // 6. Long Undulating Whiskers / Barbels
      const barbelSplineCount = 220;
      for (const side of [-1, 1]) {
        for (let i = 0; i < barbelSplineCount; i++) {
          const t = i / barbelSplineCount;
          const wx = side * (0.9 + Math.sin(t * 3.5) * 0.7 + t * 1.4);
          const wy = -0.3 - t * 2.8 + Math.cos(t * 4.0) * 0.6;
          const wz = 2.2 - t * 2.5;

          const col = Math.random() > 0.5 ? cWhite : cViolet;
          addPt(wx, wy, wz, col, 1.3);
        }
      }

      // 7. Trailing Vertebrae Spine
      const spineSegments = 32;
      for (let s = 0; s < spineSegments; s++) {
        const st = s / spineSegments;
        const sy = -0.5 - s * 0.38;
        const sz = -1.0 - s * 0.42;
        const sx = Math.sin(s * 0.4) * 0.35;

        const ringRad = 1.3 * (1 - st * 0.5);
        for (let r = 0; r < 36; r++) {
          const rang = (r / 36) * Math.PI * 2;
          const rx = sx + Math.cos(rang) * ringRad;
          const ry = sy + Math.sin(rang) * (ringRad * 0.7);
          const rz = sz;
          addPt(rx, ry, rz, s % 2 === 0 ? cSilver : cDeepPurple, 1.1);
        }
      }

      // 8. Ambient Rising Dust & Code Glyph Particles
      for (let i = 0; i < 750; i++) {
        const ax = (Math.random() - 0.5) * 22;
        const ay = (Math.random() - 0.5) * 20;
        const az = (Math.random() - 0.5) * 16;
        addPt(ax, ay, az, Math.random() > 0.6 ? cEmerald : cViolet, 0.9);
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(particlePositions, 3));
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(particleColors, 3));
      geometry.setAttribute("size", new THREE.Float32BufferAttribute(particleSizes, 1));

      const pointTexture = (() => {
        const cv = document.createElement("canvas");
        cv.width = 64;
        cv.height = 64;
        const c2d = cv.getContext("2d");
        if (c2d) {
          const grad = c2d.createRadialGradient(32, 32, 0, 32, 32, 32);
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.3, "rgba(255,255,255,0.85)");
          grad.addColorStop(0.6, "rgba(160,180,255,0.3)");
          grad.addColorStop(1, "rgba(0,0,0,0)");
          c2d.fillStyle = grad;
          c2d.fillRect(0, 0, 64, 64);
        }
        return new THREE.CanvasTexture(cv);
      })();

      const material = new THREE.PointsMaterial({
        size: 0.28,
        vertexColors: true,
        map: pointTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particleSystem = new THREE.Points(geometry, material);
      dragonGroup.add(particleSystem);

      // Start position: lower center
      dragonGroup.position.set(0, -5.2, -1.5);
      dragonGroup.rotation.set(0.35, 0, 0);

      const handleResize = () => {
        if (!renderer || !camera) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", handleResize);

      const startTime = performance.now();
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const initialPositions = new Float32Array(posAttr.array);

      const render = (now: number) => {
        animId = requestAnimationFrame(render);
        const elapsed = (now - startTime) / 1000;

        // Autonomous upward flight ascending across the screen
        const targetAscendY = -5.2 + elapsed * 2.2;
        dragonGroup.position.y += (targetAscendY - dragonGroup.position.y) * 0.08;

        // Dynamic 3D Serpentine Undulation
        dragonGroup.rotation.x = 0.35 - Math.sin(elapsed * 1.2) * 0.12;
        dragonGroup.rotation.y = Math.sin(elapsed * 0.9) * 0.24;
        dragonGroup.rotation.z = Math.cos(elapsed * 0.7) * 0.14;

        // Whiskers and Horn Breathing Vibration
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const initY = initialPositions[i + 1];
          const initZ = initialPositions[i + 2];
          arr[i + 1] = initY + Math.sin(elapsed * 3.0 + initZ * 0.8) * 0.035;
        }
        posAttr.needsUpdate = true;

        if (renderer && scene && camera) {
          renderer.render(scene, camera);
        }
      };

      animId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", handleResize);
        geometry.dispose();
        material.dispose();
        pointTexture.dispose();
        if (renderer) renderer.dispose();
      };
    } catch {
      // Graceful fallback
    }
  }, [isVisible]);

  // ----------------------------------------------------
  // HUD FREQUENCY SPECTRUM CANVAS
  // ----------------------------------------------------
  useEffect(() => {
    if (!isVisible) return;
    const canvas = hudCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    canvas.width = 440;
    canvas.height = 70;

    const renderSpectrum = (time: number) => {
      animId = requestAnimationFrame(renderSpectrum);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(16, 185, 129, 0.75)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();

      const centerY = canvas.height / 2;
      const bars = 56;
      const step = canvas.width / bars;

      for (let i = 0; i < bars; i++) {
        const x = i * step;
        const wave =
          Math.sin(time * 0.007 + i * 0.35) *
          Math.cos(time * 0.004 + i * 0.18) *
          Math.sin(i * 0.1);
        const amp = Math.abs(wave) * (canvas.height * 0.44);

        ctx.moveTo(x, centerY - amp);
        ctx.lineTo(x, centerY + amp);
      }
      ctx.stroke();

      ctx.strokeStyle = "rgba(228, 228, 231, 0.25)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(canvas.width, centerY);
      ctx.stroke();
    };

    animId = requestAnimationFrame(renderSpectrum);
    return () => cancelAnimationFrame(animId);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-[100dvh] min-h-[100svh] z-50 pointer-events-auto select-none overflow-hidden font-mono bg-[#050507]"
    >
      {/* 3D WebGL Particle Dragon Canvas */}
      <canvas
        ref={canvas3DRef}
        className="absolute inset-0 z-10 w-full h-full pointer-events-none"
      />

      {/* Top Shutter Door */}
      <div
        ref={topDoorRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#08080a]/90 backdrop-blur-md border-b border-emerald-500/25 z-20 flex flex-col justify-between p-6 will-change-transform shadow-2xl"
      >
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{t.preloader.badge}</span>
          </span>

          <div className="text-[11px] text-zinc-500 hidden sm:flex items-center space-x-2">
            <BroadcastGlyphIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>SYSTEM_BOOT</span>
          </div>
        </div>
      </div>

      {/* Bottom Shutter Door */}
      <div
        ref={bottomDoorRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#08080a]/90 backdrop-blur-md border-t border-emerald-500/25 z-20 flex flex-col justify-between p-6 will-change-transform shadow-2xl"
      >
        <div className="flex justify-center items-center w-full pt-4">
          <canvas ref={hudCanvasRef} className="w-[340px] h-[60px] opacity-80" />
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center space-x-2 text-[11px]">
            <ConsolePromptIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span className="text-zinc-200 truncate max-w-xs sm:max-w-md">{bootLog}</span>
          </div>

          <button
            onClick={skipIntro}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded border border-white/[0.12] bg-zinc-900/90 hover:bg-emerald-500 hover:text-zinc-950 hover:border-emerald-400 text-zinc-200 text-xs transition-colors active:scale-95 shadow-lg cursor-pointer"
          >
            <span>{t.preloader.skip}</span>
            <CloseCrossIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Center Cinematic Overlay Elements & Kinetic Typography */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none p-6">
        <div className="font-mono text-7xl sm:text-9xl md:text-[11rem] font-bold tracking-tighter text-zinc-100/90 select-none">
          {progress.toString().padStart(2, "0")}
          <span className="text-emerald-400 text-4xl sm:text-6xl md:text-7xl font-light ml-2">
            %
          </span>
        </div>

        <div ref={titleLockupRef} className="text-center mt-6 space-y-2 flex flex-col items-center">
          <BrandMark className="w-7 h-7 text-zinc-100 mb-1" />
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-100">
            {identity.name.toUpperCase()}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-mono text-zinc-400">
            <span className="text-emerald-400 font-medium">{t.preloader.architectTag}</span>
            <span className="text-zinc-600">//</span>
            <span>{identity.education.fieldCode}</span>
            <span className="text-zinc-600">//</span>
            <span className="text-zinc-300">{identity.telemetry.currentTPS}</span>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
          <div className="w-[520px] h-[520px] border border-white/[0.08] rounded-full flex items-center justify-center">
            <div className="w-[360px] h-[360px] border border-emerald-500/25 border-dashed rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
