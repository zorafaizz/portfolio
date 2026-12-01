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
  stepProgress: number; // 0 to 1
  isStepping: boolean;
  stepLength: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface EnergyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  tone: "emerald" | "cyan" | "mint";
}

const MAX_PARTICLES = 56;
const DRAGON_SEGMENTS = 45;
const SEGMENT_DISTANCE = 14;
const LEG_COUNT = 8;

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

/** Renders an optical 2-pass neon stroke (wide additive halo + crisp bright core). */
const drawGlowingStroke = (
  ctx: CanvasRenderingContext2D,
  buildPath: () => void,
  haloColor: string,
  haloWidth: number,
  coreColor: string,
  coreWidth: number
) => {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalCompositeOperation = "lighter";

  ctx.beginPath();
  buildPath();
  ctx.strokeStyle = haloColor;
  ctx.lineWidth = haloWidth;
  ctx.stroke();

  ctx.beginPath();
  buildPath();
  ctx.strokeStyle = coreColor;
  ctx.lineWidth = coreWidth;
  ctx.stroke();
  ctx.restore();
};

/** Renders a radial plasma orb with hot mint-white center for eyes, cores, and joints. */
const drawEnergyOrb = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  innerColor = "#ecfdf5",
  midColor = "rgba(16, 185, 129, 0.85)",
  outerColor = "rgba(34, 211, 238, 0)"
) => {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.8);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.28, midColor);
  grad.addColorStop(1, outerColor);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = innerColor;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1, radius * 0.55), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

/** Draws a tapered brushed-titanium mechanical limb segment between two points. */
const drawTaperedArmorLimb = (
  ctx: CanvasRenderingContext2D,
  a: Point2D,
  b: Point2D,
  halfWidthA: number,
  halfWidthB: number,
  rimColor = "rgba(228, 228, 231, 0.72)"
) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 0.5) return;

  const nx = -dy / len;
  const ny = dx / len;
  const midX = (a.x + b.x) * 0.5;
  const midY = (a.y + b.y) * 0.5;
  const midWidth = Math.max(halfWidthA, halfWidthB) * 1.15;

  const grad = ctx.createLinearGradient(
    midX - nx * midWidth,
    midY - ny * midWidth,
    midX + nx * midWidth,
    midY + ny * midWidth
  );
  grad.addColorStop(0, "#09090b");
  grad.addColorStop(0.45, "#27272a");
  grad.addColorStop(0.85, "#18181b");
  grad.addColorStop(1, "#09090b");

  ctx.beginPath();
  ctx.moveTo(a.x + nx * halfWidthA, a.y + ny * halfWidthA);
  ctx.lineTo(midX + nx * midWidth, midY + ny * midWidth);
  ctx.lineTo(b.x + nx * halfWidthB, b.y + ny * halfWidthB);
  ctx.lineTo(b.x - nx * halfWidthB, b.y - ny * halfWidthB);
  ctx.lineTo(midX - nx * midWidth, midY - ny * midWidth);
  ctx.lineTo(a.x - nx * halfWidthA, a.y - ny * halfWidthA);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 0.9;
  ctx.stroke();
};

