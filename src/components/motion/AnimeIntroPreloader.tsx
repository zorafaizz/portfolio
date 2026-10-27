"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { Terminal, Radio, X, Compass } from "lucide-react";

export function AnimeIntroPreloader() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bootLog, setBootLog] = useState<string>("SYSTEM_IDLE");

  const canvas3DRef = useRef<HTMLCanvasElement | null>(null);
  const hudCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const titleLockupRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const startIntro = useCallback(() => {
    setIsVisible(true);
    setProgress(0);

    const container = containerRef.current;
    const titleLockup = titleLockupRef.current;

    if (container) {
      gsap.set(container, { opacity: 1, scale: 1 });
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

    const logs = [
      "INITIALIZING TKJ-KERNEL 6.8 // x86_64_SMP",
      "RECONSTRUCTING HIGH-DENSITY 3D PARTICLE CELESTIAL DRAGON",
      "SYNCHRONIZING CONSTELLATION WIREFRAME & VIOLET OPTICS",
      "COMPUTING ASCENDING SERPENTINE FLIGHT TRAJECTORY",
      "WARP SPEED ENGAGED // SYSTEMS NOMINAL",
      "AUTHENTICATED // SULTAN FAIZ AR RASYID",
    ];

    logs.forEach((log, i) => {
      tl.add(() => {
        setBootLog(log);
      }, i * 0.35);
    });

    const progressObj = { val: 0 };
    tl.to(
      progressObj,
      {
        val: 100,
        duration: 2.8,
        ease: "power2.inOut",
        onUpdate: () => {
          setProgress(Math.round(progressObj.val));
        },
      },
      1.0
    );

    if (titleLockup) {
      tl.fromTo(
        titleLockup,
        { scale: 0.88, opacity: 0, y: 35 },
        { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        3.2
      );
    }

    if (container) {
      tl.to(
        container,
        {
          opacity: 0,
          scale: 1.05,
          duration: 0.65,
          ease: "power2.inOut",
        },
        5.0
      );
    }
  }, []);

  const skipIntro = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    const container = containerRef.current;

    if (container) {
      gsap.to(container, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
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
    try {
      const seen = sessionStorage.getItem("portfolio_intro_seen");
      if (!seen) {
        startIntro();
      }
    } catch {
      startIntro();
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

  // -----------------------------------------------------------------
  // THREE.JS HIGH-DENSITY 3D PARTICLE CONSTELLATION DRAGON
  // -----------------------------------------------------------------
  useEffect(() => {
    if (!isVisible) return;
    const canvas = canvas3DRef.current;
    if (!canvas) return;

    let animId: number;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;

    // Gyroscope & Mouse Parallax Values
    let targetGyroX = 0;
    let targetGyroY = 0;
    let currentGyroX = 0;
    let currentGyroY = 0;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        // gamma: left-to-right tilt [-90, 90]
        // beta: front-to-back tilt [-180, 180] (holding phone upright is ~45-55 deg)
        const normGamma = THREE.MathUtils.clamp(e.gamma / 30, -1.2, 1.2);
        const normBeta = THREE.MathUtils.clamp((e.beta - 50) / 30, -1.2, 1.2);
        targetGyroY = normGamma * 0.65;
        targetGyroX = normBeta * 0.45;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetGyroY = nx * 0.55;
      targetGyroX = ny * 0.38;
    };

    window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 1000);

      // Camera positioned to frame the complete dragon head & antlers perfectly
      const isMobile = window.innerWidth < 768;
      const camZ = isMobile ? 22.0 : 17.0;
      camera.position.set(0, 0, camZ);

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

      // Scale model proportionally so the whole silhouette fits with breathing room
      const modelScale = isMobile ? 0.62 : 0.85;
      dragonGroup.scale.set(modelScale, modelScale, modelScale);

      const particlePositions: number[] = [];
      const particleColors: number[] = [];
      const particleSizes: number[] = [];
      const linePositions: number[] = [];

      const addPt = (x: number, y: number, z: number, color: THREE.Color, size = 1.0) => {
        particlePositions.push(x, y, z);
        particleColors.push(color.r, color.g, color.b);
        particleSizes.push(size);
      };

      const addLine = (p1: [number, number, number], p2: [number, number, number]) => {
        linePositions.push(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
      };

      const cWhite = new THREE.Color("#ffffff");
      const cSilver = new THREE.Color("#e4e4e7");
      const cCyan = new THREE.Color("#38bdf8");
      const cViolet = new THREE.Color("#8b5cf6");
      const cDeepIndigo = new THREE.Color("#6366f1");
      const cEmerald = new THREE.Color("#10b981");

      // 1. Long Contoured Snout, Muzzle & Nostrils
      const snoutNodes: [number, number, number][] = [];
      for (let i = 0; i < 750; i++) {
        const u = Math.random();
        const z = 0.4 + u * 3.6;
        const rad = (1.25 - u * 0.4) * (0.6 + Math.random() * 0.5);
        const theta = Math.random() * Math.PI * 2;
        const x = Math.cos(theta) * rad * 1.35;
        const y = Math.sin(theta) * rad * 0.85 - 0.25;

        const col = Math.random() > 0.35 ? cSilver : cViolet;
        addPt(x, y, z, col, 1.4);

        if (i % 25 === 0) snoutNodes.push([x, y, z]);
      }

      for (let i = 0; i < snoutNodes.length - 1; i++) {
        addLine(snoutNodes[i], snoutNodes[i + 1]);
      }

      // 2. Cranium & Forehead Dome
      const craniumNodes: [number, number, number][] = [];
      for (let i = 0; i < 900; i++) {
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = Math.random() * Math.PI * 2;
        const r = 1.7 + Math.random() * 0.45;
        const x = r * Math.sin(phi) * Math.cos(theta) * 1.15;
        const y = r * Math.sin(phi) * Math.sin(theta) * 0.95 + 0.6;
        const z = r * Math.cos(phi) * 1.25 - 0.35;

        const col = Math.random() > 0.3 ? cWhite : cViolet;
        addPt(x, y, z, col, 1.6);

        if (i % 30 === 0) craniumNodes.push([x, y, z]);
      }

      for (let i = 0; i < craniumNodes.length - 1; i++) {
        addLine(craniumNodes[i], craniumNodes[i + 1]);
      }

      // 3. Central Forehead Lotus/Flame Crest
      for (let tier = 0; tier < 5; tier++) {
        let prevL: [number, number, number] | null = null;
        let prevR: [number, number, number] | null = null;
        for (let i = 0; i < 90; i++) {
          const t = i / 90;
          const h = tier * 0.5 + t * 0.9;
          const curveX = Math.sin(t * Math.PI) * (0.35 + tier * 0.18);
          const z = 1.1 - tier * 0.25 - t * 0.45;

          addPt(curveX, 1.5 + h, z, cWhite, 1.8);
          addPt(-curveX, 1.5 + h, z, cWhite, 1.8);

          const curL: [number, number, number] = [curveX, 1.5 + h, z];
          const curR: [number, number, number] = [-curveX, 1.5 + h, z];
          if (prevL && i % 8 === 0) addLine(prevL, curL);
          if (prevR && i % 8 === 0) addLine(prevR, curR);
          prevL = curL;
          prevR = curR;
        }
      }

      // 4. Sweeping Antlers / Horns
      const hornPointsCount = 350;
      for (const side of [-1, 1]) {
        let prevHorn: [number, number, number] | null = null;
        for (let i = 0; i < hornPointsCount; i++) {
          const t = i / hornPointsCount;
          const hx = side * (0.95 + t * 3.2 + Math.sin(t * Math.PI * 2) * 0.35);
          const hy = 1.8 + t * 3.8 - t * t * 1.3;
          const hz = -0.5 - t * 3.8;

          const jitterX = (Math.random() - 0.5) * 0.2;
          const jitterY = (Math.random() - 0.5) * 0.2;
          const jitterZ = (Math.random() - 0.5) * 0.2;

          const col = t > 0.65 ? cEmerald : cWhite;
          addPt(hx + jitterX, hy + jitterY, hz + jitterZ, col, 1.7 + (1 - t) * 0.9);

          const curHorn: [number, number, number] = [hx, hy, hz];
          if (prevHorn && i % 6 === 0) {
            addLine(prevHorn, curHorn);
          }
          prevHorn = curHorn;

          if (i > 80 && i % 35 === 0) {
            let prevTine: [number, number, number] = curHorn;
            for (let b = 0; b < 30; b++) {
              const bt = b / 30;
              const bx = hx + side * (bt * 1.1);
              const by = hy + bt * 0.95;
              const bz = hz + bt * 0.5;
              addPt(bx, by, bz, cViolet, 1.3);

              const curTine: [number, number, number] = [bx, by, bz];
              if (b % 4 === 0) addLine(prevTine, curTine);
              prevTine = curTine;
            }
          }
        }
      }

      // 5. Piercing Almond Eyes (Deep Violet with Cyan Core)
      const eyeL = { x: -0.9, y: 0.55, z: 1.4 };
      const eyeR = { x: 0.9, y: 0.55, z: 1.4 };
      for (const eye of [eyeL, eyeR]) {
        for (let i = 0; i < 140; i++) {
          const ang = Math.random() * Math.PI * 2;
          const r = Math.random() * 0.32;
          addPt(eye.x + Math.cos(ang) * r, eye.y + Math.sin(ang) * (r * 0.5), eye.z + 0.1, cCyan, 2.5);
          addPt(eye.x + Math.cos(ang) * (r * 1.6), eye.y + Math.sin(ang) * (r * 0.8), eye.z, cViolet, 2.0);
        }
      }

      // 6. Long Undulating Whiskers / Barbels
      const barbelSplineCount = 260;
      for (const side of [-1, 1]) {
        let prevBarb: [number, number, number] | null = null;
        for (let i = 0; i < barbelSplineCount; i++) {
          const t = i / barbelSplineCount;
          const wx = side * (0.95 + Math.sin(t * 3.5) * 0.8 + t * 1.6);
          const wy = -0.35 - t * 3.2 + Math.cos(t * 4.0) * 0.7;
          const wz = 2.4 - t * 2.8;

          const col = Math.random() > 0.45 ? cWhite : cViolet;
          addPt(wx, wy, wz, col, 1.5);

          const curBarb: [number, number, number] = [wx, wy, wz];
          if (prevBarb && i % 5 === 0) addLine(prevBarb, curBarb);
          prevBarb = curBarb;
        }
      }

      // 7. Trailing Vertebrae Spine & Rib Rings
      const spineSegments = 36;
      for (let s = 0; s < spineSegments; s++) {
        const st = s / spineSegments;
        const sy = -0.6 - s * 0.42;
        const sz = -1.2 - s * 0.45;
        const sx = Math.sin(s * 0.42) * 0.4;

        const ringRad = 1.4 * (1 - st * 0.5);
        let prevRingPt: [number, number, number] | null = null;
        for (let r = 0; r < 40; r++) {
          const rang = (r / 40) * Math.PI * 2;
          const rx = sx + Math.cos(rang) * ringRad;
          const ry = sy + Math.sin(rang) * (ringRad * 0.7);
          const rz = sz;
          addPt(rx, ry, rz, s % 2 === 0 ? cSilver : cDeepIndigo, 1.2);

          const curRingPt: [number, number, number] = [rx, ry, rz];
          if (prevRingPt && r % 4 === 0) addLine(prevRingPt, curRingPt);
          prevRingPt = curRingPt;
        }
      }

      // 8. Ambient Stellar Dust
      for (let i = 0; i < 900; i++) {
        const ax = (Math.random() - 0.5) * 24;
        const ay = (Math.random() - 0.5) * 22;
        const az = (Math.random() - 0.5) * 18;
        addPt(ax, ay, az, Math.random() > 0.65 ? cEmerald : cViolet, 1.0);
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
          grad.addColorStop(0.25, "rgba(255,255,255,0.95)");
          grad.addColorStop(0.5, "rgba(160,180,255,0.5)");
          grad.addColorStop(1, "rgba(0,0,0,0)");
          c2d.fillStyle = grad;
          c2d.fillRect(0, 0, 64, 64);
        }
        return new THREE.CanvasTexture(cv);
      })();

      const pointsMaterial = new THREE.PointsMaterial({
        size: 0.42,
        vertexColors: true,
        map: pointTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particleSystem = new THREE.Points(geometry, pointsMaterial);
      dragonGroup.add(particleSystem);

      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color("#818cf8"),
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
      });
      const constellationMesh = new THREE.LineSegments(lineGeom, lineMat);
      dragonGroup.add(constellationMesh);

      // Starting Position: centered in full view, ready to ascend
      dragonGroup.position.set(0, -2.6, 0);
      dragonGroup.rotation.set(0.25, 0, 0);

      const handleResize = () => {
        if (!renderer || !camera) return;
        const mobile = window.innerWidth < 768;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.position.z = mobile ? 22.0 : 17.0;
        camera.updateProjectionMatrix();

        const newScale = mobile ? 0.62 : 0.85;
        dragonGroup.scale.set(newScale, newScale, newScale);
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", handleResize);

      const startTime = performance.now();
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const initialPositions = new Float32Array(posAttr.array);

      const render = (now: number) => {
        animId = requestAnimationFrame(render);
        const elapsed = (now - startTime) / 1000;

        // Smooth Gyroscope & Mouse Tracking LERP
        currentGyroX += (targetGyroX - currentGyroX) * 0.085;
        currentGyroY += (targetGyroY - currentGyroY) * 0.085;

        // Autonomous upward ascending flight: smoothly rises while fully readable
        const targetAscendY = -2.6 + elapsed * 1.85;
        dragonGroup.position.y += (targetAscendY - dragonGroup.position.y) * 0.085;

        // Dynamic Serpentine Weaving & Real-Time Gyroscope Tilt
        dragonGroup.rotation.x = (0.25 - Math.sin(elapsed * 1.3) * 0.08) + currentGyroX;
        dragonGroup.rotation.y = (Math.sin(elapsed * 0.85) * 0.22) + currentGyroY;
        dragonGroup.rotation.z = (Math.cos(elapsed * 0.65) * 0.12) + (currentGyroY * 0.25);

        // Camera subtly leans into tilt
        if (camera) {
          camera.position.x = currentGyroY * 1.2;
          camera.position.y = -currentGyroX * 0.8;
          camera.lookAt(0, dragonGroup.position.y * 0.3, 0);
        }

        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const initY = initialPositions[i + 1];
          const initZ = initialPositions[i + 2];
          arr[i + 1] = initY + Math.sin(elapsed * 3.5 + initZ * 0.9) * 0.035;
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
        window.removeEventListener("deviceorientation", handleOrientation);
        window.removeEventListener("pointermove", handlePointerMove);
        geometry.dispose();
        lineGeom.dispose();
        pointsMaterial.dispose();
        lineMat.dispose();
        pointTexture.dispose();
        if (renderer) renderer.dispose();
      };
    } catch {
      // Graceful fallback
    }
  }, [isVisible]);

  // -----------------------------------------------------------------
  // HUD FREQUENCY SPECTRUM CANVAS
  // -----------------------------------------------------------------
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

      ctx.strokeStyle = "rgba(16, 185, 129, 0.8)";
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

      ctx.strokeStyle = "rgba(228, 228, 231, 0.3)";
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
      className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden font-mono bg-[#050508] will-change-transform"
    >
      {/* 1. Creative Coding Fragments Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden text-[11px] leading-relaxed text-zinc-500 font-mono p-8 select-none flex justify-between">
        <div className="space-y-1">
          <p className="text-purple-400">const DRAGON_VERTEX_DENSITY = 6800;</p>
          <p>const KERNEL_ARCH = "x86_64_SMP";</p>
          <p>fn solve_celestial_trajectory() -&gt; Result&lt;Epsilon, Error&gt; &#123;</p>
          <p>&nbsp;&nbsp;let flight_vector = Vector3::new(0.0, 1.0, 0.45);</p>
          <p>&nbsp;&nbsp;let harmonic_undulation = (t * 1.3).sin();</p>
          <p>&nbsp;&nbsp;Ok(flight_vector * harmonic_undulation)</p>
          <p>&#125;</p>
          <p className="text-emerald-400">background: linear-gradient(to top, #050508, #0a0a10);</p>
          <p>color-scheme: dark;</p>
        </div>

        <div className="text-right space-y-1 hidden md:block">
          <p className="text-zinc-400">struct NeuralConstellation &#123;</p>
          <p>&nbsp;&nbsp;antlers: Vec&lt;Branch3D&gt;,</p>
          <p>&nbsp;&nbsp;optics_core: RGBAColor,</p>
          <p>&nbsp;&nbsp;barbels_spline: Curve3D,</p>
          <p>&#125;</p>
          <p className="text-purple-400">WIREGUARD_INTERFACE: wg0 [ACTIVE]</p>
          <p>MINECRAFT_TPS_ENGINE: 20.000 / 20.000</p>
        </div>
      </div>

      {/* 2. 3D WebGL Particle Dragon Canvas (Unobstructed Front) */}
      <canvas
        ref={canvas3DRef}
        className="absolute inset-0 z-10 w-full h-full pointer-events-none"
      />

      {/* 3. Ultra-Sleek Glass HUD Header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-6 py-4 flex items-center justify-between border-b border-white/[0.08] bg-zinc-950/40 backdrop-blur-sm text-xs text-zinc-400">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>3D_PARTICLE_CELESTIAL_DRAGON // ASCENDING</span>
          </span>
          <span className="text-zinc-600">//</span>
          <span className="text-zinc-200 font-medium">神龍顕現 // 空間起動</span>
        </div>

        <div className="flex items-center space-x-3 text-[11px] text-zinc-400">
          <span className="hidden sm:inline-flex items-center space-x-1 text-emerald-400">
            <Compass className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>GYROSCOPE_TILT_ACTIVE</span>
          </span>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <span>OPTICS: <strong className="text-purple-400">VIOLET-CYAN</strong></span>
        </div>
      </div>

      {/* 4. Center HUD Kinetic Countdown & Title Lockup */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none p-6">
        <div className="font-mono text-7xl sm:text-9xl md:text-[11rem] font-bold tracking-tighter text-zinc-100/90 select-none">
          {progress.toString().padStart(2, "0")}
          <span className="text-emerald-400 text-4xl sm:text-6xl md:text-7xl font-light ml-2">
            %
          </span>
        </div>

        <div ref={titleLockupRef} className="text-center mt-6 space-y-2">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-100">
            SULTAN FAIZ AR RASYID
          </h2>
          <div className="flex items-center justify-center space-x-3 text-xs sm:text-sm font-mono text-zinc-400">
            <span className="text-emerald-400 font-medium">SYSTEMS ARCHITECT</span>
            <span className="text-zinc-600">//</span>
            <span>GRADE 12 SMK TKJ</span>
            <span className="text-zinc-600">//</span>
            <span className="text-zinc-300">20.0 TPS CORE</span>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
          <div className="w-[540px] h-[540px] border border-white/[0.08] rounded-full flex items-center justify-center">
            <div className="w-[380px] h-[380px] border border-emerald-500/30 border-dashed rounded-full" />
          </div>
        </div>
      </div>

      {/* 5. Ultra-Sleek Glass HUD Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/[0.08] bg-zinc-950/40 backdrop-blur-sm text-xs text-zinc-500">
        <div className="flex items-center space-x-2 text-[11px]">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
          <span className="text-zinc-200 truncate max-w-xs sm:max-w-md">{bootLog}</span>
        </div>

        <div className="hidden md:flex items-center">
          <canvas ref={hudCanvasRef} className="w-[280px] h-[36px] opacity-75" />
        </div>

        <button
          onClick={skipIntro}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.12] bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs transition-colors shadow-lg cursor-pointer"
        >
          <span>LEWATI INTRO // ESC</span>
          <X className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
