"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { TechItem } from "@/lib/portfolio-data";
import { buildTechIconGroup, Built3DIcon } from "@/components/canvas/tech-3d-icons";

interface TechStage3DProps {
  item: TechItem;
}

export function TechStage3D({ item }: TechStage3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const builtRef = useRef<Built3DIcon | null>(null);
  const rootGroupRef = useRef<THREE.Group | null>(null);

  const [contextLost, setContextLost] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotY: -0.35,
    rotX: 0.22,
    velY: 0,
    velX: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Initialize single shared WebGL context for the entire Tech Arsenal section
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let animId = 0;
    let inView = true;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0.25, 4.6);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      const ambient = new THREE.AmbientLight("#DEDDD5", 0.9);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight("#DEDDD5", 1.7);
      keyLight.position.set(3, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight("#C72E36", 1.35);
      rimLight.position.set(-4, -2, -3);
      scene.add(rimLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);
      rootGroupRef.current = rootGroup;

      const updateSize = () => {
        if (!container || !renderer || !camera) return;
        const rect = container.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      updateSize();

      const ro = new ResizeObserver(updateSize);
      ro.observe(container);

      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const onContextRestored = () => {
        setContextLost(false);
      };
      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onContextRestored);

      let prevTime = performance.now();

      const tick = (now: number) => {
        animId = requestAnimationFrame(tick);
        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;

        if (!inView || document.hidden || !renderer || !scene || !camera) return;

        const d = dragRef.current;
        if (!d.dragging) {
          d.rotY += (prefersReducedMotion ? 0 : 0.42 * dt) + d.velY;
          d.rotX += d.velX;
          d.velY *= 0.92;
          d.velX *= 0.92;
          d.rotX = Math.max(-0.65, Math.min(0.65, d.rotX));
        }

        if (rootGroupRef.current) {
          rootGroupRef.current.rotation.y = d.rotY;
          rootGroupRef.current.rotation.x = d.rotX;
          if (!prefersReducedMotion) {
            rootGroupRef.current.position.y = Math.sin(now * 0.0018) * 0.06;
          }
        }

        renderer.render(scene, camera);
      };

      animId = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(animId);
        ro.disconnect();
        io.disconnect();
        canvas.removeEventListener("webglcontextlost", onContextLost);
        canvas.removeEventListener("webglcontextrestored", onContextRestored);
        if (builtRef.current) {
          builtRef.current.dispose();
          builtRef.current = null;
        }
        renderer?.dispose();
        rootGroupRef.current = null;
      };
    } catch {
      setContextLost(true);
    }
  }, [prefersReducedMotion]);

  // Swap 3D sculpture inside the single shared WebGL scene when selected item changes
  useEffect(() => {
    const rootGroup = rootGroupRef.current;
    if (!rootGroup) return;

    if (builtRef.current) {
      rootGroup.remove(builtRef.current.group);
      builtRef.current.dispose();
      builtRef.current = null;
    }

    const built = buildTechIconGroup(item.id, item.name, "#C72E36");
    built.group.scale.setScalar(1.08);
    rootGroup.add(built.group);
    builtRef.current = built;

    // Gentle celebratory spin impulse on selection switch
    dragRef.current.velY = 0.08;
  }, [item.id, item.name]);

  return (
    <div
      ref={containerRef}
      data-testid="arsenal-3d-stage"
      onPointerDown={(e) => {
        dragRef.current.dragging = true;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        try {
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        } catch {}
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.dragging) return;
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.rotY += dx * 0.012;
        dragRef.current.rotX = Math.max(-0.65, Math.min(0.65, dragRef.current.rotX + dy * 0.01));
        dragRef.current.velY = dx * 0.002;
        dragRef.current.velX = dy * 0.0015;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }}
      onPointerUp={(e) => {
        dragRef.current.dragging = false;
        try {
          (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
        } catch {}
      }}
      onPointerCancel={() => {
        dragRef.current.dragging = false;
      }}
      className="relative w-full h-[290px] sm:h-[340px] lg:h-[380px] bg-[#16181D] border border-[rgba(166,175,185,0.18)] overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y select-none"
    >
      {/* Subtle chiaroscuro studio pedestal backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(38,40,45,0.85) 0%, rgba(16,17,20,0.95) 75%)",
        }}
      />

      {/* Precision crosshair ticks */}
      <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-[#C72E36]" />
      <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[rgba(166,175,185,0.35)]" />

      <canvas
        ref={canvasRef}
        data-testid="arsenal-webgl-canvas"
        className="relative z-10 w-full h-full block"
      />

      {contextLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#16181D] p-6 text-center">
          <span className="font-mono text-xs text-[#E04D55] uppercase tracking-widest">
            WEBGL_FALLBACK // {item.name}
          </span>
          <span className="text-sm text-[#A6AFB9] mt-2">{item.category}</span>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3 left-4 z-20 font-mono text-[10px] tracking-[0.16em] text-[#A6AFB9] uppercase">
        DRAG TO INSPECT // {item.name}
      </div>
    </div>
  );
}
