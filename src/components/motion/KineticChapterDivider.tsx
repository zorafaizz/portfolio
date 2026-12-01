"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, ChapterDividerData } from "@/lib/portfolio-data";
import { Zap, Layers, GitCommit, FileText, Activity, ArrowRight } from "lucide-react";

interface KineticChapterDividerProps {
  chapterKey: keyof typeof PORTFOLIO_DATA.chapters;
  chapters?: Record<string, ChapterDividerData>;
}

export function KineticChapterDivider({ chapterKey, chapters }: KineticChapterDividerProps) {
  const chapter: ChapterDividerData =
    (chapters && chapters[chapterKey]) || PORTFOLIO_DATA.chapters[chapterKey];
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const element1Ref = useRef<HTMLDivElement | null>(null);
  const element2Ref = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLDivElement | null>(null);
  const laserRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const el1 = element1Ref.current;
    const el2 = element2Ref.current;
    const num = numberRef.current;
    const laser = laserRef.current;

    if (!section || !el1 || !el2 || !num) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // STYLE 1: ARSENAL // CYBERNETIC MAGNETIC GLITCH SLICE
      if (chapterKey === "arsenal") {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          el1,
          { xPercent: 35, skewX: -12, opacity: 0.3 },
          { xPercent: -18, skewX: 0, opacity: 1, ease: "power2.out" },
          0
        )
          .fromTo(
            el2,
            { xPercent: -35, skewX: 12, opacity: 0.3 },
            { xPercent: 18, skewX: 0, opacity: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            num,
            { scale: 0.7, opacity: 0.15, filter: "blur(8px)" },
            { scale: 1.2, opacity: 0.9, filter: "blur(0px)", ease: "none" },
            0
          )
          .fromTo(
            laser,
            { left: "0%", opacity: 0 },
            { left: "100%", opacity: 1, ease: "power1.inOut" },
            0
          );
      }

      // STYLE 2: DOMAINS // 3D ISOMETRIC DEPTH TUNNEL
      else if (chapterKey === "domains") {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=115%",
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          num,
          { scale: 3.0, z: 350, opacity: 0.1 },
          { scale: 0.95, z: 0, opacity: 0.85, ease: "power3.out" },
          0
        )
          .fromTo(
            el1,
            { scale: 0.45, yPercent: 55, opacity: 0 },
            { scale: 1.04, yPercent: -12, opacity: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            el2,
            { scale: 0.55, yPercent: -55, opacity: 0 },
            { scale: 1.0, yPercent: 12, opacity: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            laser,
            { scaleX: 0, transformOrigin: "center" },
            { scaleX: 1, ease: "expo.out" },
            0.2
          );
      }

      // STYLE 3: TIMELINE // MECHANICAL DROP & SCANNING
      else if (chapterKey === "timeline") {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          el1,
          { yPercent: -90, opacity: 0 },
          { yPercent: 0, opacity: 1, ease: "bounce.out" },
          0
        )
          .fromTo(
            el2,
            { yPercent: 90, opacity: 0 },
            { yPercent: 0, opacity: 1, ease: "power3.out" },
            0.1
          )
          .fromTo(
            num,
            { rotateY: 90, opacity: 0 },
            { rotateY: 0, opacity: 0.8, ease: "power2.out" },
            0
          )
          .fromTo(
            laser,
            { top: "0%", opacity: 0 },
            { top: "100%", opacity: 0.9, ease: "none" },
            0
          );
      }

      // STYLE 4: CV // ARCHITECTURAL BLUEPRINT CURTAIN & DIAGONAL SHEAR
      else if (chapterKey === "cv") {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          el1,
          { skewY: -8, xPercent: -18, opacity: 0.4 },
          { skewY: 0, xPercent: 8, opacity: 1, ease: "power2.out" },
          0
        )
          .fromTo(
            el2,
            { skewY: 8, xPercent: 18, opacity: 0.4 },
            { skewY: 0, xPercent: -8, opacity: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            num,
            { scaleX: 0.5, letterSpacing: "0.35em" },
            { scaleX: 1.1, letterSpacing: "-0.05em", opacity: 0.85, ease: "power2.out" },
            0
          )
          .fromTo(
            laser,
            { width: "0%" },
            { width: "100%", ease: "power2.inOut" },
            0
          );
      }

      // STYLE 5: SPECS // MATRIX CASCADE & VARIABLE EXPANSION
      else {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=100%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          el1,
          { letterSpacing: "0.25em", filter: "blur(10px)", opacity: 0 },
          { letterSpacing: "-0.03em", filter: "blur(0px)", opacity: 1, ease: "power2.out" },
          0
        )
          .fromTo(
            el2,
            { letterSpacing: "0.18em", filter: "blur(8px)", opacity: 0 },
            { letterSpacing: "0.02em", filter: "blur(0px)", opacity: 1, ease: "power2.out" },
            0.15
          )
          .fromTo(
            num,
            { scale: 0.8, opacity: 0.2 },
            { scale: 1.15, opacity: 0.9, ease: "none" },
            0
          );
      }
    }, section);

    return () => ctx.revert();
  }, [chapterKey]);

  if (!chapter) return null;

  const getChapterIcon = () => {
    switch (chapterKey) {
      case "arsenal":
        return <Zap className="w-4 h-4 text-amber-400" strokeWidth={1.5} />;
      case "domains":
        return <Layers className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />;
      case "timeline":
        return <GitCommit className="w-4 h-4 text-zinc-300" strokeWidth={1.5} />;
      case "cv":
        return <FileText className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />;
      default:
        return <Activity className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />;
    }
  };

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-[80vh] flex flex-col justify-between overflow-hidden bg-[#09090b] border-y border-white/[0.08] select-none"
    >
      {/* Dynamic Laser Beam / Scanline */}
      <div
        ref={laserRef}
        className="absolute w-[2px] h-full top-0 bg-gradient-to-b from-transparent via-emerald-400 to-transparent pointer-events-none shadow-[0_0_16px_rgba(16,185,129,0.8)] z-10"
      />

      {/* Top Header */}
      <div className="relative z-20 w-full px-8 pt-8 max-w-7xl mx-auto flex items-center justify-between font-mono text-xs text-zinc-500">
        <div className="flex items-center space-x-2.5">
          {getChapterIcon()}
          <span className="text-zinc-200 font-semibold tracking-wider">CHAPTER {chapter.number}</span>
        </div>
      </div>

      {/* Center Kinetic Giant Typography */}
      <div
        className="relative z-20 w-full my-auto flex flex-col items-center justify-center overflow-hidden py-6"
        style={{ perspective: "1000px" }}
      >
        <div
          ref={numberRef}
          className="absolute font-mono text-[25vw] font-black text-zinc-900/90 tracking-tighter select-none pointer-events-none will-change-transform"
        >
          {chapter.number}
        </div>

        <div ref={element1Ref} className="w-full text-center whitespace-nowrap will-change-transform z-10">
          <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-zinc-100">
            {chapter.titleLeft}
          </span>
        </div>

        <div ref={element2Ref} className="w-full text-center whitespace-nowrap will-change-transform z-10 mt-1">
          <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tighter text-zinc-400">
            {chapter.titleRight}
          </span>
        </div>
      </div>

      {/* Bottom Subtitle */}
      <div className="relative z-20 w-full px-8 pb-8 max-w-7xl mx-auto flex items-center justify-between font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-2 text-zinc-300">
          <ArrowRight className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span>{chapter.subtitle}</span>
        </div>
      </div>
    </div>
  );
}
