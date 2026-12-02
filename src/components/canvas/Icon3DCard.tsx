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
      renderer.setSize(120, 120, false);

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
        new THREE.Color(item.color || "#10b981"),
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

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
    );

    setGlareStyle({
      opacity: 1,
      background: `radial-gradient(320px circle at ${x}px ${y}px, rgba(16, 185, 129, 0.22), rgba(139, 92, 246, 0.12) 45%, transparent 78%)`,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setGlareStyle({ opacity: 0 });
  }, []);

  const handleCardClick = useCallback(() => {
    burstVelRef.current = 13.5;
    setIsBursting(true);
    if (burstTimerRef.current !== null) {
      window.clearTimeout(burstTimerRef.current);
    }
    burstTimerRef.current = window.setTimeout(() => {
      setIsBursting(false);
    }, 420);
  }, []);

  return (
    <div
      ref={cardRef}
      data-testid={`icon-3d-card-${item.id}`}
      onClick={handleCardClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        transitionProperty: "transform, border-color, box-shadow",
        transitionDuration: "180ms",
        transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      className={`relative group rounded-lg border bg-[#111113] p-5 flex flex-col justify-between overflow-hidden shadow-sm select-none cursor-pointer ${
        isBursting
          ? "border-emerald-400/60 shadow-[0_0_24px_rgba(16,185,129,0.28)]"
          : "border-white/[0.08] hover:border-emerald-500/35"
      }`}
    >
      {/* Dynamic Specular Glare */}
      <div
        style={glareStyle}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-20 rounded-lg"
      />

      {/* Card Header & 3D WebGL Icon */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] uppercase text-zinc-500 border border-white/[0.06] px-2 py-0.5 rounded bg-zinc-900/80">
              <RuntimeDieIcon className="w-3 h-3 text-zinc-400" strokeWidth={1.5} />
              <span>{item.category}</span>
            </div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-100 mt-2">
              {item.name}
            </h3>
            <p className="font-mono text-xs text-zinc-400 mt-0.5">{item.spec}</p>
          </div>

          {/* Three.js Interactive 3D Geometry Canvas */}
          <div className="w-[84px] h-[84px] rounded border border-white/[0.06] bg-zinc-950/60 flex items-center justify-center overflow-hidden flex-shrink-0">
            <canvas ref={canvasRef} className="w-[80px] h-[80px]" />
          </div>
        </div>

        {/* Technical Details List */}
        <div className="mt-4 space-y-2">
          {item.details.map((detail, dIdx) => (
            <div key={dIdx} className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed">
              <VerifiedMarkIcon className="w-3.5 h-3.5 text-emerald-500/80 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Metrics & Proficiency Bar */}
      <div className="mt-6 pt-4 border-t border-white/[0.06]">
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px] mb-3">
          {item.metrics.map((metric, mIdx) => (
            <div key={mIdx} className="bg-zinc-900/50 p-1.5 rounded border border-white/[0.04]">
              <span className="text-zinc-500 block truncate">{metric.label}</span>
              <span className="text-zinc-200 font-medium block truncate">{metric.value}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center text-[11px] font-mono mb-1">
            <span className="text-zinc-500">{t.arsenal.proficiencyLabel}</span>
            <span className="text-zinc-300 font-medium">{item.proficiency}%</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800/90 rounded-full overflow-hidden">
            <div
              className="h-full shimmer-bar rounded-full transition-[width] duration-500"
              style={{ width: `${item.proficiency}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
