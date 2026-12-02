"use client";

import { useEffect, useRef } from "react";

export function ScrollProgressBeam() {
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const beam = beamRef.current;
    if (!beam) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      beam.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (prefersReduced) {
        updateProgress();
        return;
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-transparent no-print"
    >
      <div
        ref={beamRef}
        className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-300 to-violet-500 shadow-[0_0_12px_rgba(16,185,129,0.65)] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
