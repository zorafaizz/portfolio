"use client";

import React, { useEffect, useRef, useState } from "react";

export type CreatureMode = "dragon" | "spider" | "off";

interface Point2D {
  x: number;
  y: number;
}

interface SpiderLeg {
  id: number;
  side: "left" | "right";
  index: number;
  baseOffset: Point2D;
  currentFoot: Point2D;
  targetFoot: Point2D;
  liftFoot: Point2D;
  stepProgress: number;
  isStepping: boolean;
  stepLength: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  dual?: boolean;
  isViolet?: boolean;
}

interface PoolParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  r: number;
  g: number;
  b: number;
}

interface WebShotState {
  active: boolean;
  targetX: number;
  targetY: number;
  life: number;
  maxLife: number;
}

const MAX_PARTICLES = 110;

export function CreatureFollower() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<CreatureMode>("dragon");
  const modeRef = useRef<CreatureMode>("dragon");

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isTouch || reduced) {
        setMode("off");
      }
    }
  }, []);

  useEffect(() => {
    const handleModeChange = (e: Event) => {
      const customEvent = e as CustomEvent<CreatureMode>;
      if (customEvent.detail) {
        setMode(customEvent.detail);
      }
    };

    window.addEventListener("creature-mode-change", handleModeChange);
    return () => {
      window.removeEventListener("creature-mode-change", handleModeChange);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    if (mode === "off") {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animFrame = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Pre-allocated ring-buffer particle pool (zero GC spikes)
    const particlePool: PoolParticle[] = Array.from({ length: MAX_PARTICLES }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 2,
      r: 16,
      g: 185,
      b: 129,
    }));
    let poolCursor = 0;

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      maxLife: number,
      size: number,
      r: number,
      g: number,
      b: number
    ) => {
      const p = particlePool[poolCursor];
      poolCursor = (poolCursor + 1) % MAX_PARTICLES;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = vx;
      p.vy = vy;
      p.life = maxLife;
      p.maxLife = maxLife;
      p.size = size;
      p.r = r;
      p.g = g;
      p.b = b;
    };

    const pointer: Point2D = { x: width * 0.5, y: height * 0.35 };
    const target: Point2D = { x: pointer.x, y: pointer.y };
    let hasPointerActivity = false;
    let lastActivityTime = performance.now();

    // Creature interaction states
    let dragonRoarTimer = 0;
    const webShot: WebShotState = {
      active: false,
      targetX: 0,
      targetY: 0,
      life: 0,
      maxLife: 0.75,
    };

    // Dragon 48-segment kinematic spine
    const DRAGON_SEGMENTS = 48;
    const SEGMENT_DISTANCE = 13.5;
    const dragonSpine: Point2D[] = [];
    const dragonAngles: number[] = [];
    for (let i = 0; i < DRAGON_SEGMENTS; i++) {
      dragonSpine.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
      dragonAngles.push(0);
    }
    const dragonVel: Point2D = { x: 0, y: 0 };

    const barbelLeft: Point2D[] = [
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
    ];
    const barbelRight: Point2D[] = [
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
    ];

    const clawFrontLeft: Point2D = { x: pointer.x, y: pointer.y };
    const clawFrontRight: Point2D = { x: pointer.x, y: pointer.y };
    const clawRearLeft: Point2D = { x: pointer.x, y: pointer.y };
    const clawRearRight: Point2D = { x: pointer.x, y: pointer.y };

    // Spider 8-leg IK state
    const spiderPos: Point2D = { x: pointer.x, y: pointer.y };
    let spiderAngle = 0;
    const spiderLegs: SpiderLeg[] = [];
    const shockwaves: ShockwaveRing[] = [];
    const LEG_COUNT = 8;

    for (let i = 0; i < LEG_COUNT; i++) {
      const isLeft = i < 4;
      const legIndex = isLeft ? i : i - 4;
      const angleOffset = isLeft
        ? -Math.PI * 0.5 - (legIndex - 1.5) * 0.36
        : Math.PI * 0.5 + (legIndex - 1.5) * 0.36;
      const radius = 72 + legIndex * 15;
      const initialPos = {
        x: spiderPos.x + Math.cos(angleOffset) * radius,
        y: spiderPos.y + Math.sin(angleOffset) * radius,
      };

      spiderLegs.push({
        id: i,
        side: isLeft ? "left" : "right",
        index: legIndex,
        baseOffset: {
          x: isLeft ? -16 : 16,
          y: (legIndex - 1.5) * 11,
        },
        currentFoot: { ...initialPos },
        targetFoot: { ...initialPos },
        liftFoot: { ...initialPos },
        stepProgress: 1,
        isStepping: false,
        stepLength: radius,
      });
    }

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      hasPointerActivity = true;
      lastActivityTime = performance.now();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        target.x = e.touches[0].clientX;
        target.y = e.touches[0].clientY;
        hasPointerActivity = true;
        lastActivityTime = performance.now();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      hasPointerActivity = true;
      lastActivityTime = performance.now();

      const activeMode = modeRef.current;
      if (activeMode === "dragon") {
        dragonRoarTimer = 0.65;
        const head = dragonSpine[0];
        const heading = dragonAngles[0] + Math.PI;
        // Directional plasma breath cone (28 embers)
        for (let k = 0; k < 28; k++) {
          const spread = (Math.random() - 0.5) * 0.72;
          const spd = 210 + Math.random() * 290;
          const tone = k % 5 === 0 ? [245, 158, 11] : k % 3 === 0 ? [139, 92, 246] : [52, 211, 153];
          spawnParticle(
            head.x + Math.cos(heading) * 20,
            head.y + Math.sin(heading) * 20,
            Math.cos(heading + spread) * spd,
            Math.sin(heading + spread) * spd,
            0.42 + Math.random() * 0.35,
            1.8 + Math.random() * 2.4,
            tone[0],
            tone[1],
            tone[2]
          );
        }
        if (shockwaves.length < 18) {
          shockwaves.push({
            x: head.x,
            y: head.y,
            radius: 10,
            maxRadius: 96,
            alpha: 0.92,
            dual: true,
            isViolet: false,
          });
        }
      } else if (activeMode === "spider") {
        webShot.active = true;
        webShot.targetX = e.clientX;
        webShot.targetY = e.clientY;
        webShot.life = webShot.maxLife;

        // Subtle chassis recoil opposite the shot
        const shotAng = Math.atan2(e.clientY - spiderPos.y, e.clientX - spiderPos.x);
        spiderPos.x -= Math.cos(shotAng) * 7;
        spiderPos.y -= Math.sin(shotAng) * 7;

        for (let k = 0; k < 18; k++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 80 + Math.random() * 170;
          const tone = k % 3 === 0 ? [139, 92, 246] : [52, 211, 153];
          spawnParticle(
            e.clientX,
            e.clientY,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            0.35 + Math.random() * 0.3,
            1.6 + Math.random() * 1.8,
            tone[0],
            tone[1],
            tone[2]
          );
        }
        if (shockwaves.length < 18) {
          shockwaves.push({
            x: e.clientX,
            y: e.clientY,
            radius: 4,
            maxRadius: 48,
            alpha: 0.9,
            dual: true,
            isViolet: true,
          });
        }
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let isVisible = true;
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let prevTime = performance.now();

    const solve2BoneIK = (
      base: Point2D,
      targetPos: Point2D,
      length1: number,
      length2: number,
      bendDirection: number
    ): Point2D => {
      const dx = targetPos.x - base.x;
      const dy = targetPos.y - base.y;
      const dist = Math.hypot(dx, dy);
      const clampedDist = Math.min(Math.max(dist, 10), length1 + length2 - 2);

      const baseAngle = Math.atan2(dy, dx);
      const cosAngle1 =
        (length1 * length1 + clampedDist * clampedDist - length2 * length2) /
        (2 * length1 * clampedDist);
      const angleOffset = Math.acos(Math.min(Math.max(cosAngle1, -1), 1));
      const jointAngle = baseAngle + bendDirection * angleOffset;

      return {
        x: base.x + Math.cos(jointAngle) * length1,
        y: base.y + Math.sin(jointAngle) * length1,
      };
    };

    const drawTaperedArmorSegment = (
      ax: number,
      ay: number,
      bx: number,
      by: number,
      wStart: number,
      wEnd: number,
      veinColor: string
    ) => {
      const ang = Math.atan2(by - ay, bx - ax);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);

      ctx.beginPath();
      ctx.moveTo(ax + nx * wStart, ay + ny * wStart);
      ctx.lineTo(bx + nx * wEnd, by + ny * wEnd);
      ctx.lineTo(bx - nx * wEnd, by - ny * wEnd);
      ctx.lineTo(ax - nx * wStart, ay - ny * wStart);
      ctx.closePath();

      ctx.fillStyle = "#121318";
      ctx.fill();
      ctx.strokeStyle = "rgba(228, 228, 231, 0.72)";
      ctx.lineWidth = 1.15;
      ctx.stroke();

      // Inner bioluminescent hydraulic vein
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.strokeStyle = veinColor;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    const renderLoop = (time: number) => {
      animFrame = requestAnimationFrame(renderLoop);
      if (!isVisible) return;

      const dt = Math.min(Math.max((time - prevTime) / 1000, 0.001), 0.08);
      prevTime = time;

      ctx.clearRect(0, 0, width, height);

      const currentMode = modeRef.current;
      if (currentMode === "off") return;

      if (dragonRoarTimer > 0) {
        dragonRoarTimer = Math.max(0, dragonRoarTimer - dt);
      }
      if (webShot.active) {
        webShot.life -= dt;
        if (webShot.life <= 0) {
          webShot.active = false;
        }
      }

      const idleTime = time - lastActivityTime;
      const effectiveTarget = { ...target };
      if (!hasPointerActivity || idleTime > 3500) {
        const tSec = time * 0.001;
        effectiveTarget.x =
          width * 0.5 + Math.sin(tSec * 0.65) * (width * 0.34) + Math.cos(tSec * 1.4) * 75;
        effectiveTarget.y =
          height * 0.48 + Math.cos(tSec * 0.55) * (height * 0.28) + Math.sin(tSec * 1.2) * 52;
      }

      // ====================================================
      // MODE 1: APEX BIOMECH LEVIATHAN (48 SEGMENTS)
      // ====================================================
      if (currentMode === "dragon") {
        const headTargetDistX = effectiveTarget.x - dragonSpine[0].x;
        const headTargetDistY = effectiveTarget.y - dragonSpine[0].y;

        dragonVel.x += (headTargetDistX * 0.062 - dragonVel.x) * 0.16;
        dragonVel.y += (headTargetDistY * 0.062 - dragonVel.y) * 0.16;

        dragonSpine[0].x += dragonVel.x;
        dragonSpine[0].y += dragonVel.y;

        const currentSpeed = Math.hypot(dragonVel.x, dragonVel.y);
        const undulationSpeed = 0.0072 + Math.min(currentSpeed * 0.0005, 0.0085);
        const slitherAmp = Math.min(1.9 + currentSpeed * 0.12, 3.3);

        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          const prev = dragonSpine[i - 1];
          const curr = dragonSpine[i];

          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          let angle = Math.atan2(dy, dx);

          angle += Math.sin(time * undulationSpeed - i * 0.26) * slitherAmp * (i / DRAGON_SEGMENTS) * 0.11;

          curr.x = prev.x + Math.cos(angle) * SEGMENT_DISTANCE;
          curr.y = prev.y + Math.sin(angle) * SEGMENT_DISTANCE;

          dragonAngles[i] = angle;
        }
        dragonAngles[0] = Math.atan2(dragonVel.y, dragonVel.x);

        // Emit subtle ambient plasma micro-embers from tail tip
        if (Math.random() < 0.35 + Math.min(currentSpeed * 0.02, 0.4)) {
          const tail = dragonSpine[DRAGON_SEGMENTS - 1];
          const isViolet = Math.random() < 0.32;
          spawnParticle(
            tail.x + (Math.random() - 0.5) * 6,
            tail.y + (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 24,
            (Math.random() - 0.5) * 24 - 12,
            0.45 + Math.random() * 0.3,
            1.4 + Math.random() * 1.4,
            isViolet ? 139 : 16,
            isViolet ? 92 : 185,
            isViolet ? 246 : 129
          );
        }

        // 4 Articulated Claw Limbs
        const drawClawLimb = (
          segIndex: number,
          side: "left" | "right",
          clawTargetRef: Point2D,
          upperLen: number,
          lowerLen: number
        ) => {
          const spinePt = dragonSpine[segIndex];
          const spineAng = dragonAngles[segIndex];
          const isLeft = side === "left";
          const normalAng = spineAng + (isLeft ? -Math.PI * 0.5 : Math.PI * 0.5);

          const shoulderPos: Point2D = {
            x: spinePt.x + Math.cos(normalAng) * 16,
            y: spinePt.y + Math.sin(normalAng) * 16,
          };

          const reachOffsetAng = normalAng + Math.sin(time * 0.005 + segIndex) * 0.36;
          const desiredFootPos: Point2D = {
            x: shoulderPos.x + Math.cos(reachOffsetAng) * (upperLen + lowerLen * 0.76),
            y: shoulderPos.y + Math.sin(reachOffsetAng) * (upperLen + lowerLen * 0.76),
          };

          clawTargetRef.x += (desiredFootPos.x - clawTargetRef.x) * 0.18;
          clawTargetRef.y += (desiredFootPos.y - clawTargetRef.y) * 0.18;

          const elbowPos = solve2BoneIK(
            shoulderPos,
            clawTargetRef,
            upperLen,
            lowerLen,
            isLeft ? -1 : 1
          );

          drawTaperedArmorSegment(
            shoulderPos.x,
            shoulderPos.y,
            elbowPos.x,
            elbowPos.y,
            3.4,
            2.4,
            "rgba(16, 185, 129, 0.7)"
          );
          drawTaperedArmorSegment(
            elbowPos.x,
            elbowPos.y,
            clawTargetRef.x,
            clawTargetRef.y,
            2.4,
            1.5,
            "rgba(139, 92, 246, 0.65)"
          );

          ctx.fillStyle = "#34d399";
          ctx.beginPath();
          ctx.arc(elbowPos.x, elbowPos.y, 2.5, 0, Math.PI * 2);
          ctx.fill();

          const footAngle = Math.atan2(clawTargetRef.y - elbowPos.y, clawTargetRef.x - elbowPos.x);
          const talonLength = 12;
          for (const spread of [-0.45, 0, 0.45]) {
            const talonAngle = footAngle + spread;
            ctx.strokeStyle = "#f4f4f5";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(clawTargetRef.x, clawTargetRef.y);
            ctx.lineTo(
              clawTargetRef.x + Math.cos(talonAngle) * talonLength,
              clawTargetRef.y + Math.sin(talonAngle) * talonLength
            );
            ctx.stroke();
          }
        };

        drawClawLimb(6, "left", clawFrontLeft, 27, 29);
        drawClawLimb(6, "right", clawFrontRight, 27, 29);
        drawClawLimb(19, "left", clawRearLeft, 28, 30);
        drawClawLimb(19, "right", clawRearRight, 28, 30);

        // Holographic Translucent Gradient Wings
        const wingPivot = dragonSpine[5];
        const wingAngle = dragonAngles[5];
        const flapAmp = 0.38 + Math.min(currentSpeed * 0.02, 0.22);
        const flapCycle = Math.sin(time * 0.0075) * flapAmp;
        const flightSpread = Math.min(0.28 + currentSpeed * 0.04, 0.65);

        ctx.save();
        ctx.translate(wingPivot.x, wingPivot.y);
        ctx.rotate(wingAngle);

        for (const isLeft of [true, false]) {
          ctx.save();
          const baseSideAngle = isLeft ? -Math.PI * 0.5 + flapCycle : Math.PI * 0.5 - flapCycle;
          ctx.rotate(baseSideAngle);

          const humerusLen = 44;
          const elbowX = humerusLen * 0.9;
          const elbowY = isLeft ? -humerusLen * 0.36 : humerusLen * 0.36;

          const forearmLen = 50;
          const carpusX = elbowX + forearmLen * 0.95;
          const carpusY = elbowY + (isLeft ? -forearmLen * 0.2 : forearmLen * 0.2);

          const fingerLengths = [98, 120, 108, 88, 68];
          const fingerBaseAngles = isLeft
            ? [-0.72, -0.35, 0.0, 0.34, 0.68]
            : [0.72, 0.35, 0.0, -0.34, -0.68];

          const fingerTips: Point2D[] = [];
          for (let f = 0; f < 5; f++) {
            const fAngle = fingerBaseAngles[f] * flightSpread;
            const fLen = fingerLengths[f];
            fingerTips.push({
              x: carpusX + Math.cos(fAngle) * fLen,
              y: carpusY + Math.sin(fAngle) * fLen,
            });
          }

          const wingGrad = ctx.createLinearGradient(0, 0, carpusX + 95, 0);
          wingGrad.addColorStop(0, "rgba(16, 185, 129, 0.16)");
          wingGrad.addColorStop(0.55, "rgba(52, 211, 153, 0.09)");
          wingGrad.addColorStop(1, "rgba(139, 92, 246, 0.14)");

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(elbowX, elbowY);
          ctx.lineTo(carpusX, carpusY);
          for (let f = 0; f < 5; f++) {
            ctx.lineTo(fingerTips[f].x, fingerTips[f].y);
          }
          ctx.lineTo(0, isLeft ? 16 : -16);
          ctx.closePath();
          ctx.fillStyle = wingGrad;
          ctx.fill();
          ctx.strokeStyle = "rgba(52, 211, 153, 0.36)";
          ctx.lineWidth = 1;
          ctx.stroke();

          // Wing spars
          ctx.strokeStyle = "rgba(244, 244, 245, 0.8)";
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(elbowX, elbowY);
          ctx.lineTo(carpusX, carpusY);
          ctx.stroke();

          for (let f = 0; f < 5; f++) {
            ctx.strokeStyle = f % 2 === 0 ? "rgba(52, 211, 153, 0.55)" : "rgba(167, 139, 250, 0.55)";
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(carpusX, carpusY);
            ctx.lineTo(fingerTips[f].x, fingerTips[f].y);
            ctx.stroke();

            ctx.fillStyle = f % 2 === 0 ? "#34d399" : "#a78bfa";
            ctx.beginPath();
            ctx.arc(fingerTips[f].x, fingerTips[f].y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = "#34d399";
          ctx.beginPath();
          ctx.arc(elbowX, elbowY, 2.8, 0, Math.PI * 2);
          ctx.arc(carpusX, carpusY, 2.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
        ctx.restore();

        // 48 Vertebrae with Traveling Bioluminescent Wave & Obsidian Armor Plates
        for (let i = DRAGON_SEGMENTS - 1; i >= 1; i--) {
          const pt = dragonSpine[i];
          const ang = dragonAngles[i];
          const progress = 1 - i / DRAGON_SEGMENTS;
          const segRadius = Math.max(2.2, 15 * Math.sin(progress * Math.PI));
          const wave = 0.5 + 0.5 * Math.sin(time * 0.006 - i * 0.25);

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(ang);

          // Vertebral chitin/titanium ring
          ctx.strokeStyle = i % 2 === 0 ? "rgba(228, 228, 231, 0.65)" : "rgba(161, 161, 170, 0.38)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(0, 0, segRadius * 0.72, segRadius * 0.46, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Shaded obsidian-titanium dorsal scale plate
          ctx.fillStyle = "#111216";
          ctx.strokeStyle = `rgba(${Math.round(16 + wave * 123)}, ${Math.round(185 - wave * 93)}, ${Math.round(129 + wave * 117)}, 0.72)`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(-segRadius * 0.48, 0);
          ctx.lineTo(0, -segRadius * 0.95);
          ctx.lineTo(segRadius * 0.48, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Bioluminescent core dot per scale
          ctx.fillStyle = `rgba(${Math.round(52 + wave * 115)}, ${Math.round(211 - wave * 72)}, ${Math.round(153 + wave * 97)}, ${(0.45 + wave * 0.45).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(0, -segRadius * 0.38, Math.max(1, segRadius * 0.14), 0, Math.PI * 2);
          ctx.fill();

          // Curved ribs
          if (i >= 3 && i <= 36) {
            const ribWidth = segRadius * 2.35;
            ctx.strokeStyle = "rgba(244, 244, 245, 0.36)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-segRadius * 0.26, -ribWidth);
            ctx.lineTo(0, -segRadius * 0.46);
            ctx.lineTo(segRadius * 0.26, -ribWidth);

            ctx.moveTo(-segRadius * 0.26, ribWidth);
            ctx.lineTo(0, segRadius * 0.46);
            ctx.lineTo(segRadius * 0.26, ribWidth);
            ctx.stroke();
          }

          // Energized twin-edged tail plasma glaive
          if (i >= DRAGON_SEGMENTS - 3) {
            ctx.fillStyle = "#0e1015";
            ctx.strokeStyle = i === DRAGON_SEGMENTS - 1 ? "#34d399" : "#8b5cf6";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, -20);
            ctx.lineTo(28, 0);
            ctx.lineTo(0, 20);
            ctx.lineTo(-9, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          ctx.restore();
        }

        // Neural spine energy conduit
        ctx.beginPath();
        ctx.moveTo(dragonSpine[0].x, dragonSpine[0].y);
        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          ctx.lineTo(dragonSpine[i].x, dragonSpine[i].y);
        }
        ctx.strokeStyle = "rgba(52, 211, 153, 0.6)";
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Sculpted Horned Cyber-Skull
        const head = dragonSpine[0];
        const headAngle = dragonAngles[0];
        const roarRatio = dragonRoarTimer / 0.65;

        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(headAngle + Math.PI);

        // Inner plasma core when roaring
        if (roarRatio > 0) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const roarGrad = ctx.createRadialGradient(22, 0, 2, 22, 0, 32 * roarRatio + 10);
          roarGrad.addColorStop(0, `rgba(52, 211, 153, ${(0.85 * roarRatio).toFixed(2)})`);
          roarGrad.addColorStop(0.5, `rgba(139, 92, 246, ${(0.45 * roarRatio).toFixed(2)})`);
          roarGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = roarGrad;
          ctx.beginPath();
          ctx.arc(22, 0, 32 * roarRatio + 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Articulated Lower Jaw
        const jawOpenAmount = Math.min(currentSpeed * 0.05, 0.35) + roarRatio * 0.42;
        ctx.save();
        ctx.rotate(jawOpenAmount);
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(26, 6);
        ctx.lineTo(18, 11);
        ctx.lineTo(-4, 8);
        ctx.closePath();
        ctx.fillStyle = "#111115";
        ctx.fill();
        ctx.strokeStyle = roarRatio > 0 ? "#34d399" : "rgba(228, 228, 231, 0.72)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.restore();

        // Swept Twin Glowing Horns
        ctx.strokeStyle = "#8b5cf6";
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(-8, -14);
        ctx.quadraticCurveTo(-24, -24, -36, -18);
        ctx.moveTo(-8, 14);
        ctx.quadraticCurveTo(-24, 24, -36, 18);
        ctx.stroke();

        // Main Armored Cranium
        ctx.beginPath();
        ctx.moveTo(31, 0);
        ctx.lineTo(15, -11);
        ctx.lineTo(-15, -19);
        ctx.lineTo(-7, -8);
        ctx.lineTo(-22, -11);
        ctx.lineTo(-11, -2);
        ctx.lineTo(-20, 0);
        ctx.lineTo(-11, 2);
        ctx.lineTo(-22, 11);
        ctx.lineTo(-7, 8);
        ctx.lineTo(-15, 19);
        ctx.lineTo(15, 11);
        ctx.closePath();
        ctx.fillStyle = "#111217";
        ctx.fill();
        ctx.strokeStyle = "#f4f4f5";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Dual Glowing Optic Slits
        ctx.save();
        ctx.fillStyle = roarRatio > 0 ? "#f59e0b" : "#34d399";
        ctx.beginPath();
        ctx.ellipse(10, -5.5, 4.2, 1.8, -0.25, 0, Math.PI * 2);
        ctx.ellipse(10, 5.5, 4.2, 1.8, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const snoutL: Point2D = { x: 28, y: -4 };
        const snoutR: Point2D = { x: 28, y: 4 };
        ctx.restore();

        // Glowing Sensory Barbels
        const cosH = Math.cos(headAngle + Math.PI);
        const sinH = Math.sin(headAngle + Math.PI);

        const worldSnoutL: Point2D = {
          x: head.x + snoutL.x * cosH - snoutL.y * sinH,
          y: head.y + snoutL.x * sinH + snoutL.y * cosH,
        };
        const worldSnoutR: Point2D = {
          x: head.x + snoutR.x * cosH - snoutR.y * sinH,
          y: head.y + snoutR.x * sinH + snoutR.y * cosH,
        };

        const updateBarbel = (nodes: Point2D[], root: Point2D) => {
          nodes[0].x = root.x;
          nodes[0].y = root.y;
          for (let b = 1; b < nodes.length; b++) {
            nodes[b].x += (nodes[b - 1].x - nodes[b].x) * 0.26;
            nodes[b].y += (nodes[b - 1].y - nodes[b].y) * 0.26;
          }

          ctx.beginPath();
          ctx.moveTo(nodes[0].x, nodes[0].y);
          for (let b = 1; b < nodes.length; b++) {
            ctx.lineTo(nodes[b].x, nodes[b].y);
          }
          ctx.strokeStyle = "rgba(52, 211, 153, 0.72)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        };

        updateBarbel(barbelLeft, worldSnoutL);
        updateBarbel(barbelRight, worldSnoutR);
      } else if (currentMode === "spider") {
        // ====================================================
        // MODE 2: APEX TACTICAL CYBER-ARACHNID (8-LEG 3-JOINT IK)
        // ====================================================
        const dx = effectiveTarget.x - spiderPos.x;
        const dy = effectiveTarget.y - spiderPos.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 2) {
          spiderPos.x += dx * 0.065;
          spiderPos.y += dy * 0.065;
          const targetAngle = Math.atan2(dy, dx);
          const angleDiff = Math.atan2(
            Math.sin(targetAngle - spiderAngle),
            Math.cos(targetAngle - spiderAngle)
          );
          spiderAngle += angleDiff * 0.09;
        }

        const cosA = Math.cos(spiderAngle);
        const sinA = Math.sin(spiderAngle);

        // Luminous Cyber-Silk Laser Tether on click
        if (webShot.active) {
          const alpha = Math.max(0, webShot.life / webShot.maxLife);
          const headX = spiderPos.x + cosA * 16;
          const headY = spiderPos.y + sinA * 16;

          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.strokeStyle = `rgba(52, 211, 153, ${(alpha * 0.85).toFixed(2)})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(headX, headY);
          ctx.lineTo(webShot.targetX, webShot.targetY);
          ctx.stroke();

          ctx.strokeStyle = `rgba(139, 92, 246, ${(alpha * 0.75).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.moveTo(headX, headY);
          ctx.lineTo(webShot.targetX, webShot.targetY);
          ctx.stroke();
          ctx.restore();
        }

        // 3D Ground Drop Shadow beneath arachnid body
        ctx.save();
        ctx.translate(spiderPos.x + 6, spiderPos.y + 11);
        ctx.rotate(spiderAngle);
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath();
        ctx.ellipse(-16, 0, 26, 20, 0, 0, Math.PI * 2);
        ctx.ellipse(2, 0, 14, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 8 Articulated Heavy Tapered Hydraulic Legs
        spiderLegs.forEach((leg) => {
          const baseWorld = {
            x: spiderPos.x + leg.baseOffset.x * cosA - leg.baseOffset.y * sinA,
            y: spiderPos.y + leg.baseOffset.x * sinA + leg.baseOffset.y * cosA,
          };

          const legReach = 70 + leg.index * 15;
          const sideAngle = leg.side === "left" ? -Math.PI * 0.5 : Math.PI * 0.5;
          const fwdBias = (1.5 - leg.index) * 0.36;
          const idealAngle = spiderAngle + sideAngle + fwdBias;

          const idealFoot = {
            x: spiderPos.x + Math.cos(idealAngle) * legReach,
            y: spiderPos.y + Math.sin(idealAngle) * legReach,
          };

          const stretch = Math.hypot(
            leg.currentFoot.x - idealFoot.x,
            leg.currentFoot.y - idealFoot.y
          );

          const groupCanStep =
            (leg.id % 2 === 0 && Math.floor(time / 170) % 2 === 0) ||
            (leg.id % 2 !== 0 && Math.floor(time / 170) % 2 !== 0);

          if (!leg.isStepping && stretch > 32 && groupCanStep) {
            leg.isStepping = true;
            leg.stepProgress = 0;
            leg.liftFoot = { ...leg.currentFoot };
            leg.targetFoot = {
              x: idealFoot.x + (dx > 0 ? 15 : -15),
              y: idealFoot.y + (dy > 0 ? 15 : -15),
            };
          }

          if (leg.isStepping) {
            leg.stepProgress += dt * 5.0;
            if (leg.stepProgress >= 1) {
              leg.stepProgress = 1;
              leg.isStepping = false;
              leg.currentFoot = { ...leg.targetFoot };

              if (shockwaves.length < 18) {
                shockwaves.push({
                  x: leg.currentFoot.x,
                  y: leg.currentFoot.y,
                  radius: 3,
                  maxRadius: 26,
                  alpha: 0.85,
                  dual: true,
                  isViolet: leg.id % 2 === 1,
                });
              }

              // 3 micro-sparks on foot contact
              for (let s = 0; s < 3; s++) {
                const sa = Math.random() * Math.PI * 2;
                const sp = 35 + Math.random() * 55;
                spawnParticle(
                  leg.currentFoot.x,
                  leg.currentFoot.y,
                  Math.cos(sa) * sp,
                  Math.sin(sa) * sp,
                  0.24,
                  1.3,
                  52,
                  211,
                  153
                );
              }
            } else {
              const p = leg.stepProgress;
              const lift = Math.sin(p * Math.PI) * 19;
              leg.currentFoot.x = leg.liftFoot.x + (leg.targetFoot.x - leg.liftFoot.x) * p;
              leg.currentFoot.y =
                leg.liftFoot.y + (leg.targetFoot.y - leg.liftFoot.y) * p - lift;
            }
          }

          const coxaLen = 15;
          const coxaAngle = Math.atan2(
            leg.currentFoot.y - baseWorld.y,
            leg.currentFoot.x - baseWorld.x
          );
          const hipPos = {
            x: baseWorld.x + Math.cos(coxaAngle) * coxaLen,
            y: baseWorld.y + Math.sin(coxaAngle) * coxaLen,
          };

          const femurLength = 40 + leg.index * 4;
          const tibiaLength = 50 + leg.index * 4;
          const kneeWorld = solve2BoneIK(
            hipPos,
            leg.currentFoot,
            femurLength,
            tibiaLength,
            leg.side === "left" ? -1 : 1
          );

          // Ground contact foot shadow
          ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
          ctx.beginPath();
          ctx.arc(leg.currentFoot.x + 2, leg.currentFoot.y + 4, 3.2, 0, Math.PI * 2);
          ctx.fill();

          // Tapered Femur & Tibia Armor Polygons
          drawTaperedArmorSegment(
            hipPos.x,
            hipPos.y,
            kneeWorld.x,
            kneeWorld.y,
            3.6,
            2.6,
            "rgba(52, 211, 153, 0.72)"
          );
          drawTaperedArmorSegment(
            kneeWorld.x,
            kneeWorld.y,
            leg.currentFoot.x,
            leg.currentFoot.y,
            2.6,
            1.2,
            leg.id % 2 === 0 ? "rgba(16, 185, 129, 0.7)" : "rgba(245, 158, 11, 0.65)"
          );

          // Servo joint nodes
          ctx.fillStyle = "#34d399";
          ctx.beginPath();
          ctx.arc(hipPos.x, hipPos.y, 2.3, 0, Math.PI * 2);
          ctx.arc(kneeWorld.x, kneeWorld.y, 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#f4f4f5";
          ctx.beginPath();
          ctx.arc(leg.currentFoot.x, leg.currentFoot.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        });

        // Armored Abdomen + Cephalothorax Chassis
        ctx.save();
        ctx.translate(spiderPos.x, spiderPos.y);
        ctx.rotate(spiderAngle);

        // Segmented Obsidian Abdomen
        ctx.beginPath();
        ctx.ellipse(-21, 0, 21, 16, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#101116";
        ctx.fill();
        ctx.strokeStyle = "rgba(244, 244, 245, 0.72)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Abdomen armor plate striations
        ctx.strokeStyle = "rgba(161, 161, 170, 0.32)";
        ctx.lineWidth = 1;
        for (const rx of [-29, -21, -13]) {
          ctx.beginPath();
          ctx.moveTo(rx, -11);
          ctx.lineTo(rx - 2, 11);
          ctx.stroke();
        }

        // Pulsing Emerald-Violet Plasma Core Reactor
        const corePulse = 0.7 + 0.3 * Math.sin(time * 0.008);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const coreGrad = ctx.createRadialGradient(-21, 0, 1, -21, 0, 11);
        coreGrad.addColorStop(0, `rgba(52, 211, 153, ${corePulse.toFixed(2)})`);
        coreGrad.addColorStop(0.55, "rgba(139, 92, 246, 0.45)");
        coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(-21, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Beveled Hexagonal Cephalothorax
        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(9, -11);
        ctx.lineTo(-9, -10);
        ctx.lineTo(-9, 10);
        ctx.lineTo(9, 11);
        ctx.closePath();
        ctx.fillStyle = "#17181e";
        ctx.fill();
        ctx.strokeStyle = "#f4f4f5";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Twitching Mandibles / Pedipalps
        const pincerTwitch = Math.sin(time * 0.01) * 0.2;
        for (const dir of [-1, 1]) {
          ctx.save();
          ctx.translate(15, dir * 3.5);
          ctx.rotate(-dir * (0.3 + pincerTwitch));
          ctx.strokeStyle = "#f4f4f5";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(9, dir * 2.5);
          ctx.lineTo(14, -dir * 1.2);
          ctx.stroke();
          ctx.restore();
        }

        // 8-Eye Cursor-Tracking Optical Sensor Array
        const gazeShiftY = Math.max(-1.2, Math.min(1.2, Math.sin(Math.atan2(dy, dx) - spiderAngle) * 1.2));
        ctx.fillStyle = "#34d399";
        ctx.fillRect(9, -5 + gazeShiftY * 0.5, 2.8, 2.6);
        ctx.fillRect(9, 2.4 + gazeShiftY * 0.5, 2.8, 2.6);
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(6, -7.5 + gazeShiftY * 0.4, 2, 2);
        ctx.fillRect(6, 5.5 + gazeShiftY * 0.4, 2, 2);
        ctx.fillStyle = "#8b5cf6";
        ctx.fillRect(3, -8.5, 1.8, 1.8);
        ctx.fillRect(3, 6.7, 1.8, 1.8);

        ctx.restore();
      }

      // Render Dual-Ring Impact Shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += dt * 110;
        sw.alpha *= Math.pow(0.08, dt);
        if (sw.alpha <= 0.02 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(s, 1);
          continue;
        }
        ctx.strokeStyle = sw.isViolet
          ? `rgba(139, 92, 246, ${sw.alpha.toFixed(2)})`
          : `rgba(52, 211, 153, ${sw.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (sw.dual && sw.radius > 6) {
          ctx.strokeStyle = sw.isViolet
            ? `rgba(52, 211, 153, ${(sw.alpha * 0.55).toFixed(2)})`
            : `rgba(139, 92, 246, ${(sw.alpha * 0.55).toFixed(2)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.radius * 0.65, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Update & Render Pooled Bioluminescent Particles (additive energy pass)
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const p = particlePool[i];
        if (!p.active) continue;
        p.life -= dt;
        if (p.life <= 0) {
          p.active = false;
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.25, dt);
        p.vy *= Math.pow(0.25, dt);
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    animFrame = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="creature-follower-canvas"
      data-creature-mode={mode}
      className="fixed inset-0 pointer-events-none z-40 select-none"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
