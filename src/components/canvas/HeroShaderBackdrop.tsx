"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uVelocity;

  varying vec2 vUv;

  // Compact 2D hash & value-noise FBM for liquid obsidian-emerald-violet caustics
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 uv = vUv * aspect;
    vec2 pointer = uPointer * aspect;

    // Interactive pointer gravity lens & ripple distortion
    float d = length(uv - pointer);
    float pull = exp(-d * 3.1) * (0.14 + uVelocity * 0.22);
    vec2 dir = normalize(uv - pointer + vec2(0.0001));
    vec2 warpedUv = uv - dir * pull;

    float t = uTime * 0.16;

    vec2 q = vec2(
      fbm(warpedUv * 1.4 + vec2(0.0, t)),
      fbm(warpedUv * 1.4 + vec2(5.2, -t * 0.8))
    );

    vec2 r = vec2(
      fbm(warpedUv * 1.7 + 2.4 * q + vec2(1.7, 9.2) + t * 0.45),
      fbm(warpedUv * 1.7 + 2.4 * q + vec2(8.3, 2.8) - t * 0.38)
    );

    float f = fbm(warpedUv * 1.35 + r * 1.45);
    float caustic = pow(clamp(f, 0.0, 1.0), 2.1);

    // Base palette strictly locked to #09090b + emerald #10b981 + deep violet #7c3aed
    vec3 baseCol = vec3(0.035, 0.035, 0.043);
    vec3 emeraldCol = vec3(0.063, 0.725, 0.506);
    vec3 violetCol = vec3(0.486, 0.227, 0.929);

    vec3 col = baseCol;
    col = mix(col, emeraldCol * 0.32, smoothstep(0.24, 0.88, caustic));
    col = mix(col, violetCol * 0.28, smoothstep(0.32, 0.92, dot(q, r) * 0.68));

    // Interactive focal glow near pointer
    col += emeraldCol * exp(-d * 4.2) * (0.09 + uVelocity * 0.14);

    // Subtle atmospheric vignette keeping text contrast crisp
    float edgeDist = length((vUv - 0.5) * vec2(1.15, 1.0));
    col *= smoothstep(1.05, 0.22, edgeDist);

    // Subtle film micro-grain
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.018;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 0.92);
  }
`;

export function HeroShaderBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animFrame = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;

    let inViewport = true;
    let contextLost = false;
    const pointerCurrent = new THREE.Vector2(0.55, 0.45);
    const pointerTarget = new THREE.Vector2(0.55, 0.45);
    let pointerVelocity = 0;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      geometry = new THREE.PlaneGeometry(2, 2);

      const uniforms = {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uPointer: { value: pointerCurrent },
        uVelocity: { value: 0 },
      };

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const updateSize = () => {
        if (!renderer || !canvas) return;
        const parent = canvas.parentElement;
        const w = parent ? parent.clientWidth : window.innerWidth;
        const h = parent ? parent.clientHeight : window.innerHeight;
        if (w <= 0 || h <= 0) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
        uniforms.uResolution.value.set(w, h);
      };

      updateSize();

      const ro = new ResizeObserver(updateSize);
      if (canvas.parentElement) ro.observe(canvas.parentElement);

      const io = new IntersectionObserver(
        (entries) => {
          inViewport = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);

      const onPointerMove = (e: PointerEvent) => {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        const nx = e.clientX / w;
        const ny = 1.0 - e.clientY / h;
        const delta = Math.hypot(nx - pointerTarget.x, ny - pointerTarget.y);
        pointerVelocity = Math.min(1.0, pointerVelocity + delta * 4.5);
        pointerTarget.set(nx, ny);
      };

      const onContextLost = (e: Event) => {
        e.preventDefault();
        contextLost = true;
      };
      const onContextRestored = () => {
        contextLost = false;
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onContextRestored);

      let prevTime = performance.now();
      const render = (now: number) => {
        animFrame = requestAnimationFrame(render);
        if (document.hidden || !inViewport || contextLost || !renderer || !scene || !camera) {
          prevTime = now;
          return;
        }
        const dt = Math.min(Math.max((now - prevTime) / 1000, 0.001), 0.05);
        prevTime = now;

        uniforms.uTime.value += dt;
        pointerCurrent.lerp(pointerTarget, Math.min(1, dt * 6));
        pointerVelocity *= Math.pow(0.06, dt);
        uniforms.uVelocity.value = pointerVelocity;

        renderer.render(scene, camera);
      };

      animFrame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrame);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("webglcontextlost", onContextLost);
        canvas.removeEventListener("webglcontextrestored", onContextRestored);
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
      };
    } catch {
      // Graceful fallback if WebGL is disabled
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-shader-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
