"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { TechItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { buildTechIconGroup } from "@/components/canvas/tech-3d-icons";
import { RuntimeDieIcon, VerifiedMarkIcon } from "@/components/icons/CustomIcons";

interface Icon3DCardProps {
  item: TechItem;
  index: number;
}

function hexToWashColor(hex: string): string {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, 0.16)`;
    }
  }
  return "rgba(56, 189, 248, 0.12)";
}

export function Icon3DCard({ item, index }: Icon3DCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstVelRef = useRef<number>(0);
  const burstTimerRef = useRef<number | null>(null);
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({});
  const [transformStyle, setTransformStyle] = useState<string>("none");
  const [isBursting, setIsBursting] = useState<boolean>(false);

  // Three.js Procedural 3D Mesh setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animFrame: number;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let builtIcon: ReturnType<typeof buildTechIconGroup> | null = null;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.z = 3.7;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(160, 160, false);

      // Studio 3-point lighting for crisp metallic/logo reflections
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
      dirLight.position.set(4, 5, 6);
      scene.add(dirLight);

      const rimLight = new THREE.DirectionalLight(0x94a3b8, 1.1);
      rimLight.position.set(-4, -3, -4);
      scene.add(rimLight);

      const pointLight = new THREE.PointLight(
        new THREE.Color(item.color || "#38bdf8"),
        2.0,
        10
      );
      pointLight.position.set(-2, -2, 3);
      scene.add(pointLight);

      builtIcon = buildTechIconGroup(item.id, item.name, item.color);
      scene.add(builtIcon.group);

      let isTabVisible = !document.hidden;
      let isInViewport = true;

      const onVisibility = () => {
        isTabVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);

      let observer: IntersectionObserver | null = null;
      if (cardRef.current && typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          (entries) => {
            isInViewport = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        observer.observe(cardRef.current);
      }

      let spinOffset = 0;
      let prevTime = performance.now();

      const render = (time: number) => {
        animFrame = requestAnimationFrame(render);
        const dt = Math.min(Math.max((time - prevTime) / 1000, 0.001), 0.05);
        prevTime = time;

        if (!isTabVisible || !isInViewport || !builtIcon || !renderer || !scene || !camera) return;

        if (burstVelRef.current > 0.01) {
          spinOffset += burstVelRef.current * dt;
          burstVelRef.current *= Math.pow(0.08, dt);
        } else {
          burstVelRef.current = 0;
        }

        const t = time * 0.001;
        // Upright showcase turntable spin + subtle breathing tilt so brand logos stay recognizable
        builtIcon.group.rotation.y = t * 0.85 + index * 0.45 + spinOffset;
        builtIcon.group.rotation.x = Math.sin(t * 1.1 + index) * 0.14;
        builtIcon.group.rotation.z =
          burstVelRef.current > 0.2 ? Math.sin(t * 9) * Math.min(0.18, burstVelRef.current * 0.025) : 0;

        renderer.render(scene, camera);
      };

      animFrame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrame);
        if (burstTimerRef.current !== null) window.clearTimeout(burstTimerRef.current);
        document.removeEventListener("visibilitychange", onVisibility);
        if (observer) observer.disconnect();
        if (builtIcon) builtIcon.dispose();
        if (renderer) renderer.dispose();
      };
    } catch {
      // Graceful fallback if WebGL context creation fails
    }
  }, [item, index]);

  // Interactive 3D Perspective Tilt & Specular Glare
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6.5;
    const rotateY = ((x - centerX) / centerX) * 6.5;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`
    );

    setGlareStyle({
      opacity: 1,
      background: `radial-gradient(360px circle at ${x}px ${y}px, ${hexToWashColor(item.color || "#38bdf8")}, rgba(203, 213, 225, 0.06) 48%, transparent 78%)`,
    });
  }, [item.color]);

  const handlePointerLeave = useCallback(() => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setGlareStyle({ opacity: 0 });
  }, []);

  const handleCardClick = useCallback(() => {
    burstVelRef.current = 14.5;
    setIsBursting(true);
    if (burstTimerRef.current !== null) {
      window.clearTimeout(burstTimerRef.current);
    }
    burstTimerRef.current = window.setTimeout(() => {
      setIsBursting(false);
    }, 450);
  }, []);

  return (
    <div
      ref={cardRef}
      data-testid={`icon-3d-card-${item.id}`}
      data-bursting={isBursting ? "true" : "false"}
      onClick={handleCardClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        transitionProperty: "transform, box-shadow",
        transitionDuration: "200ms",
        transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        ["--wash-color" as string]: hexToWashColor(item.color || "#38bdf8"),
      }}
      className={`relative group bg-[#07090d] ambient-wash p-7 sm:p-9 lg:p-10 flex flex-col justify-between overflow-hidden select-none cursor-pointer ${
        isBursting
          ? "ring-1 ring-inset ring-sky-400/60 border-sky-400/60 shadow-[inset_0_0_48px_rgba(56,189,248,0.18)]"
          : ""
      }`}
    >
      {/* Dynamic Specular Glare */}
      <div
        style={glareStyle}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-0"
      />

      {/* Card Header & Borderless Floating 3D Sculpture */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center space-x-2 font-mono text-[10px] uppercase tracking-wider text-slate-400 pb-1.5 border-b border-slate-200/[0.08]">
              <RuntimeDieIcon className="w-3 h-3 text-sky-400" strokeWidth={1.5} />
              <span>{item.category}</span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-100 mt-3">
              {item.name}
            </h3>
            <p className="font-mono text-xs text-slate-400 mt-1">{item.spec}</p>
          </div>

          {/* Borderless Floating Three.js 3D Sculpture Canvas */}
          <div className="w-[108px] h-[108px] sm:w-[116px] sm:h-[116px] flex items-center justify-center flex-shrink-0 -mt-2 -mr-2">
            <canvas ref={canvasRef} className="w-[108px] h-[108px] sm:w-[116px] sm:h-[116px]" />
          </div>
        </div>

        {/* Technical Details List */}
        <div className="mt-5 space-y-2.5">
          {item.details.map((detail, dIdx) => (
            <div key={dIdx} className="flex items-start space-x-2.5 text-xs sm:text-[13px] font-sans text-slate-400 leading-relaxed">
              <VerifiedMarkIcon className="w-3.5 h-3.5 text-sky-400/80 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hairline Footer Metrics & Shimmer Proficiency Bar */}
      <div className="relative z-10 mt-8 pt-5 border-t border-slate-200/[0.08]">
        <div className="grid grid-cols-3 gap-4 font-mono text-[10px] mb-4 divide-x divide-slate-200/[0.07]">
          {item.metrics.map((metric, mIdx) => (
            <div key={mIdx} className={mIdx > 0 ? "pl-3 min-w-0" : "min-w-0"}>
              <span className="text-slate-500 block truncate">{metric.label}</span>
              <span className="text-slate-200 font-medium block truncate mt-0.5">{metric.value}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center text-[11px] font-mono mb-1.5">
            <span className="text-slate-500">{t.arsenal.proficiencyLabel}</span>
            <span className="text-slate-200 font-semibold">{item.proficiency}%</span>
          </div>
          <div className="w-full h-1 bg-slate-900 overflow-hidden">
            <div
              className="h-full shimmer-bar transition-[width] duration-500"
              style={{ width: `${item.proficiency}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