/** Renders subtle futuristic cursor lock-on telemetry ring while pointer is active. */
const drawCursorReticle = (
  ctx: CanvasRenderingContext2D,
  target: Point2D,
  time: number,
  alphaScale: number
) => {
  if (alphaScale <= 0.05) return;
  const t = time * 0.0018;
  const radius = 14 + Math.sin(time * 0.006) * 1.5;

  ctx.save();
  ctx.translate(target.x, target.y);
  ctx.globalAlpha = alphaScale * 0.85;
  ctx.globalCompositeOperation = "lighter";

  // Rotating outer segmented cyan/emerald HUD arc
  ctx.save();
  ctx.rotate(t);
  ctx.strokeStyle = "rgba(34, 211, 238, 0.5)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 0.42);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius, Math.PI, Math.PI * 1.42);
  ctx.stroke();

  ctx.strokeStyle = "rgba(16, 185, 129, 0.65)";
  ctx.beginPath();
  ctx.arc(0, 0, radius - 4, Math.PI * 0.55, Math.PI * 0.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius - 4, Math.PI * 1.55, Math.PI * 1.95);
  ctx.stroke();
  ctx.restore();

  // Four precision crosshair micro-ticks
  ctx.strokeStyle = "rgba(167, 243, 208, 0.65)";
  ctx.lineWidth = 1;
  const inner = radius + 2;
  const outer = radius + 6;
  ctx.beginPath();
  ctx.moveTo(inner, 0);
  ctx.lineTo(outer, 0);
  ctx.moveTo(-inner, 0);
  ctx.lineTo(-outer, 0);
  ctx.moveTo(0, inner);
  ctx.lineTo(0, outer);
  ctx.moveTo(0, -inner);
  ctx.lineTo(0, -outer);
  ctx.stroke();

  ctx.restore();
};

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

    // Pointer state
    const pointer: Point2D = { x: width * 0.5, y: height * 0.35 };
    const target: Point2D = { x: pointer.x, y: pointer.y };
    let hasPointerActivity = false;
    let lastActivityTime = performance.now();
    let masterAlpha = 0.72;
    let reticleAlpha = 0;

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

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // ----------------------------------------------------
    // MECHA-LEVIATHAN DRAGON KINEMATICS DATA (45 Segments)
    // ----------------------------------------------------
    const dragonSpine: Point2D[] = [];
    const dragonAngles: number[] = [];
    const spineLeftContour: Point2D[] = [];
    const spineRightContour: Point2D[] = [];
    for (let i = 0; i < DRAGON_SEGMENTS; i++) {
      dragonSpine.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
      dragonAngles.push(0);
      spineLeftContour.push({ x: pointer.x, y: pointer.y });
      spineRightContour.push({ x: pointer.x, y: pointer.y });
    }
    const dragonVel: Point2D = { x: 0, y: 0 };

    const barbelLeft: Point2D[] = Array.from({ length: 4 }, () => ({ ...pointer }));
    const barbelRight: Point2D[] = Array.from({ length: 4 }, () => ({ ...pointer }));

    const clawFrontLeft: Point2D = { ...pointer };
    const clawFrontRight: Point2D = { ...pointer };
    const clawRearLeft: Point2D = { ...pointer };
    const clawRearRight: Point2D = { ...pointer };

    // ----------------------------------------------------
    // CYBER-SPIDER KINEMATICS DATA (8 Articulated Legs)
    // ----------------------------------------------------
    const spiderPos: Point2D = { ...pointer };
    let spiderAngle = 0;
    const spiderLegs: SpiderLeg[] = [];
    const shockwaves: ShockwaveRing[] = [];
    const particles: EnergyParticle[] = [];

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      maxLife: number,
      tone: EnergyParticle["tone"] = "emerald"
    ) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      particles.push({ x, y, vx, vy, life: maxLife, maxLife, size, tone });
    };

    for (let i = 0; i < LEG_COUNT; i++) {
      const isLeft = i < 4;
      const legIndex = isLeft ? i : i - 4;
      const angleOffset = isLeft
        ? -Math.PI * 0.5 - (legIndex - 1.5) * 0.35
        : Math.PI * 0.5 + (legIndex - 1.5) * 0.35;
      const radius = 68 + legIndex * 15;
      const initialPos = {
        x: spiderPos.x + Math.cos(angleOffset) * radius,
        y: spiderPos.y + Math.sin(angleOffset) * radius,
      };

      spiderLegs.push({
        id: i,
        side: isLeft ? "left" : "right",
        index: legIndex,
        baseOffset: {
          x: (1.5 - legIndex) * 7,
          y: isLeft ? -11 : 11,
        },
        currentFoot: { ...initialPos },
        targetFoot: { ...initialPos },
        liftFoot: { ...initialPos },
        stepProgress: 1,
        isStepping: false,
        stepLength: radius,
      });
    }

    let isVisible = true;
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let prevTime = performance.now();

    const updateAndRenderParticles = (dt: number) => {
      if (particles.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt * 60;
        pt.y += pt.vy * dt * 60;
        pt.vx *= 0.96;
        pt.vy *= 0.96;

        const ratio = pt.life / pt.maxLife;
        const r = pt.size * (0.45 + ratio * 0.75);
        const color =
          pt.tone === "cyan"
            ? `rgba(34, 211, 238, ${ratio * 0.8})`
            : pt.tone === "mint"
              ? `rgba(167, 243, 208, ${ratio * 0.9})`
              : `rgba(16, 185, 129, ${ratio * 0.85})`;

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r * 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(236, 253, 245, ${ratio * 0.85})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(0.7, r * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const renderDragon = (time: number, effectiveTarget: Point2D) => {
      const headTargetDistX = effectiveTarget.x - dragonSpine[0].x;
      const headTargetDistY = effectiveTarget.y - dragonSpine[0].y;

      dragonVel.x += (headTargetDistX * 0.065 - dragonVel.x) * 0.16;
      dragonVel.y += (headTargetDistY * 0.065 - dragonVel.y) * 0.16;

      dragonSpine[0].x += dragonVel.x;
      dragonSpine[0].y += dragonVel.y;

      const currentSpeed = Math.hypot(dragonVel.x, dragonVel.y);
      const undulationSpeed = 0.007 + Math.min(currentSpeed * 0.0005, 0.008);
      const slitherAmp = Math.min(1.8 + currentSpeed * 0.12, 3.2);

      // Inverse Kinematics & Contour Cache along 45 vertebrae
      for (let i = 1; i < DRAGON_SEGMENTS; i++) {
        const prev = dragonSpine[i - 1];
        const curr = dragonSpine[i];

        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        let angle = Math.atan2(dy, dx);

        angle +=
          Math.sin(time * undulationSpeed - i * 0.28) *
          slitherAmp *
          (i / DRAGON_SEGMENTS) *
          0.11;

        curr.x = prev.x + Math.cos(angle) * SEGMENT_DISTANCE;
        curr.y = prev.y + Math.sin(angle) * SEGMENT_DISTANCE;
        dragonAngles[i] = angle;
      }
      dragonAngles[0] = Math.atan2(dragonVel.y, dragonVel.x);

      for (let i = 0; i < DRAGON_SEGMENTS; i++) {
        const pt = dragonSpine[i];
        const ang = dragonAngles[i];
        const progress = 1 - i / DRAGON_SEGMENTS;
        const radius = i === 0 ? 10 : Math.max(2, 13.5 * Math.sin(progress * Math.PI));
        const nx = -Math.sin(ang);
        const ny = Math.cos(ang);
        spineLeftContour[i].x = pt.x + nx * radius * 0.62;
        spineLeftContour[i].y = pt.y + ny * radius * 0.62;
        spineRightContour[i].x = pt.x - nx * radius * 0.62;
        spineRightContour[i].y = pt.y - ny * radius * 0.62;
      }

      // --------------------------------------------------
      // 0. FLOATING DROP SHADOW (DEPTH OVER DOM)
      // --------------------------------------------------
      ctx.save();
      ctx.translate(0, 18);
      ctx.beginPath();
      ctx.moveTo(dragonSpine[0].x, dragonSpine[0].y);
      for (let i = 1; i < DRAGON_SEGMENTS; i++) {
        ctx.lineTo(dragonSpine[i].x, dragonSpine[i].y);
      }
      ctx.strokeStyle = "rgba(0, 0, 0, 0.28)";
      ctx.lineWidth = 18;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();

      // --------------------------------------------------
      // 1. 4 ARTICULATED PLASMA-CLAW LIMBS (2-Bone IK)
      // --------------------------------------------------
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
          x: spinePt.x + Math.cos(normalAng) * 14,
          y: spinePt.y + Math.sin(normalAng) * 14,
        };

        const reachOffsetAng = normalAng + Math.sin(time * 0.005 + segIndex) * 0.35;
        const desiredFootPos: Point2D = {
          x: shoulderPos.x + Math.cos(reachOffsetAng) * (upperLen + lowerLen * 0.75),
          y: shoulderPos.y + Math.sin(reachOffsetAng) * (upperLen + lowerLen * 0.75),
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

        drawTaperedArmorLimb(ctx, shoulderPos, elbowPos, 2.8, 2.1, "rgba(228, 228, 231, 0.65)");
        drawTaperedArmorLimb(ctx, elbowPos, clawTargetRef, 2.1, 1.2, "rgba(34, 211, 238, 0.55)");

        drawGlowingStroke(
          ctx,
          () => {
            ctx.moveTo(shoulderPos.x, shoulderPos.y);
            ctx.lineTo(elbowPos.x, elbowPos.y);
          },
          "rgba(16, 185, 129, 0.35)",
          3.2,
          "rgba(167, 243, 208, 0.85)",
          0.9
        );

        drawEnergyOrb(ctx, elbowPos.x, elbowPos.y, 2.3, "#ecfdf5", "rgba(34, 211, 238, 0.9)");

        // 3 Glowing Cyber-Talons
        const footAngle = Math.atan2(clawTargetRef.y - elbowPos.y, clawTargetRef.x - elbowPos.x);
        const talonLength = 12;
        drawGlowingStroke(
          ctx,
          () => {
            for (const spread of [-0.45, 0, 0.45]) {
              const talonAngle = footAngle + spread;
              ctx.moveTo(clawTargetRef.x, clawTargetRef.y);
              ctx.lineTo(
                clawTargetRef.x + Math.cos(talonAngle) * talonLength,
                clawTargetRef.y + Math.sin(talonAngle) * talonLength
              );
            }
          },
          "rgba(16, 185, 129, 0.45)",
          3,
          "#ecfdf5",
          1.1
        );
      };

      drawClawLimb(6, "left", clawFrontLeft, 26, 28);
      drawClawLimb(6, "right", clawFrontRight, 26, 28);
      drawClawLimb(18, "left", clawRearLeft, 28, 30);
      drawClawLimb(18, "right", clawRearRight, 28, 30);

      // --------------------------------------------------
      // 2. SCALLOPED CYBER-HOLOGRAM 5-FINGER WINGS
      // --------------------------------------------------
      const wingPivot = dragonSpine[5];
      const wingAngle = dragonAngles[5];
      const flapCycle = Math.sin(time * 0.007) * 0.45;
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
        const elbowY = isLeft ? -humerusLen * 0.35 : humerusLen * 0.35;

        const forearmLen = 50;
        const carpusX = elbowX + forearmLen * 0.95;
        const carpusY = elbowY + (isLeft ? -forearmLen * 0.2 : forearmLen * 0.2);

        const fingerLengths = [98, 120, 108, 88, 66];
        const fingerBaseAngles = isLeft
          ? [-0.7, -0.35, 0.0, 0.32, 0.65]
          : [0.7, 0.35, 0.0, -0.32, -0.65];

        const fingerTips: Point2D[] = [];
        for (let f = 0; f < 5; f++) {
          const fAngle = fingerBaseAngles[f] * flightSpread;
          const fLen = fingerLengths[f];
          fingerTips.push({
            x: carpusX + Math.cos(fAngle) * fLen,
            y: carpusY + Math.sin(fAngle) * fLen,
          });
        }

        // Scalloped Luminous Holographic Membrane
        const wingGrad = ctx.createRadialGradient(carpusX * 0.5, elbowY, 8, carpusX, carpusY, 130);
        wingGrad.addColorStop(0, "rgba(34, 211, 238, 0.24)");
        wingGrad.addColorStop(0.5, "rgba(16, 185, 129, 0.14)");
        wingGrad.addColorStop(1, "rgba(16, 185, 129, 0.02)");

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(elbowX, elbowY);
        ctx.lineTo(carpusX, carpusY);
        ctx.lineTo(fingerTips[0].x, fingerTips[0].y);
        for (let f = 0; f < 4; f++) {
          const currTip = fingerTips[f];
          const nextTip = fingerTips[f + 1];
          const midX = (currTip.x + nextTip.x) * 0.5;
          const midY = (currTip.y + nextTip.y) * 0.5;
          const pullX = (carpusX + midX) * 0.5 + (midX - carpusX) * 0.34;
          const pullY = (carpusY + midY) * 0.5 + (midY - carpusY) * 0.34;
          ctx.quadraticCurveTo(pullX, pullY, nextTip.x, nextTip.y);
        }
        ctx.quadraticCurveTo(
          elbowX * 0.6,
          fingerTips[4].y * 0.65,
          0,
          isLeft ? 16 : -16
        );
        ctx.closePath();

        ctx.fillStyle = wingGrad;
        ctx.fill();
        ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Circuit Vein Arcs inside membrane
        ctx.strokeStyle = "rgba(167, 243, 208, 0.22)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let f = 0; f < 4; f++) {
          const pA = {
            x: carpusX + (fingerTips[f].x - carpusX) * 0.55,
            y: carpusY + (fingerTips[f].y - carpusY) * 0.55,
          };
          const pB = {
            x: carpusX + (fingerTips[f + 1].x - carpusX) * 0.55,
            y: carpusY + (fingerTips[f + 1].y - carpusY) * 0.55,
          };
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
        }
        ctx.stroke();

        // Tapered Metallic Wing Armature
        drawTaperedArmorLimb(ctx, { x: 0, y: 0 }, { x: elbowX, y: elbowY }, 3.4, 2.6);
        drawTaperedArmorLimb(ctx, { x: elbowX, y: elbowY }, { x: carpusX, y: carpusY }, 2.6, 2.0);

        // Luminous Phalange Spars & Tip Orbs
        drawGlowingStroke(
          ctx,
          () => {
            ctx.moveTo(0, 0);
            ctx.lineTo(elbowX, elbowY);
            ctx.lineTo(carpusX, carpusY);
            for (let f = 0; f < 5; f++) {
              ctx.moveTo(carpusX, carpusY);
              ctx.lineTo(fingerTips[f].x, fingerTips[f].y);
            }
          },
          "rgba(16, 185, 129, 0.38)",
          3.2,
          "rgba(228, 228, 231, 0.85)",
          1.1
        );

        for (let f = 0; f < 5; f++) {
          drawEnergyOrb(
            ctx,
            fingerTips[f].x,
            fingerTips[f].y,
            1.7,
            "#ecfdf5",
            "rgba(34, 211, 238, 0.85)"
          );
        }

        drawEnergyOrb(ctx, elbowX, elbowY, 2.6, "#ecfdf5", "rgba(16, 185, 129, 0.95)");
        drawEnergyOrb(ctx, carpusX, carpusY, 2.3, "#ecfdf5", "rgba(34, 211, 238, 0.95)");

        ctx.restore();
      }
      ctx.restore();

      // --------------------------------------------------
      // 3. CONTINUOUS METALLIC BODY SILHOUETTE + ARMOR
      // --------------------------------------------------
      ctx.beginPath();
      ctx.moveTo(spineLeftContour[0].x, spineLeftContour[0].y);
      for (let i = 1; i < DRAGON_SEGMENTS - 1; i++) {
        const midX = (spineLeftContour[i].x + spineLeftContour[i + 1].x) * 0.5;
        const midY = (spineLeftContour[i].y + spineLeftContour[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(spineLeftContour[i].x, spineLeftContour[i].y, midX, midY);
      }
      const tailEnd = dragonSpine[DRAGON_SEGMENTS - 1];
      ctx.lineTo(tailEnd.x, tailEnd.y);
      for (let i = DRAGON_SEGMENTS - 2; i >= 1; i--) {
        const midX = (spineRightContour[i].x + spineRightContour[i - 1].x) * 0.5;
        const midY = (spineRightContour[i].y + spineRightContour[i - 1].y) * 0.5;
        ctx.quadraticCurveTo(spineRightContour[i].x, spineRightContour[i].y, midX, midY);
      }
      ctx.closePath();

      const bodyGrad = ctx.createLinearGradient(
        dragonSpine[0].x,
        dragonSpine[0].y,
        tailEnd.x,
        tailEnd.y
      );
      bodyGrad.addColorStop(0, "#18181b");
      bodyGrad.addColorStop(0.45, "#09090b");
      bodyGrad.addColorStop(1, "#111827");
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(16, 185, 129, 0.32)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // 45 Vertebrae, Rib Blades & Tail Plasma Glaive
      for (let i = DRAGON_SEGMENTS - 1; i >= 1; i--) {
        const pt = dragonSpine[i];
        const ang = dragonAngles[i];
        const progress = 1 - i / DRAGON_SEGMENTS;
        const segRadius = Math.max(2, 14 * Math.sin(progress * Math.PI));

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(ang);

        // Swept Cyber-Ribs
        if (i >= 3 && i <= 34) {
          const ribWidth = segRadius * 2.25;
          ctx.strokeStyle =
            i % 2 === 0 ? "rgba(228, 228, 231, 0.48)" : "rgba(34, 211, 238, 0.3)";
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.moveTo(-segRadius * 0.3, -ribWidth);
          ctx.lineTo(0, -segRadius * 0.48);
          ctx.lineTo(segRadius * 0.22, -ribWidth * 0.88);
          ctx.moveTo(-segRadius * 0.3, ribWidth);
          ctx.lineTo(0, segRadius * 0.48);
          ctx.lineTo(segRadius * 0.22, ribWidth * 0.88);
          ctx.stroke();
        }

        // Layered Metallic Dorsal Armor Plate
        const plateGrad = ctx.createLinearGradient(0, -segRadius, 0, 2);
        plateGrad.addColorStop(0, "#3f3f46");
        plateGrad.addColorStop(1, "#09090b");

        ctx.fillStyle = plateGrad;
        ctx.strokeStyle =
          i % 3 === 0 ? "rgba(34, 211, 238, 0.65)" : "rgba(228, 228, 231, 0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-segRadius * 0.45, 0);
        ctx.lineTo(-segRadius * 0.1, -segRadius * 0.92);
        ctx.lineTo(segRadius * 0.45, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Tail Plasma Glaive Blade
        if (i === DRAGON_SEGMENTS - 2) {
          const glaiveGrad = ctx.createLinearGradient(-10, -20, 28, 20);
          glaiveGrad.addColorStop(0, "#27272a");
          glaiveGrad.addColorStop(0.5, "#09090b");
          glaiveGrad.addColorStop(1, "#064e3b");

          ctx.fillStyle = glaiveGrad;
          ctx.beginPath();
          ctx.moveTo(-8, 0);
          ctx.lineTo(2, -20);
          ctx.lineTo(30, 0);
          ctx.lineTo(2, 20);
          ctx.closePath();
          ctx.fill();

          drawGlowingStroke(
            ctx,
            () => {
              ctx.moveTo(-8, 0);
              ctx.lineTo(2, -20);
              ctx.lineTo(30, 0);
              ctx.lineTo(2, 20);
              ctx.closePath();
            },
            "rgba(34, 211, 238, 0.55)",
            4,
            "#a7f3d0",
            1.3
          );
        }

        ctx.restore();
      }

      // --------------------------------------------------
      // 4. NEURAL LINK SPINE LASER + TRAVELING ENERGY PULSE
      // --------------------------------------------------
      drawGlowingStroke(
        ctx,
        () => {
          ctx.moveTo(dragonSpine[0].x, dragonSpine[0].y);
          for (let i = 1; i < DRAGON_SEGMENTS; i++) {
            ctx.lineTo(dragonSpine[i].x, dragonSpine[i].y);
          }
        },
        "rgba(16, 185, 129, 0.45)",
        4.2,
        "rgba(167, 243, 208, 0.92)",
        1.3
      );

      // Traveling Surge Pulse along Spine
      const pulseSeg = Math.floor(((time * 0.025) % (DRAGON_SEGMENTS - 2)) + 1);
      const pulsePt = dragonSpine[pulseSeg];
      drawEnergyOrb(ctx, pulsePt.x, pulsePt.y, 2.8, "#ffffff", "rgba(34, 211, 238, 0.95)");

      // Plasma Wake Particle at Tail Tip
      if (Math.random() < 0.35 + Math.min(currentSpeed * 0.05, 0.45)) {
        const tailAng = dragonAngles[DRAGON_SEGMENTS - 1];
        spawnParticle(
          tailEnd.x + Math.cos(tailAng) * 14,
          tailEnd.y + Math.sin(tailAng) * 14,
          Math.cos(tailAng) * 0.6 + (Math.random() - 0.5) * 0.4,
          Math.sin(tailAng) * 0.6 + (Math.random() - 0.5) * 0.4,
          1.7 + Math.random() * 1.4,
          0.45 + Math.random() * 0.25,
          Math.random() > 0.4 ? "emerald" : "cyan"
        );
      }

      // --------------------------------------------------
      // 5. MECHA-DRAGON HEAD, CYBER-VISOR & ENERGY JAW
      // --------------------------------------------------
      const head = dragonSpine[0];
      const headAngle = dragonAngles[0];
      const jawOpenAmount = Math.min(currentSpeed * 0.05, 0.48);

      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(headAngle + Math.PI);

      // Muzzle Plasma Core Glow when jaw opens
      if (jawOpenAmount > 0.1) {
        drawEnergyOrb(
          ctx,
          14,
          3,
          3.5 + jawOpenAmount * 6,
          "#ecfdf5",
          "rgba(34, 211, 238, 0.85)"
        );
      }

      // Articulated Lower Jaw
      ctx.save();
      ctx.rotate(jawOpenAmount);
      const jawGrad = ctx.createLinearGradient(-4, 4, 24, 10);
      jawGrad.addColorStop(0, "#27272a");
      jawGrad.addColorStop(1, "#09090b");
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(25, 6);
      ctx.lineTo(16, 11);
      ctx.lineTo(-4, 7);
      ctx.closePath();
      ctx.fillStyle = jawGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.7)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Main Armored Cranium
      const headGrad = ctx.createLinearGradient(-20, -18, 28, 18);
      headGrad.addColorStop(0, "#3f3f46");
      headGrad.addColorStop(0.5, "#18181b");
      headGrad.addColorStop(1, "#09090b");

      ctx.beginPath();
      ctx.moveTo(30, 0);
      ctx.lineTo(15, -10);
      ctx.lineTo(-15, -19);
      ctx.lineTo(-6, -8);
      ctx.lineTo(-22, -10);
      ctx.lineTo(-10, -2);
      ctx.lineTo(-19, 0);
      ctx.lineTo(-10, 2);
      ctx.lineTo(-22, 10);
      ctx.lineTo(-6, 8);
      ctx.lineTo(-15, 19);
      ctx.lineTo(15, 10);
      ctx.closePath();
      ctx.fillStyle = headGrad;
      ctx.fill();
      ctx.strokeStyle = "#f4f4f5";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Cyber Visor Grid & Dual Sensor Optics
      drawGlowingStroke(
        ctx,
        () => {
          ctx.moveTo(8, -13);
          ctx.lineTo(8, 13);
          ctx.moveTo(-4, 0);
          ctx.lineTo(24, 0);
        },
        "rgba(34, 211, 238, 0.45)",
        2.5,
        "rgba(167, 243, 208, 0.9)",
        0.9
      );

      drawEnergyOrb(ctx, 9, -5.5, 2.4, "#ffffff", "rgba(16, 185, 129, 0.95)");
      drawEnergyOrb(ctx, 9, 5.5, 2.4, "#ffffff", "rgba(16, 185, 129, 0.95)");

      ctx.restore();

      // Glowing Sensory Barbels (Fluid Light Ribbons)
      const cosH = Math.cos(headAngle + Math.PI);
      const sinH = Math.sin(headAngle + Math.PI);
      const worldSnoutL: Point2D = {
        x: head.x + 26 * cosH + 4 * sinH,
        y: head.y + 26 * sinH - 4 * cosH,
      };
      const worldSnoutR: Point2D = {
        x: head.x + 26 * cosH - 4 * sinH,
        y: head.y + 26 * sinH + 4 * cosH,
      };

      const updateBarbel = (nodes: Point2D[], root: Point2D) => {
        nodes[0].x = root.x;
        nodes[0].y = root.y;
        for (let b = 1; b < nodes.length; b++) {
          nodes[b].x += (nodes[b - 1].x - nodes[b].x) * 0.25;
          nodes[b].y += (nodes[b - 1].y - nodes[b].y) * 0.25;
        }
        drawGlowingStroke(
          ctx,
          () => {
            ctx.moveTo(nodes[0].x, nodes[0].y);
            for (let b = 1; b < nodes.length; b++) {
              ctx.lineTo(nodes[b].x, nodes[b].y);
            }
          },
          "rgba(34, 211, 238, 0.45)",
          3.2,
          "#a7f3d0",
          1.1
        );
        const tip = nodes[nodes.length - 1];
        drawEnergyOrb(ctx, tip.x, tip.y, 1.8, "#ecfdf5", "rgba(34, 211, 238, 0.9)");
      };

      updateBarbel(barbelLeft, worldSnoutL);
      updateBarbel(barbelRight, worldSnoutR);

      if (jawOpenAmount > 0.16 && Math.random() < 0.3) {
        spawnParticle(
          head.x + 20 * cosH,
          head.y + 20 * sinH,
          cosH * 1.4 + (Math.random() - 0.5) * 0.6,
          sinH * 1.4 + (Math.random() - 0.5) * 0.6,
          1.5,
          0.35,
          "mint"
        );
      }
    };

    const renderSpider = (time: number, dt: number, effectiveTarget: Point2D) => {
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

      // Update Dual-Ring Footstep Shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += 1.65;
        sw.alpha *= 0.91;
        if (sw.alpha <= 0.02 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(s, 1);
          continue;
        }
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = `rgba(16, 185, 129, ${sw.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(34, 211, 238, ${sw.alpha * 0.65})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Soft Floor Drop Shadow beneath Chassis
      ctx.save();
      ctx.translate(spiderPos.x, spiderPos.y + 16);
      ctx.rotate(spiderAngle);
      const shadowGrad = ctx.createRadialGradient(-8, 0, 4, -8, 0, 46);
      shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.42)");
      shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(-8, 0, 46, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      let activeLiftSum = 0;

      spiderLegs.forEach((leg) => {
        const baseWorld = {
          x: spiderPos.x + leg.baseOffset.x * cosA - leg.baseOffset.y * sinA,
          y: spiderPos.y + leg.baseOffset.x * sinA + leg.baseOffset.y * cosA,
        };

        const legReach = 66 + leg.index * 15;
        const sideAngle = leg.side === "left" ? -Math.PI * 0.5 : Math.PI * 0.5;
        const fwdBias = (leg.side === "left" ? 1 : -1) * (1.5 - leg.index) * 0.35;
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

        if (!leg.isStepping && stretch > 30 && groupCanStep) {
          leg.isStepping = true;
          leg.stepProgress = 0;
          leg.liftFoot = { ...leg.currentFoot };
          const leadScale = Math.min(dist * 0.14, 18);
          const dirX = dist > 1 ? (dx / dist) * leadScale : 0;
          const dirY = dist > 1 ? (dy / dist) * leadScale : 0;
          leg.targetFoot = {
            x: idealFoot.x + dirX,
            y: idealFoot.y + dirY,
          };
        }

        if (leg.isStepping) {
          leg.stepProgress += dt * 5.0;
          if (leg.stepProgress >= 1) {
            leg.stepProgress = 1;
            leg.isStepping = false;
            leg.currentFoot = { ...leg.targetFoot };

            shockwaves.push({
              x: leg.currentFoot.x,
              y: leg.currentFoot.y,
              radius: 3,
              maxRadius: 26,
              alpha: 0.85,
            });
            spawnParticle(leg.currentFoot.x, leg.currentFoot.y, 0, -0.4, 1.8, 0.3, "cyan");
          } else {
            const p = leg.stepProgress;
            const smoothP = p * p * (3 - 2 * p);
            const lift = Math.sin(p * Math.PI) * 21;
            activeLiftSum += lift;
            leg.currentFoot.x =
              leg.liftFoot.x + (leg.targetFoot.x - leg.liftFoot.x) * smoothP;
            leg.currentFoot.y =
              leg.liftFoot.y + (leg.targetFoot.y - leg.liftFoot.y) * smoothP - lift;
          }
        }

        // 3-Joint Kinematics: Coxa, Femur, Tibia/Tarsus
        const coxaLen = 14;
        const coxaAngle = Math.atan2(
          leg.currentFoot.y - baseWorld.y,
          leg.currentFoot.x - baseWorld.x
        );
        const hipPos = {
          x: baseWorld.x + Math.cos(coxaAngle) * coxaLen,
          y: baseWorld.y + Math.sin(coxaAngle) * coxaLen,
        };

        const femurLength = 38 + leg.index * 4;
        const tibiaLength = 48 + leg.index * 4;
        const kneeWorld = solve2BoneIK(
          hipPos,
          leg.currentFoot,
          femurLength,
          tibiaLength,
          leg.side === "left" ? -1 : 1
        );

        // Tapered Mechanical Leg Armor
        drawTaperedArmorLimb(ctx, baseWorld, hipPos, 2.5, 2.8);
        drawTaperedArmorLimb(ctx, hipPos, kneeWorld, 3.0, 2.3, "rgba(228, 228, 231, 0.7)");
        drawTaperedArmorLimb(ctx, kneeWorld, leg.currentFoot, 2.2, 0.9, "rgba(34, 211, 238, 0.6)");

        // Glowing Hydraulic Fiber Conduit
        drawGlowingStroke(
          ctx,
          () => {
            ctx.moveTo(hipPos.x, hipPos.y);
            ctx.lineTo(kneeWorld.x, kneeWorld.y);
            ctx.lineTo(leg.currentFoot.x, leg.currentFoot.y);
          },
          "rgba(16, 185, 129, 0.42)",
          3.0,
          "rgba(167, 243, 208, 0.88)",
          0.95
        );

        // Servo Energy Nodes & Plasma Foot Tip
        drawEnergyOrb(ctx, hipPos.x, hipPos.y, 1.9, "#ecfdf5", "rgba(16, 185, 129, 0.9)");
        drawEnergyOrb(ctx, kneeWorld.x, kneeWorld.y, 2.3, "#ecfdf5", "rgba(34, 211, 238, 0.95)");
        drawEnergyOrb(
          ctx,
          leg.currentFoot.x,
          leg.currentFoot.y,
          1.7,
          "#ffffff",
          "rgba(16, 185, 129, 0.9)"
        );
      });

      // Chassis with subtle gait recoil bob
      const bodyBob = -Math.min(activeLiftSum * 0.04, 4);
      ctx.save();
      ctx.translate(spiderPos.x, spiderPos.y + bodyBob);
      ctx.rotate(spiderAngle);

      // Armored Abdomen
      const abdGrad = ctx.createRadialGradient(-24, -4, 3, -20, 0, 22);
      abdGrad.addColorStop(0, "#27272a");
      abdGrad.addColorStop(0.7, "#111113");
      abdGrad.addColorStop(1, "#09090b");
      ctx.beginPath();
      ctx.ellipse(-20, 0, 20, 15.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = abdGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(228, 228, 231, 0.72)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Side Reactor Exhaust Vents
      drawGlowingStroke(
        ctx,
        () => {
          ctx.moveTo(-29, -10);
          ctx.lineTo(-14, -12);
          ctx.moveTo(-29, 10);
          ctx.lineTo(-14, 12);
        },
        "rgba(34, 211, 238, 0.5)",
        2.6,
        "#a7f3d0",
        0.9
      );

      // Dual Counter-Rotating Plasma Reactor Rings
      drawEnergyOrb(ctx, -20, 0, 5.2, "#ffffff", "rgba(16, 185, 129, 0.95)");
      const ringSpin = time * 0.003;
      ctx.save();
      ctx.translate(-20, 0);
      ctx.globalCompositeOperation = "lighter";
      ctx.rotate(ringSpin);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.8)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, 0, Math.PI * 0.7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, Math.PI, Math.PI * 1.7);
      ctx.stroke();

      ctx.rotate(-ringSpin * 2.1);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.75)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, 0.2, Math.PI * 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, Math.PI + 0.2, Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();

      // Hexagonal Armored Cephalothorax
      const cephaGrad = ctx.createLinearGradient(-8, -11, 16, 11);
      cephaGrad.addColorStop(0, "#3f3f46");
      cephaGrad.addColorStop(0.55, "#18181b");
      cephaGrad.addColorStop(1, "#09090b");
      ctx.beginPath();
      ctx.moveTo(15, 0);
      ctx.lineTo(8, -11);
      ctx.lineTo(-9, -9.5);
      ctx.lineTo(-9, 9.5);
      ctx.lineTo(8, 11);
      ctx.closePath();
      ctx.fillStyle = cephaGrad;
      ctx.fill();
      ctx.strokeStyle = "#f4f4f5";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Articulated Plasma Mandibles (Chelicerae)
      const pincerTwitch = Math.sin(time * 0.009) * 0.2;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(14, side * 3.5);
        ctx.rotate(-side * (0.32 + pincerTwitch));
        drawGlowingStroke(
          ctx,
          () => {
            ctx.moveTo(0, 0);
            ctx.lineTo(8, side * 2.5);
            ctx.lineTo(13, -side * 1.2);
          },
          "rgba(34, 211, 238, 0.5)",
          3.0,
          "#ecfdf5",
          1.2
        );
        ctx.restore();
      }

      // Multi-Point Glowing Cyber Sensor Eyes
      drawEnergyOrb(ctx, 8.5, -4.5, 2.0, "#ffffff", "rgba(34, 211, 238, 0.95)");
      drawEnergyOrb(ctx, 8.5, 4.5, 2.0, "#ffffff", "rgba(34, 211, 238, 0.95)");
      drawEnergyOrb(
        ctx,
        4.5,
        -7.2,
        1.5,
        "#fef3c7",
        "rgba(245, 158, 11, 0.95)",
        "rgba(245, 158, 11, 0)"
      );
      drawEnergyOrb(
        ctx,
        4.5,
        7.2,
        1.5,
        "#fef3c7",
        "rgba(245, 158, 11, 0.95)",
        "rgba(245, 158, 11, 0)"
      );

      ctx.restore();
    };

    // ----------------------------------------------------
    // MAIN PROCEDURAL RENDER LOOP (60 FPS)
    // ----------------------------------------------------
    const renderLoop = (time: number) => {
      animFrame = requestAnimationFrame(renderLoop);
      if (!isVisible) return;

      const dt = Math.min((time - prevTime) / 1000, 0.1);
      prevTime = time;

      ctx.clearRect(0, 0, width, height);

      const currentMode = modeRef.current;
      if (currentMode === "off") return;

      const idleTime = time - lastActivityTime;
      const isIdle = !hasPointerActivity || idleTime > 3500;
      const effectiveTarget = { ...target };

      if (isIdle) {
        const tSec = time * 0.001;
        effectiveTarget.x =
          width * 0.5 + Math.sin(tSec * 0.65) * (width * 0.35) + Math.cos(tSec * 1.4) * 70;
        effectiveTarget.y =
          height * 0.5 + Math.cos(tSec * 0.55) * (height * 0.3) + Math.sin(tSec * 1.2) * 50;
      }

      // Smooth adaptive opacity (vivid when active, unobtrusive when idle)
      const desiredAlpha = isIdle ? 0.65 : 0.96;
      masterAlpha += (desiredAlpha - masterAlpha) * 0.08;
      reticleAlpha += ((isIdle ? 0 : 1) - reticleAlpha) * 0.12;

      ctx.save();
      ctx.globalAlpha = masterAlpha;

      drawCursorReticle(ctx, effectiveTarget, time, reticleAlpha);

      if (currentMode === "dragon") {
        renderDragon(time, effectiveTarget);
      } else if (currentMode === "spider") {
        renderSpider(time, dt, effectiveTarget);
      }

      updateAndRenderParticles(dt);
      ctx.restore();
    };

    animFrame = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40 select-none"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
