"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { TechItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { buildTechIconGroup } from "@/components/canvas/tech-3d-icons";

interface Icon3DCardProps {
  item: TechItem;
  index: number;
}

export function Icon3DCard({ item, index }: Icon3DCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({});
  const [transformStyle, setTransformStyle] = useState<string>("none");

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

      const render = (time: number) => {
        animFrame = requestAnimationFrame(render);
        if (!isTabVisible || !isInViewport || !builtIcon || !renderer || !scene || !camera) return;

        const t = time * 0.001;
        // Upright showcase turntable spin + subtle breathing tilt so brand logos stay recognizable
        builtIcon.group.rotation.y = t * 0.85 + index * 0.45;
        builtIcon.group.rotation.x = Math.sin(t * 1.1 + index) * 0.14;

        renderer.render(scene, camera);
      };

      animFrame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrame);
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
      opacity: 0.15,
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.8), transparent 70%)`,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setGlareStyle({ opacity: 0 });
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        transition: "transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      className="relative group border-b md:border-r border-white/[0.09] hover:bg-white/[0.025] p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-colors duration-200 select-none"
    >
      {/* Dynamic Specular Glare */}
      <div
        style={glareStyle}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-20"
      />

      {/* Card Header & Floating 3D WebGL Geometry */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 block">
              0{index + 1} / {item.category}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f3f2ee]">
              {item.name}
            </h3>
            <p className="font-mono text-[11px] text-zinc-400">{item.spec}</p>
          </div>

          <div className="w-[104px] h-[104px] flex items-center justify-center overflow-hidden flex-shrink-0">
            <canvas ref={canvasRef} className="w-[96px] h-[96px]" />
          </div>
        </div>

        {/* Scannable Technical Lines */}
        <div className="mt-5 space-y-2">
          {item.details.slice(0, 2).map((detail, dIdx) => (
            <p key={dIdx} className="text-xs text-zinc-400 leading-relaxed flex items-start gap-2">
              <span className="text-zinc-600 select-none">—</span>
              <span>{detail}</span>
            </p>
          ))}
        </div>
      </div>

      {/* Inline Mono Metrics & Hairline Proficiency */}
      <div className="mt-8 pt-4 border-t border-white/[0.07] space-y-4">
        <div className="grid grid-cols-3 gap-3 font-mono text-[10px]">
          {item.metrics.map((metric, mIdx) => (
            <div key={mIdx}>
              <span className="text-zinc-500 block truncate uppercase">{metric.label}</span>
              <span className="text-[#f3f2ee] font-medium block truncate mt-0.5">{metric.value}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider mb-1.5">
            <span className="text-zinc-500">{t.arsenal.proficiencyLabel}</span>
            <span className="text-[#f3f2ee] font-medium">{item.proficiency}%</span>
          </div>
          <div className="w-full h-px bg-white/[0.1] overflow-hidden">
            <div
              className="h-full bg-[#f3f2ee] transition-all duration-500"
              style={{ width: `${item.proficiency}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
