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

    // Lifecycle guard: stop RAF & clear canvas completely when CreatureFollower is disabled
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

    // Pointer state
    const pointer: Point2D = { x: width * 0.5, y: height * 0.35 };
    const target: Point2D = { x: pointer.x, y: pointer.y };
    let hasPointerActivity = false;
    let lastActivityTime = performance.now();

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
    const DRAGON_SEGMENTS = 45;
    const SEGMENT_DISTANCE = 14;
    const dragonSpine: Point2D[] = [];
    const dragonAngles: number[] = [];
    for (let i = 0; i < DRAGON_SEGMENTS; i++) {
      dragonSpine.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
      dragonAngles.push(0);
    }
    const dragonVel: Point2D = { x: 0, y: 0 };

    // Sensory Barbels (whiskers) spring nodes
    const barbelLeft: Point2D[] = [
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
    ];
    const barbelRight: Point2D[] = [
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
      { x: pointer.x, y: pointer.y },
    ];

    // 4-limb IK targets
    const clawFrontLeft: Point2D = { x: pointer.x, y: pointer.y };
    const clawFrontRight: Point2D = { x: pointer.x, y: pointer.y };
    const clawRearLeft: Point2D = { x: pointer.x, y: pointer.y };
    const clawRearRight: Point2D = { x: pointer.x, y: pointer.y };

    // ----------------------------------------------------
    // CYBER-SPIDER KINEMATICS DATA (8 Articulated Legs)
    // ----------------------------------------------------
    const spiderPos: Point2D = { x: pointer.x, y: pointer.y };
    let spiderAngle = 0;
    const spiderLegs: SpiderLeg[] = [];
    const shockwaves: ShockwaveRing[] = [];
    const LEG_COUNT = 8;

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
          x: isLeft ? -15 : 15,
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

      // Ambient wandering when idle
      const idleTime = time - lastActivityTime;
      const effectiveTarget = { ...target };
      if (!hasPointerActivity || idleTime > 3500) {
        const tSec = time * 0.001;
        effectiveTarget.x =
          width * 0.5 + Math.sin(tSec * 0.65) * (width * 0.35) + Math.cos(tSec * 1.4) * 70;
        effectiveTarget.y =
          height * 0.5 + Math.cos(tSec * 0.55) * (height * 0.3) + Math.sin(tSec * 1.2) * 50;
      }

      // ====================================================
      // MODE 1: SKELETAL MECHA-LEVIATHAN (45 SEGMENTS)
      // ====================================================
      if (currentMode === "dragon") {
        const headTargetDistX = effectiveTarget.x - dragonSpine[0].x;
        const headTargetDistY = effectiveTarget.y - dragonSpine[0].y;
        const headDist = Math.hypot(headTargetDistX, headTargetDistY);

        dragonVel.x += (headTargetDistX * 0.06 - dragonVel.x) * 0.16;
        dragonVel.y += (headTargetDistY * 0.06 - dragonVel.y) * 0.16;

        dragonSpine[0].x += dragonVel.x;
        dragonSpine[0].y += dragonVel.y;

        const currentSpeed = Math.hypot(dragonVel.x, dragonVel.y);
        const undulationSpeed = 0.007 + Math.min(currentSpeed * 0.0005, 0.008);
        const slitherAmp = Math.min(1.8 + currentSpeed * 0.12, 3.2);

        // Inverse Kinematics along 45 vertebrae
        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          const prev = dragonSpine[i - 1];
          const curr = dragonSpine[i];

          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          let angle = Math.atan2(dy, dx);

          angle += (Math.sin(time * undulationSpeed - i * 0.28) * slitherAmp * (i / DRAGON_SEGMENTS)) * 0.11;

          curr.x = prev.x + Math.cos(angle) * SEGMENT_DISTANCE;
          curr.y = prev.y + Math.sin(angle) * SEGMENT_DISTANCE;

          dragonAngles[i] = angle;
        }
        dragonAngles[0] = Math.atan2(dragonVel.y, dragonVel.x);

        // --------------------------------------------------
        // 4 ARTICULATED CLAW LIMBS (2-Bone IK)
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
            x: spinePt.x + Math.cos(normalAng) * 16,
            y: spinePt.y + Math.sin(normalAng) * 16,
          };

          const reachOffsetAng = normalAng + (Math.sin(time * 0.005 + segIndex) * 0.35);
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

          // Outer heavy armature
          ctx.strokeStyle = "rgba(228, 228, 231, 0.6)";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(shoulderPos.x, shoulderPos.y);
          ctx.lineTo(elbowPos.x, elbowPos.y);
          ctx.lineTo(clawTargetRef.x, clawTargetRef.y);
          ctx.stroke();

          // Inner hydraulic line
          ctx.strokeStyle = "rgba(199, 46, 54, 0.45)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(shoulderPos.x, shoulderPos.y);
          ctx.lineTo(elbowPos.x, elbowPos.y);
          ctx.stroke();

          // Joint servo rings
          ctx.fillStyle = "#C72E36";
          ctx.beginPath();
          ctx.arc(elbowPos.x, elbowPos.y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          // 3 Articulated Talons at foot
          const footAngle = Math.atan2(clawTargetRef.y - elbowPos.y, clawTargetRef.x - elbowPos.x);
          const talonLength = 11;
          for (const spread of [-0.45, 0, 0.45]) {
            const talonAngle = footAngle + spread;
            ctx.strokeStyle = "#DEDDD5";
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(clawTargetRef.x, clawTargetRef.y);
            ctx.lineTo(
              clawTargetRef.x + Math.cos(talonAngle) * talonLength,
              clawTargetRef.y + Math.sin(talonAngle) * talonLength
            );
            ctx.stroke();
          }
        };

        drawClawLimb(6, "left", clawFrontLeft, 26, 28);
        drawClawLimb(6, "right", clawFrontRight, 26, 28);
        drawClawLimb(18, "left", clawRearLeft, 28, 30);
        drawClawLimb(18, "right", clawRearRight, 28, 30);

        // --------------------------------------------------
        // ARTICULATED MULTI-PHALANGE 5-FINGER WINGS
        // --------------------------------------------------
        const wingPivot = dragonSpine[5];
        const wingAngle = dragonAngles[5];
        const flapCycle = Math.sin(time * 0.007) * 0.45;
        const flightSpread = Math.min(0.25 + currentSpeed * 0.04, 0.6);

        ctx.save();
        ctx.translate(wingPivot.x, wingPivot.y);
        ctx.rotate(wingAngle);

        for (const isLeft of [true, false]) {
          ctx.save();
          const baseSideAngle = isLeft ? -Math.PI * 0.5 + flapCycle : Math.PI * 0.5 - flapCycle;
          ctx.rotate(baseSideAngle);

          // 1. Humerus (Bahu ke Siku)
          const humerusLen = 42;
          const elbowX = humerusLen * 0.9;
          const elbowY = isLeft ? -humerusLen * 0.35 : humerusLen * 0.35;

          // 2. Radius & Ulna (Siku ke Carpus / Pergelangan)
          const forearmLen = 48;
          const carpusX = elbowX + forearmLen * 0.95;
          const carpusY = elbowY + (isLeft ? -forearmLen * 0.2 : forearmLen * 0.2);

          // 3. 5-Jari Tulang Sayap (Phalanges)
          const fingerLengths = [95, 115, 105, 85, 65];
          const fingerBaseAngles = isLeft
            ? [-0.7, -0.35, 0.0, 0.32, 0.65]
            : [0.7, 0.35, 0.0, -0.32, -0.65];

          const fingerTips: Point2D[] = [];

          for (let f = 0; f < 5; f++) {
            const fAngle = fingerBaseAngles[f] * flightSpread;
            const fLen = fingerLengths[f];
            const tipX = carpusX + Math.cos(fAngle) * fLen;
            const tipY = carpusY + Math.sin(fAngle) * fLen;
            fingerTips.push({ x: tipX, y: tipY });
          }

          // 4. Membran Jaringan Karbon Semi-Transparan
          ctx.beginPath();
          ctx.moveTo(0, 0); // Pangkal bahu
          ctx.lineTo(elbowX, elbowY);
          ctx.lineTo(carpusX, carpusY);
          for (let f = 0; f < 5; f++) {
            ctx.lineTo(fingerTips[f].x, fingerTips[f].y);
          }
          ctx.lineTo(0, isLeft ? 15 : -15);
          ctx.closePath();
          ctx.fillStyle = "rgba(199, 46, 54, 0.08)";
          ctx.fill();
          ctx.strokeStyle = "rgba(222, 221, 213, 0.32)";
          ctx.lineWidth = 1;
          ctx.stroke();

          // 5. Gambar Tulang Rangka Bahu, Siku & Jari
          ctx.strokeStyle = "rgba(222, 221, 213, 0.78)";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(elbowX, elbowY);
          ctx.lineTo(carpusX, carpusY);
          ctx.stroke();

          ctx.strokeStyle = "rgba(166, 175, 185, 0.55)";
          ctx.lineWidth = 1.2;
          for (let f = 0; f < 5; f++) {
            ctx.beginPath();
            ctx.moveTo(carpusX, carpusY);
            ctx.lineTo(fingerTips[f].x, fingerTips[f].y);
            ctx.stroke();

            ctx.fillStyle = "#C72E36";
            ctx.beginPath();
            ctx.arc(fingerTips[f].x, fingerTips[f].y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = "#E04D55";
          ctx.beginPath();
          ctx.arc(elbowX, elbowY, 2.5, 0, Math.PI * 2);
          ctx.arc(carpusX, carpusY, 2, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
        ctx.restore();

        // --------------------------------------------------
        // 45 VERTEBRAE, RUSUK BERLAPIS & DORSAL ARMOR
        // --------------------------------------------------
        for (let i = DRAGON_SEGMENTS - 1; i >= 1; i--) {
          const pt = dragonSpine[i];
          const ang = dragonAngles[i];
          const progress = 1 - i / DRAGON_SEGMENTS;
          const segRadius = Math.max(2, 14 * Math.sin(progress * Math.PI));

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(ang);

          // Vertebral ring
          ctx.strokeStyle = i % 2 === 0 ? "rgba(222, 221, 213, 0.65)" : "rgba(166, 175, 185, 0.42)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(0, 0, segRadius * 0.7, segRadius * 0.45, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Lempengan Armor Dorsal di tiap ruas
          ctx.fillStyle = "#26282D";
          ctx.strokeStyle = "rgba(222, 221, 213, 0.5)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-segRadius * 0.4, 0);
          ctx.lineTo(0, -segRadius * 0.85);
          ctx.lineTo(segRadius * 0.4, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Rusuk melengkung
          if (i >= 3 && i <= 34) {
            const ribWidth = segRadius * 2.3;
            ctx.strokeStyle = "rgba(222, 221, 213, 0.36)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-segRadius * 0.25, -ribWidth);
            ctx.lineTo(0, -segRadius * 0.45);
            ctx.lineTo(segRadius * 0.25, -ribWidth);

            ctx.moveTo(-segRadius * 0.25, ribWidth);
            ctx.lineTo(0, segRadius * 0.45);
            ctx.lineTo(segRadius * 0.25, ribWidth);
            ctx.stroke();
          }

          // Tail glaive blade di ujung ekor
          if (i >= 42) {
            ctx.fillStyle = "#101114";
            ctx.strokeStyle = "#C72E36";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(0, -18);
            ctx.lineTo(24, 0);
            ctx.lineTo(0, 18);
            ctx.lineTo(-8, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          ctx.restore();
        }

        // Neural link cable
        ctx.beginPath();
        ctx.moveTo(dragonSpine[0].x, dragonSpine[0].y);
        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          ctx.lineTo(dragonSpine[i].x, dragonSpine[i].y);
        }
        ctx.strokeStyle = "rgba(199, 46, 54, 0.58)";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Mecha-Dragon Head & Jaw
        const head = dragonSpine[0];
        const headAngle = dragonAngles[0];

        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(headAngle + Math.PI);

        // Articulated Lower Jaw
        const jawOpenAmount = Math.min(currentSpeed * 0.05, 0.45);
        ctx.save();
        ctx.rotate(jawOpenAmount);
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(24, 6);
        ctx.lineTo(16, 10);
        ctx.lineTo(-4, 7);
        ctx.closePath();
        ctx.fillStyle = "#101114";
        ctx.fill();
        ctx.strokeStyle = "rgba(222, 221, 213, 0.62)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();

        // Main Armored Cranium
        ctx.beginPath();
        ctx.moveTo(28, 0);
        ctx.lineTo(14, -10);
        ctx.lineTo(-14, -18);
        ctx.lineTo(-6, -8);
        ctx.lineTo(-20, -10);
        ctx.lineTo(-10, -2);
        ctx.lineTo(-18, 0);
        ctx.lineTo(-10, 2);
        ctx.lineTo(-20, 10);
        ctx.lineTo(-6, 8);
        ctx.lineTo(-14, 18);
        ctx.lineTo(14, 10);
        ctx.closePath();
        ctx.fillStyle = "#101114";
        ctx.fill();
        ctx.strokeStyle = "#DEDDD5";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Dual crimson sensor optics
        ctx.fillStyle = "#E04D55";
        ctx.beginPath();
        ctx.arc(8, -5, 2.2, 0, Math.PI * 2);
        ctx.arc(8, 5, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(199, 46, 54, 0.48)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(8, -12);
        ctx.lineTo(8, 12);
        ctx.moveTo(-2, 0);
        ctx.lineTo(22, 0);
        ctx.stroke();

        const snoutL: Point2D = { x: 26, y: -4 };
        const snoutR: Point2D = { x: 26, y: 4 };

        ctx.restore();

        // Sensory Barbels Spring Simulation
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
            nodes[b].x += (nodes[b - 1].x - nodes[b].x) * 0.28;
            nodes[b].y += (nodes[b - 1].y - nodes[b].y) * 0.28;
          }

          ctx.beginPath();
          ctx.moveTo(nodes[0].x, nodes[0].y);
          for (let b = 1; b < nodes.length; b++) {
            ctx.lineTo(nodes[b].x, nodes[b].y);
          }
          ctx.strokeStyle = "rgba(199, 46, 54, 0.55)";
          ctx.lineWidth = 1;
          ctx.stroke();
        };

        updateBarbel(barbelLeft, worldSnoutL);
        updateBarbel(barbelRight, worldSnoutR);
      } else if (currentMode === "spider") {
        // ====================================================
        // MODE 2: TACTICAL CYBER-ARACHNID (3-JOINT IK + RIPPLES)
        // ====================================================
        const dx = effectiveTarget.x - spiderPos.x;
        const dy = effectiveTarget.y - spiderPos.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 2) {
          spiderPos.x += dx * 0.06;
          spiderPos.y += dy * 0.06;
          const targetAngle = Math.atan2(dy, dx);
          const angleDiff = Math.atan2(
            Math.sin(targetAngle - spiderAngle),
            Math.cos(targetAngle - spiderAngle)
          );
          spiderAngle += angleDiff * 0.08;
        }

        const cosA = Math.cos(spiderAngle);
        const sinA = Math.sin(spiderAngle);

        // Update Footstep Shockwaves
        for (let s = shockwaves.length - 1; s >= 0; s--) {
          const sw = shockwaves[s];
          sw.radius += 1.4;
          sw.alpha *= 0.92;
          if (sw.alpha <= 0.02 || sw.radius >= sw.maxRadius) {
            shockwaves.splice(s, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(199, 46, 54, ${sw.alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        spiderLegs.forEach((leg) => {
          const baseWorld = {
            x: spiderPos.x + leg.baseOffset.x * cosA - leg.baseOffset.y * sinA,
            y: spiderPos.y + leg.baseOffset.x * sinA + leg.baseOffset.y * cosA,
          };

          const legReach = 65 + leg.index * 15;
          const sideAngle = leg.side === "left" ? -Math.PI * 0.5 : Math.PI * 0.5;
          const fwdBias = (1.5 - leg.index) * 0.35;
          const idealAngle = spiderAngle + sideAngle + fwdBias;

          const idealFoot = {
            x: spiderPos.x + Math.cos(idealAngle) * legReach,
            y: spiderPos.y + Math.sin(idealAngle) * legReach,
          };

          const stretch = Math.hypot(
            leg.currentFoot.x - idealFoot.x,
            leg.currentFoot.y - idealFoot.y
          );

          // Alternating tripod gait
          const groupCanStep =
            (leg.id % 2 === 0 && Math.floor(time / 180) % 2 === 0) ||
            (leg.id % 2 !== 0 && Math.floor(time / 180) % 2 !== 0);

          if (!leg.isStepping && stretch > 32 && groupCanStep) {
            leg.isStepping = true;
            leg.stepProgress = 0;
            leg.liftFoot = { ...leg.currentFoot };
            leg.targetFoot = {
              x: idealFoot.x + (dx > 0 ? 14 : -14),
              y: idealFoot.y + (dy > 0 ? 14 : -14),
            };
          }

          if (leg.isStepping) {
            leg.stepProgress += dt * 4.8;
            if (leg.stepProgress >= 1) {
              leg.stepProgress = 1;
              leg.isStepping = false;
              leg.currentFoot = { ...leg.targetFoot };

              // Trigger Footstep Shockwave Ripple
              shockwaves.push({
                x: leg.currentFoot.x,
                y: leg.currentFoot.y,
                radius: 3,
                maxRadius: 22,
                alpha: 0.8,
              });
            } else {
              const p = leg.stepProgress;
              const lift = Math.sin(p * Math.PI) * 18;
              leg.currentFoot.x = leg.liftFoot.x + (leg.targetFoot.x - leg.liftFoot.x) * p;
              leg.currentFoot.y =
                leg.liftFoot.y + (leg.targetFoot.y - leg.liftFoot.y) * p - lift;
            }
          }

          // 3-Joint Kinematics: Coxa, Femur, Tibia/Tarsus
          const coxaLen = 14;
          const coxaAngle = Math.atan2(leg.currentFoot.y - baseWorld.y, leg.currentFoot.x - baseWorld.x);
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

          // Outer Heavy Frame
          ctx.strokeStyle = "rgba(222, 221, 213, 0.62)";
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(baseWorld.x, baseWorld.y);
          ctx.lineTo(hipPos.x, hipPos.y);
          ctx.lineTo(kneeWorld.x, kneeWorld.y);
          ctx.lineTo(leg.currentFoot.x, leg.currentFoot.y);
          ctx.stroke();

          // Inner Hydraulic Line
          ctx.strokeStyle = "rgba(199, 46, 54, 0.48)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(hipPos.x, hipPos.y);
          ctx.lineTo(kneeWorld.x, kneeWorld.y);
          ctx.lineTo(leg.currentFoot.x, leg.currentFoot.y);
          ctx.stroke();

          // Joint servo rings
          ctx.fillStyle = "#C72E36";
          ctx.beginPath();
          ctx.arc(hipPos.x, hipPos.y, 2, 0, Math.PI * 2);
          ctx.arc(kneeWorld.x, kneeWorld.y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#DEDDD5";
          ctx.beginPath();
          ctx.arc(leg.currentFoot.x, leg.currentFoot.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });

        // Chassis: Cephalothorax & Reactor Abdomen
        ctx.save();
        ctx.translate(spiderPos.x, spiderPos.y);
        ctx.rotate(spiderAngle);

        // Abdomen dengan Indikator Reaktor di Punggung
        ctx.beginPath();
        ctx.ellipse(-20, 0, 19, 15, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#101114";
        ctx.fill();
        ctx.strokeStyle = "rgba(222, 221, 213, 0.65)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Glowing Core Reactor
        ctx.fillStyle = "#E04D55";
        ctx.beginPath();
        ctx.arc(-20, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(199, 46, 54, 0.55)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Cephalothorax (Kepala Pelat Baja Heksagonal)
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.lineTo(8, -10);
        ctx.lineTo(-8, -9);
        ctx.lineTo(-8, 9);
        ctx.lineTo(8, 10);
        ctx.closePath();
        ctx.fillStyle = "#26282D";
        ctx.fill();
        ctx.strokeStyle = "#DEDDD5";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Chelicerae / Pedipalps (Capit Depan yang Bergerak Aktif)
        const pincerTwitch = Math.sin(time * 0.009) * 0.18;
        ctx.save();
        ctx.translate(14, -3);
        ctx.rotate(0.3 + pincerTwitch);
        ctx.strokeStyle = "rgba(222, 221, 213, 0.82)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(8, -2);
        ctx.lineTo(12, 1);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(14, 3);
        ctx.rotate(-0.3 - pincerTwitch);
        ctx.strokeStyle = "rgba(222, 221, 213, 0.82)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(8, 2);
        ctx.lineTo(12, -1);
        ctx.stroke();
        ctx.restore();

        // Multi-Point Sensor Eyes Array
        ctx.fillStyle = "#E04D55";
        ctx.fillRect(8, -5, 2.5, 2.5);
        ctx.fillRect(8, 2.5, 2.5, 2.5);
        ctx.fillStyle = "#A6AFB9";
        ctx.fillRect(5, -7, 2, 2);
        ctx.fillRect(5, 5, 2, 2);

        ctx.restore();
      }
    };

    animFrame = requestAnimationFrame(renderLoop);

    // ====================================================
    // CLEANUP LIFECYCLE ON MODE CHANGE OR UNMOUNT
    // ====================================================
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40 select-none"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
