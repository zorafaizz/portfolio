"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { TechItem } from "@/lib/portfolio-data";
import { Cpu, CheckCircle2 } from "lucide-react";

interface Icon3DCardProps {
  item: TechItem;
  index: number;
}

export function Icon3DCard({ item, index }: Icon3DCardProps) {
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
    let meshGroup: THREE.Group | null = null;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 3.6;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(120, 120, false);

      meshGroup = new THREE.Group();
      scene.add(meshGroup);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
      dirLight.position.set(5, 5, 5);
      scene.add(dirLight);

      const pointLight = new THREE.PointLight(
        new THREE.Color(item.color || "#10b981"),
        3.0,
        10
      );
      pointLight.position.set(-2, -2, 2);
      scene.add(pointLight);

      // Procedural metallic geometry based on tech item
      let geom: THREE.BufferGeometry;
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.color || "#e4e4e7"),
        metalness: 0.85,
        roughness: 0.25,
        wireframe: false,
      });

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      });

      switch (item.id) {
        case "javascript":
          geom = new THREE.IcosahedronGeometry(1.05, 0);
          break;
        case "nodejs":
          geom = new THREE.CylinderGeometry(0.9, 0.9, 0.8, 6);
          break;
        case "rust":
          geom = new THREE.TorusKnotGeometry(0.7, 0.22, 64, 8, 2, 3);
          break;
        case "java":
          geom = new THREE.OctahedronGeometry(1.0, 0);
          break;
        case "python":
          geom = new THREE.TorusGeometry(0.8, 0.28, 16, 32);
          break;
        default:
          geom = new THREE.DodecahedronGeometry(1.0, 0);
          break;
      }

      const mainMesh = new THREE.Mesh(geom, mat);
      const wireMesh = new THREE.Mesh(geom, wireMat);
      meshGroup.add(mainMesh);
      meshGroup.add(wireMesh);

      let isVisible = true;
      const onVisibility = () => {
        isVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);

      const render = (time: number) => {
        animFrame = requestAnimationFrame(render);
        if (!isVisible || !meshGroup || !renderer || !scene || !camera) return;

        const t = time * 0.001;
        meshGroup.rotation.x = t * 0.6 + index * 0.3;
        meshGroup.rotation.y = t * 0.8 + index * 0.2;

        renderer.render(scene, camera);
      };

      animFrame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrame);
        document.removeEventListener("visibilitychange", onVisibility);
        if (geom) geom.dispose();
        if (mat) mat.dispose();
        if (wireMat) wireMat.dispose();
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
      className="relative group rounded-lg border border-white/[0.08] hover:border-white/[0.22] bg-[#111113] p-5 flex flex-col justify-between overflow-hidden shadow-sm transition-colors duration-200 select-none"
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
              <Cpu className="w-3 h-3 text-zinc-400" strokeWidth={1.5} />
              <span>{item.category}</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-100 mt-2">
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
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500/80 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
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
            <span className="text-zinc-500">INDEXED_PROFICIENCY</span>
            <span className="text-zinc-300 font-medium">{item.proficiency}%</span>
          </div>
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-zinc-300 transition-all duration-500 rounded-full"
              style={{ width: `${item.proficiency}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
