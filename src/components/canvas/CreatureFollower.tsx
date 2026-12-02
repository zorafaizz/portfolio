"use client";

import React, { useEffect, useRef, useState } from "react";
import { playDragonRoar, playSpiderZap } from "@/lib/sfx";

export type CreatureMode = "dragon" | "spider" | "overdrive" | "off";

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

    // Dragon 52-segment anatomical spine & pre-allocated contour arrays (zero GC)
    const DRAGON_SEGMENTS = 52;
    const SEGMENT_DISTANCE = 12.0;
    const dragonSpine: Point2D[] = [];
    const dragonAngles: number[] = [];
    const dragonLeftPts: Point2D[] = [];
    const dragonRightPts: Point2D[] = [];
    for (let i = 0; i < DRAGON_SEGMENTS; i++) {
      dragonSpine.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
      dragonAngles.push(Math.PI);
      dragonLeftPts.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
      dragonRightPts.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
    }
    const dragonVel: Point2D = { x: 0, y: 0 };

    const getDragonRadius = (i: number): number => {
      if (i === 0) return 9.5;
      if (i <= 5) return 9.5 + (i / 5) * 6.5;
      if (i <= 14) return 16 + Math.sin(((i - 5) / 9) * Math.PI) * 3.5;
      const tailT = (i - 14) / (DRAGON_SEGMENTS - 15);
      return Math.max(1.8, 16 * Math.pow(1 - tailT, 1.32));
    };

    const barbelLeft: Point2D[] = [
      { x: pointer.x, y: pointer.y },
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
      if (activeMode === "dragon" || activeMode === "overdrive") {
        dragonRoarTimer = 0.72;
        playDragonRoar();
        const head = dragonSpine[0];
        const refNeck = dragonSpine[3];
        const heading = Math.atan2(head.y - refNeck.y, head.x - refNeck.x);
        const breathOriginX = head.x + Math.cos(heading) * 32;
        const breathOriginY = head.y + Math.sin(heading) * 32;

        window.dispatchEvent(
          new CustomEvent("dragon-breath-impulse", {
            detail: {
              clientX: breathOriginX,
              clientY: breathOriginY,
              pointerX: e.clientX,
              pointerY: e.clientY,
              dirX: Math.cos(heading),
              dirY: Math.sin(heading),
              strength: 24,
            },
          })
        );

        // Directional cryo-plasma breath cone (34 particles: frost white, ice cyan, chrome)
        for (let k = 0; k < 34; k++) {
          const spread = (Math.random() - 0.5) * 0.56;
          const spd = 230 + Math.random() * 340;
          const tone =
            k % 8 === 0
              ? [248, 250, 252]
              : k % 4 === 0
              ? [186, 230, 253]
              : k % 2 === 0
              ? [125, 211, 252]
              : [56, 189, 248];
          spawnParticle(
            breathOriginX,
            breathOriginY,
            Math.cos(heading + spread) * spd,
            Math.sin(heading + spread) * spd,
            0.46 + Math.random() * 0.36,
            2.2 + Math.random() * 3.0,
            tone[0],
            tone[1],
            tone[2]
          );
        }
        if (shockwaves.length < 18) {
          shockwaves.push({
            x: breathOriginX,
            y: breathOriginY,
            radius: 10,
            maxRadius: 110,
            alpha: 0.95,
            dual: true,
            isViolet: false,
          });
        }
      }
      if (activeMode === "spider" || activeMode === "overdrive") {
        playSpiderZap();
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
          const tone = k % 3 === 0 ? [203, 213, 225] : [56, 189, 248];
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

    let lastScrollY = window.scrollY;
    let scrollVelY = 0;
    const onWindowScroll = () => {
      const currY = window.scrollY;
      const dy = currY - lastScrollY;
      lastScrollY = currY;
      scrollVelY = Math.max(-42, Math.min(42, scrollVelY + dy * 0.25));
    };
    window.addEventListener("scroll", onWindowScroll, { passive: true });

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
      scrollVelY *= Math.pow(0.04, dt);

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
      const spiderTarget = { ...target };
      if (!hasPointerActivity || idleTime > 4500) {
        const tSec = time * 0.001;
        effectiveTarget.x =
          width * 0.5 + Math.sin(tSec * 0.65) * (width * 0.34) + Math.cos(tSec * 1.4) * 75;
        effectiveTarget.y =
          height * 0.48 + Math.cos(tSec * 0.55) * (height * 0.28) + Math.sin(tSec * 1.2) * 52;
        spiderTarget.x =
          width * 0.5 - Math.sin(tSec * 0.55) * (width * 0.28) + Math.cos(tSec * 1.1) * 55;
        spiderTarget.y =
          height * 0.52 - Math.cos(tSec * 0.48) * (height * 0.22) + Math.sin(tSec * 0.9) * 40;
      } else if (idleTime > 650) {
        // Dragon Idle Orbit Mode around active cursor
        const orbitBlend = Math.min(1, (idleTime - 650) / 450);
        const orbitAngle = time * 0.0022;
        const orbitRadius = 96 * orbitBlend;
        effectiveTarget.x = target.x + Math.cos(orbitAngle) * orbitRadius;
        effectiveTarget.y = target.y + Math.sin(orbitAngle) * orbitRadius * 0.72;
      }

      // ====================================================
      // MODE 1: APEX ANATOMICAL OBSIDIAN DRAGON v4 (52 SEGMENTS)
      // ====================================================
      if (currentMode === "dragon" || currentMode === "overdrive") {
        const headTargetDistX = effectiveTarget.x - dragonSpine[0].x;
        const headTargetDistY = effectiveTarget.y - dragonSpine[0].y;

        dragonVel.x += (headTargetDistX * 0.062 - dragonVel.x) * 0.16;
        dragonVel.y += (headTargetDistY * 0.062 + scrollVelY * 0.14 - dragonVel.y) * 0.16;

        dragonSpine[0].x += dragonVel.x;
        dragonSpine[0].y += dragonVel.y;

        const currentSpeed = Math.hypot(dragonVel.x, dragonVel.y);
        const undulationSpeed = 0.0068 + Math.min(currentSpeed * 0.00045, 0.0075);
        const slitherAmp = Math.min(1.7 + currentSpeed * 0.11, 3.0);

        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          const prev = dragonSpine[i - 1];
          const curr = dragonSpine[i];

          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          let angle = Math.atan2(dy, dx);

          angle += Math.sin(time * undulationSpeed - i * 0.24) * slitherAmp * (i / DRAGON_SEGMENTS) * 0.105;

          curr.x = prev.x + Math.cos(angle) * SEGMENT_DISTANCE;
          curr.y = prev.y + Math.sin(angle) * SEGMENT_DISTANCE;
          dragonAngles[i] = angle;
        }
        const headForwardAng = Math.atan2(
          dragonSpine[0].y - dragonSpine[3].y,
          dragonSpine[0].x - dragonSpine[3].x
        );
        dragonAngles[0] = headForwardAng + Math.PI;

        // Populate continuous contour edges
        for (let i = 0; i < DRAGON_SEGMENTS; i++) {
          const r = getDragonRadius(i);
          const perp = dragonAngles[i] + Math.PI * 0.5;
          const px = Math.cos(perp) * r;
          const py = Math.sin(perp) * r;
          dragonLeftPts[i].x = dragonSpine[i].x + px;
          dragonLeftPts[i].y = dragonSpine[i].y + py;
          dragonRightPts[i].x = dragonSpine[i].x - px;
          dragonRightPts[i].y = dragonSpine[i].y - py;
        }

        // Ambient frost embers from whip tail tip
        if (Math.random() < 0.35 + Math.min(currentSpeed * 0.02, 0.35)) {
          const tail = dragonSpine[DRAGON_SEGMENTS - 1];
          const isChrome = Math.random() < 0.35;
          spawnParticle(
            tail.x + (Math.random() - 0.5) * 5,
            tail.y + (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20 - 10,
            0.42 + Math.random() * 0.28,
            1.4 + Math.random() * 1.4,
            isChrome ? 203 : 56,
            isChrome ? 213 : 189,
            isChrome ? 225 : 248
          );
        }

        // Precompute World Coordinates for Left & Right Anatomical Scalloped Wings (Shoulder seg 8 -> Flank seg 18)
        const wingRoot = dragonSpine[8];
        const wingFwdAng = dragonAngles[8] + Math.PI;
        const wingFlankPt = dragonSpine[18];
        const flankAng = dragonAngles[18] + Math.PI;
        const flapAmp = 0.28 + Math.min(currentSpeed * 0.015, 0.16);
        const flap = Math.sin(time * 0.0072);
        const diveFold = Math.min(Math.max(currentSpeed / 22, Math.abs(scrollVelY) / 16), 1);

        const toWorldWing = (fwd: number, lat: number, side: number): Point2D => {
          const cosF = Math.cos(wingFwdAng);
          const sinF = Math.sin(wingFwdAng);
          const latSigned = lat * side;
          return {
            x: wingRoot.x + fwd * cosF - latSigned * sinF,
            y: wingRoot.y + fwd * sinF + latSigned * cosF,
          };
        };

        interface WingGeometry {
          side: number;
          shoulder: Point2D;
          elbow: Point2D;
          wrist: Point2D;
          thumb: Point2D;
          tips: Point2D[];
          flank: Point2D;
        }

        const buildWing = (side: number): WingGeometry => {
          const flapReach = flap * flapAmp * 26;
          const shoulder = toWorldWing(2, 14, side);
          const elbow = toWorldWing(-14 - diveFold * 14, 48 + flapReach * 0.45, side);
          const wrist = toWorldWing(34 - diveFold * 24, 92 + flapReach * 0.9, side);
          const thumb = toWorldWing(49 - diveFold * 20, 99 + flapReach * 0.95, side);

          const tips: Point2D[] = [
            toWorldWing(18 - diveFold * 32, 174 + flapReach * 1.45, side),
            toWorldWing(-32 - diveFold * 24, 152 + flapReach * 1.15, side),
            toWorldWing(-72 - diveFold * 14, 116 + flapReach * 0.85, side),
            toWorldWing(-98, 72 + flapReach * 0.45, side),
          ];

          const flankLatR = getDragonRadius(18) * 0.92;
          const flank: Point2D = {
            x: wingFlankPt.x - Math.sin(flankAng) * side * flankLatR,
            y: wingFlankPt.y + Math.cos(flankAng) * side * flankLatR,
          };

          return { side, shoulder, elbow, wrist, thumb, tips, flank };
        };

        const leftWing = buildWing(-1);
        const rightWing = buildWing(1);

        const traceWingMembrane = (w: WingGeometry, offX = 0, offY = 0) => {
          const lerpPt = (a: Point2D, b: Point2D, t: number): Point2D => ({
            x: a.x + (b.x - a.x) * t + offX,
            y: a.y + (b.y - a.y) * t + offY,
          });
          ctx.beginPath();
          ctx.moveTo(w.shoulder.x + offX, w.shoulder.y + offY);
          ctx.quadraticCurveTo(
            w.elbow.x + offX,
            w.elbow.y + offY,
            w.wrist.x + offX,
            w.wrist.y + offY
          );
          ctx.lineTo(w.tips[0].x + offX, w.tips[0].y + offY);

          // Scalloped concave bat-dragon trailing membranes
          const chain = [w.tips[0], w.tips[1], w.tips[2], w.tips[3], w.flank];
          for (let c = 0; c < chain.length - 1; c++) {
            const p1 = chain[c];
            const p2 = chain[c + 1];
            const mid = { x: (p1.x + p2.x) * 0.5, y: (p1.y + p2.y) * 0.5 };
            const pull = lerpPt(mid, w.elbow, 0.24);
            ctx.quadraticCurveTo(pull.x, pull.y, p2.x + offX, p2.y + offY);
          }

          ctx.lineTo(w.shoulder.x + offX, w.shoulder.y + offY);
          ctx.closePath();
        };

        const traceBodyContour = (offX = 0, offY = 0) => {
          ctx.beginPath();
          ctx.moveTo(dragonLeftPts[0].x + offX, dragonLeftPts[0].y + offY);
          for (let i = 1; i < DRAGON_SEGMENTS; i++) {
            ctx.lineTo(dragonLeftPts[i].x + offX, dragonLeftPts[i].y + offY);
          }
          for (let i = DRAGON_SEGMENTS - 1; i >= 0; i--) {
            ctx.lineTo(dragonRightPts[i].x + offX, dragonRightPts[i].y + offY);
          }
          ctx.closePath();
        };

        // PASS 1: Soaring 3D Drop Shadow (gives aerial height above UI)
        ctx.save();
        ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
        traceWingMembrane(leftWing, 12, 18);
        ctx.fill();
        traceWingMembrane(rightWing, 12, 18);
        ctx.fill();
        traceBodyContour(10, 15);
        ctx.fill();
        ctx.restore();

        // PASS 2: Scalloped Wings & Phalangeal Bones
        for (const w of [leftWing, rightWing]) {
          traceWingMembrane(w);
          const wGrad = ctx.createLinearGradient(w.shoulder.x, w.shoulder.y, w.tips[0].x, w.tips[0].y);
          wGrad.addColorStop(0, "rgba(9, 14, 24, 0.88)");
          wGrad.addColorStop(0.55, "rgba(56, 189, 248, 0.22)");
          wGrad.addColorStop(1, "rgba(203, 213, 225, 0.14)");
          ctx.fillStyle = wGrad;
          ctx.fill();
          ctx.strokeStyle = "rgba(125, 211, 252, 0.34)";
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Wing phalanges curving organically from wrist
          for (let f = 0; f < w.tips.length; f++) {
            const tip = w.tips[f];
            const midX = (w.wrist.x + tip.x) * 0.5;
            const midY = (w.wrist.y + tip.y) * 0.5;
            const bendOffset = (f === 0 ? 12 : -8) * w.side;
            ctx.beginPath();
            ctx.moveTo(w.wrist.x, w.wrist.y);
            ctx.quadraticCurveTo(
              midX - Math.sin(wingFwdAng) * bendOffset,
              midY + Math.cos(wingFwdAng) * bendOffset,
              tip.x,
              tip.y
            );
            ctx.strokeStyle = f === 0 ? "rgba(226, 232, 240, 0.72)" : "rgba(148, 163, 184, 0.45)";
            ctx.lineWidth = f === 0 ? 2.2 : 1.3;
            ctx.stroke();
          }

          // Primary muscular wing arm & razor wrist claw spur
          drawTaperedArmorSegment(w.shoulder.x, w.shoulder.y, w.elbow.x, w.elbow.y, 4.6, 3.2, "rgba(56, 189, 248, 0.52)");
          drawTaperedArmorSegment(w.elbow.x, w.elbow.y, w.wrist.x, w.wrist.y, 3.4, 2.2, "rgba(125, 211, 252, 0.55)");

          ctx.strokeStyle = "#f1f5f9";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(w.wrist.x, w.wrist.y);
          ctx.lineTo(w.thumb.x, w.thumb.y);
          ctx.stroke();
        }

        // PASS 3: 4 Sculpted Muscular Claws Tucked Under Shoulders & Hips
        const drawDragonLeg = (
          segIndex: number,
          side: "left" | "right",
          clawRef: Point2D,
          upperLen: number,
          lowerLen: number
        ) => {
          const sp = dragonSpine[segIndex];
          const fwdAng = dragonAngles[segIndex] + Math.PI;
          const isLeft = side === "left";
          const latSign = isLeft ? -1 : 1;
          const outAng = fwdAng + latSign * Math.PI * 0.58;

          const hip: Point2D = {
            x: sp.x - Math.sin(fwdAng) * latSign * (getDragonRadius(segIndex) * 0.72),
            y: sp.y + Math.cos(fwdAng) * latSign * (getDragonRadius(segIndex) * 0.72),
          };
          const stride = Math.sin(time * 0.0055 + segIndex * 0.9) * 0.34;
          const targetFoot: Point2D = {
            x: hip.x + Math.cos(outAng + stride) * (upperLen + lowerLen * 0.7),
            y: hip.y + Math.sin(outAng + stride) * (upperLen + lowerLen * 0.7),
          };
          clawRef.x += (targetFoot.x - clawRef.x) * 0.2;
          clawRef.y += (targetFoot.y - clawRef.y) * 0.2;

          const knee = solve2BoneIK(hip, clawRef, upperLen, lowerLen, isLeft ? -1 : 1);
          drawTaperedArmorSegment(hip.x, hip.y, knee.x, knee.y, 4.4, 2.9, "rgba(56, 189, 248, 0.52)");
          drawTaperedArmorSegment(knee.x, knee.y, clawRef.x, clawRef.y, 3.0, 1.8, "rgba(203, 213, 225, 0.5)");

          const footAng = Math.atan2(clawRef.y - knee.y, clawRef.x - knee.x);
          for (const spread of [-0.42, 0, 0.42]) {
            const ta = footAng + spread;
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(clawRef.x, clawRef.y);
            ctx.lineTo(clawRef.x + Math.cos(ta) * 10, clawRef.y + Math.sin(ta) * 10);
            ctx.stroke();
          }
        };

        drawDragonLeg(7, "left", clawFrontLeft, 22, 24);
        drawDragonLeg(7, "right", clawFrontRight, 22, 24);
        drawDragonLeg(23, "left", clawRearLeft, 24, 26);
        drawDragonLeg(23, "right", clawRearRight, 24, 26);

        // PASS 4: Continuous Volumetric Serpentine Torso Contour
        traceBodyContour();
        ctx.fillStyle = "#090d14";
        ctx.fill();
        ctx.strokeStyle = "rgba(226, 232, 240, 0.3)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Translucent Fin Membranes + Spearhead Whip Tail Tip (seg 44..51)
        const tailAnchor = dragonSpine[45];
        const tailTip = dragonSpine[DRAGON_SEGMENTS - 1];
        const tailAng = dragonAngles[DRAGON_SEGMENTS - 2] + Math.PI;
        const perpT = tailAng + Math.PI * 0.5;
        ctx.beginPath();
        ctx.moveTo(tailAnchor.x, tailAnchor.y);
        ctx.quadraticCurveTo(
          (tailAnchor.x + tailTip.x) * 0.5 + Math.cos(perpT) * 15,
          (tailAnchor.y + tailTip.y) * 0.5 + Math.sin(perpT) * 15,
          tailTip.x,
          tailTip.y
        );
        ctx.quadraticCurveTo(
          (tailAnchor.x + tailTip.x) * 0.5 - Math.cos(perpT) * 15,
          (tailAnchor.y + tailTip.y) * 0.5 - Math.sin(perpT) * 15,
          tailAnchor.x,
          tailAnchor.y
        );
        ctx.closePath();
        ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
        ctx.fill();
        ctx.strokeStyle = "#7dd3fc";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // PASS 5: Shingled Overlapping Carbon-Steel Chevron Scales + Dorsal Ridge Crest
        for (let i = DRAGON_SEGMENTS - 3; i >= 1; i--) {
          const pt = dragonSpine[i];
          const fwdAng = dragonAngles[i] + Math.PI;
          const r = getDragonRadius(i);
          const wave = 0.5 + 0.5 * Math.sin(time * 0.006 - i * 0.24);

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(fwdAng);

          ctx.beginPath();
          ctx.moveTo(r * 0.72, 0);
          ctx.quadraticCurveTo(r * 0.15, -r * 0.88, -r * 0.78, -r * 0.85);
          ctx.lineTo(-r * 0.38, 0);
          ctx.lineTo(-r * 0.78, r * 0.85);
          ctx.quadraticCurveTo(r * 0.15, r * 0.88, r * 0.72, 0);
          ctx.closePath();

          ctx.fillStyle = i % 2 === 0 ? "#101723" : "#0c111b";
          ctx.fill();
          ctx.strokeStyle = `rgba(${Math.round(56 + wave * 147)}, ${Math.round(189 + wave * 24)}, ${Math.round(248 - wave * 23)}, 0.44)`;
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Sharp swept dorsal ridge crest fin
          const ridgeLen = Math.max(2.5, r * 0.48);
          ctx.beginPath();
          ctx.moveTo(r * 0.35, 0);
          ctx.lineTo(-ridgeLen, 0);
          ctx.strokeStyle = i % 3 === 0 ? "#cbd5e1" : "#38bdf8";
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.restore();
        }

        // PASS 6: Sculpted Top-Down Predator Dragon Head (pointed strictly FORWARD!)
        const head = dragonSpine[0];
        const roarRatio = dragonRoarTimer / 0.72;

        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(headForwardAng);

        // Volumetric cryo-plasma fire flare at open jaws on click
        if (roarRatio > 0) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const fireGrad = ctx.createRadialGradient(34, 0, 2, 42, 0, 46 * roarRatio + 12);
          fireGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * roarRatio).toFixed(2)})`);
          fireGrad.addColorStop(0.32, `rgba(125, 211, 252, ${(0.85 * roarRatio).toFixed(2)})`);
          fireGrad.addColorStop(0.68, `rgba(2, 132, 199, ${(0.45 * roarRatio).toFixed(2)})`);
          fireGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = fireGrad;
          ctx.beginPath();
          ctx.arc(38, 0, 46 * roarRatio + 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Articulated Lower Jaw swinging slightly on speed / roar
        const jawSpread = Math.min(currentSpeed * 0.04, 0.25) + roarRatio * 0.38;
        if (jawSpread > 0.04) {
          for (const dir of [-1, 1]) {
            ctx.save();
            ctx.rotate(dir * jawSpread * 0.55);
            ctx.beginPath();
            ctx.moveTo(4, dir * 5);
            ctx.lineTo(31, dir * 2.5);
            ctx.lineTo(25, 0);
            ctx.closePath();
            ctx.fillStyle = "#0d131c";
            ctx.fill();
            ctx.strokeStyle = roarRatio > 0 ? "#7dd3fc" : "rgba(226, 232, 240, 0.45)";
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.restore();
          }
        }

        // Swept Gracefully Curved Tapered Dragon Horns (Left & Right)
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(-4, dir * 9);
          ctx.quadraticCurveTo(-22, dir * 24, -44, dir * 17);
          ctx.quadraticCurveTo(-26, dir * 16, -9, dir * 6);
          ctx.closePath();
          ctx.fillStyle = "#131b28";
          ctx.fill();
          ctx.strokeStyle = "#bae6fd";
          ctx.lineWidth = 1.15;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(-4, dir * 12);
          ctx.quadraticCurveTo(-15, dir * 21, -24, dir * 19);
          ctx.strokeStyle = "rgba(226, 232, 240, 0.55)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Smooth Sculpted Armored Reptilian Cranium & Snout
        ctx.beginPath();
        ctx.moveTo(39, 0);
        ctx.quadraticCurveTo(36, -5.5, 21, -7.5);
        ctx.quadraticCurveTo(8, -11, 2, -16);
        ctx.quadraticCurveTo(-8, -15, -15, -8.5);
        ctx.lineTo(-15, 8.5);
        ctx.quadraticCurveTo(-8, 15, 2, 16);
        ctx.quadraticCurveTo(8, 11, 21, 7.5);
        ctx.quadraticCurveTo(36, 5.5, 39, 0);
        ctx.closePath();
        ctx.fillStyle = "#111722";
        ctx.fill();
        ctx.strokeStyle = "rgba(241, 245, 249, 0.8)";
        ctx.lineWidth = 1.45;
        ctx.stroke();

        // Central nasal crest armor ridge + nostril vents
        ctx.strokeStyle = "rgba(125, 211, 252, 0.48)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(34, 0);
        ctx.lineTo(-8, 0);
        ctx.stroke();

        // Deep-set fierce glowing predatory slit eyes with additive bloom
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = roarRatio > 0 ? "#fde68a" : "#38bdf8";
        ctx.beginPath();
        ctx.ellipse(9, -6.8, 5.2, 1.9, -0.32, 0, Math.PI * 2);
        ctx.ellipse(9, 6.8, 5.2, 1.9, 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Razor brow ridges shielding the eyes
        ctx.strokeStyle = "#f1f5f9";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(15, -6);
        ctx.quadraticCurveTo(8, -11, 1, -10.5);
        ctx.moveTo(15, 6);
        ctx.quadraticCurveTo(8, 11, 1, 10.5);
        ctx.stroke();

        const snoutL: Point2D = { x: 31, y: -4.2 };
        const snoutR: Point2D = { x: 31, y: 4.2 };
        ctx.restore();

        // Flowing Tapered Frost-Cyan & Chrome Dragon Whisker Tendrils
        const cosH = Math.cos(headForwardAng);
        const sinH = Math.sin(headForwardAng);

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
            nodes[b].x += (nodes[b - 1].x - nodes[b].x) * 0.24;
            nodes[b].y += (nodes[b - 1].y - nodes[b].y) * 0.24;
          }

          for (let b = 0; b < nodes.length - 1; b++) {
            const p0 = nodes[b];
            const p1 = nodes[b + 1];
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = b < 2 ? "rgba(125, 211, 252, 0.72)" : "rgba(203, 213, 225, 0.52)";
            ctx.lineWidth = Math.max(0.5, 2.2 - b * 0.45);
            ctx.stroke();
          }
        };

        updateBarbel(barbelLeft, worldSnoutL);
        updateBarbel(barbelRight, worldSnoutR);
      }

      if (currentMode === "spider" || currentMode === "overdrive") {
        // ====================================================
        // MODE 2: APEX TACTICAL CYBER-ARACHNID (8-LEG 3-JOINT IK)
        // ====================================================
        const activeSpiderTarget =
          currentMode === "overdrive" ? spiderTarget : effectiveTarget;
        const dx = activeSpiderTarget.x - spiderPos.x;
        const dy = activeSpiderTarget.y - spiderPos.y;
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
          ctx.strokeStyle = `rgba(56, 189, 248, ${(alpha * 0.85).toFixed(2)})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(headX, headY);
          ctx.lineTo(webShot.targetX, webShot.targetY);
          ctx.stroke();

          ctx.strokeStyle = `rgba(203, 213, 225, ${(alpha * 0.75).toFixed(2)})`;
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
                  56,
                  189,
                  248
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
            "rgba(56, 189, 248, 0.72)"
          );
          drawTaperedArmorSegment(
            kneeWorld.x,
            kneeWorld.y,
            leg.currentFoot.x,
            leg.currentFoot.y,
            2.6,
            1.2,
            leg.id % 2 === 0 ? "rgba(125, 211, 252, 0.7)" : "rgba(203, 213, 225, 0.65)"
          );

          // Servo joint nodes
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(hipPos.x, hipPos.y, 2.3, 0, Math.PI * 2);
          ctx.arc(kneeWorld.x, kneeWorld.y, 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#f1f5f9";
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
        ctx.fillStyle = "#0a0e16";
        ctx.fill();
        ctx.strokeStyle = "rgba(241, 245, 249, 0.72)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Abdomen armor plate striations
        ctx.strokeStyle = "rgba(148, 163, 184, 0.34)";
        ctx.lineWidth = 1;
        for (const rx of [-29, -21, -13]) {
          ctx.beginPath();
          ctx.moveTo(rx, -11);
          ctx.lineTo(rx - 2, 11);
          ctx.stroke();
        }

        // Pulsing Glacier-Cyan & Chrome Plasma Core Reactor
        const corePulse = 0.7 + 0.3 * Math.sin(time * 0.008);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const coreGrad = ctx.createRadialGradient(-21, 0, 1, -21, 0, 11);
        coreGrad.addColorStop(0, `rgba(125, 211, 252, ${corePulse.toFixed(2)})`);
        coreGrad.addColorStop(0.55, "rgba(203, 213, 225, 0.45)");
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
        ctx.fillStyle = "#111722";
        ctx.fill();
        ctx.strokeStyle = "#f1f5f9";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Twitching Mandibles / Pedipalps
        const pincerTwitch = Math.sin(time * 0.01) * 0.2;
        for (const dir of [-1, 1]) {
          ctx.save();
          ctx.translate(15, dir * 3.5);
          ctx.rotate(-dir * (0.3 + pincerTwitch));
          ctx.strokeStyle = "#f1f5f9";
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
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(9, -5 + gazeShiftY * 0.5, 2.8, 2.6);
        ctx.fillRect(9, 2.4 + gazeShiftY * 0.5, 2.8, 2.6);
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(6, -7.5 + gazeShiftY * 0.4, 2, 2);
        ctx.fillRect(6, 5.5 + gazeShiftY * 0.4, 2, 2);
        ctx.fillStyle = "#cbd5e1";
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
          ? `rgba(203, 213, 225, ${sw.alpha.toFixed(2)})`
          : `rgba(56, 189, 248, ${sw.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (sw.dual && sw.radius > 6) {
          ctx.strokeStyle = sw.isViolet
            ? `rgba(56, 189, 248, ${(sw.alpha * 0.55).toFixed(2)})`
            : `rgba(203, 213, 225, ${(sw.alpha * 0.55).toFixed(2)})`;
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
      window.removeEventListener("scroll", onWindowScroll);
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
