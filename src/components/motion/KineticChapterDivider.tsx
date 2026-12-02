"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, ChapterDividerData } from "@/lib/portfolio-data";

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
  const hairlineRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const el1 = element1Ref.current;
    const el2 = element2Ref.current;
    const num = numberRef.current;
    const hairline = hairlineRef.current;
    const progress = progressRef.current;

    if (!section || !el1 || !el2 || !num) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      if (progress) gsap.set(progress, { scaleX: 1 });
      if (hairline) gsap.set(hairline, { scaleX: 1, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      if (progress) {
        tl.fromTo(
          progress,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: "none" },
          0
        );
      }

      if (hairline) {
        tl.fromTo(
          hairline,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.7, ease: "power2.out" },
          0
        );
      }

      // STYLE 1: ARSENAL // HORIZONTAL EDITORIAL GLIDE
      if (chapterKey === "arsenal") {
        tl.fromTo(
          el1,
          { xPercent: 12, opacity: 0.2 },
          { xPercent: -4, opacity: 1, duration: 1, ease: "power2.out" },
          0
        )
          .fromTo(
            el2,
            { xPercent: -12, opacity: 0.2 },
            { xPercent: 4, opacity: 1, duration: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            num,
            { scale: 0.88, opacity: 0.25 },
            { scale: 1.08, opacity: 1, duration: 1, ease: "none" },
            0
          );
      }
      // STYLE 2: DOMAINS // DEPTH ZOOM REVEAL
      else if (chapterKey === "domains") {
        tl.fromTo(
          num,
          { scale: 1.4, opacity: 0.2 },
          { scale: 1.0, opacity: 1, duration: 1, ease: "power3.out" },
          0
        )
          .fromTo(
            el1,
            { scale: 0.86, yPercent: 24, opacity: 0 },
            { scale: 1, yPercent: 0, opacity: 1, duration: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            el2,
            { scale: 0.86, yPercent: -24, opacity: 0 },
            { scale: 1, yPercent: 0, opacity: 1, duration: 1, ease: "power2.out" },
            0
          );
      }
      // STYLE 3: TIMELINE // ARCHITECTURAL CURTAIN UNMASK
      else if (chapterKey === "timeline") {
        tl.fromTo(
          el1,
          { yPercent: 32, clipPath: "inset(0 0 100% 0)" },
          { yPercent: 0, clipPath: "inset(0 0 0% 0)", duration: 0.85, ease: "power3.out" },
          0
        )
          .fromTo(
            el2,
            { yPercent: -24, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
            0.12
          )
          .fromTo(
            num,
            { yPercent: 12, opacity: 0.25 },
            { yPercent: -8, opacity: 1, duration: 1, ease: "none" },
            0
          );
      }
      // STYLE 4: CV // DIAGONAL EDITORIAL COUNTER-SLIDE
      else if (chapterKey === "cv") {
        tl.fromTo(
          el1,
          { xPercent: -10, yPercent: 10, opacity: 0.2 },
          { xPercent: 3, yPercent: 0, opacity: 1, duration: 1, ease: "power2.out" },
          0
        )
          .fromTo(
            el2,
            { xPercent: 10, yPercent: -10, opacity: 0.2 },
            { xPercent: -3, yPercent: 0, opacity: 1, duration: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            num,
            { scale: 0.9, opacity: 0.25 },
            { scale: 1.06, opacity: 1, duration: 1, ease: "power2.out" },
            0
          );
      }
      // STYLE 5: SPECS // MINIMAL CALM EXPANSION
      else {
        tl.fromTo(
          el1,
          { scale: 0.92, yPercent: 18, opacity: 0 },
          { scale: 1, yPercent: 0, opacity: 1, duration: 0.9, ease: "power2.out" },
          0
        )
          .fromTo(
            el2,
            { scale: 0.94, yPercent: 24, opacity: 0 },
            { scale: 1, yPercent: 0, opacity: 1, duration: 0.9, ease: "power2.out" },
            0.1
          )
          .fromTo(
            num,
            { scale: 0.9, opacity: 0.25 },
            { scale: 1.1, opacity: 1, duration: 1, ease: "none" },
            0
          );
      }
    }, section);

    return () => ctx.revert();
  }, [chapterKey]);

  if (!chapter) return null;

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-[100dvh] min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#070709] border-y border-white/[0.06] select-none"
    >
      {/* Subtle Obsidian Radial Atmospheric Depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.035)_0%,rgba(9,9,11,0)_68%)]" />

      {/* Architectural Side Framing Hairlines */}
      <div className="pointer-events-none absolute inset-y-0 left-4 sm:left-8 lg:left-12 w-px bg-white/[0.04]" />
      <div className="pointer-events-none absolute inset-y-0 right-4 sm:right-8 lg:right-12 w-px bg-white/[0.04]" />

      {/* Top Minimal Chrome */}
      <div className="relative z-20 w-full px-6 sm:px-10 lg:px-14 pt-20 sm:pt-24 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em]">
        <span className="text-zinc-500">{chapter.number} / 05</span>
        <span className="text-zinc-400/80">{chapter.tag.replace(/_/g, " ")}</span>
      </div>

      {/* Center Monumental Display Lockup */}
      <div
        className="relative z-20 my-auto w-full px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-center overflow-hidden"
        style={{ perspective: "1000px" }}
      >
        <div
          ref={numberRef}
          className="absolute text-[44vw] sm:text-[34vw] md:text-[26vw] leading-none font-mono font-bold text-white/[0.03] tracking-tighter select-none pointer-events-none will-change-transform"
        >
          {chapter.number}
        </div>

        <div
          ref={hairlineRef}
          className="w-16 sm:w-28 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent mb-5 sm:mb-7 will-change-transform"
        />

        <div ref={element1Ref} className="w-full text-center will-change-transform z-10">
          <span className="block text-[clamp(2.5rem,11vw,9.75rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-zinc-100 uppercase">
            {chapter.titleLeft}
          </span>
        </div>

        <div ref={element2Ref} className="w-full text-center will-change-transform z-10 mt-1 sm:mt-2">
          <span className="block text-[clamp(2.5rem,11vw,9.75rem)] leading-[0.92] font-extralight tracking-[-0.04em] text-zinc-400/90 uppercase">
            {chapter.titleRight}
          </span>
        </div>
      </div>

      {/* Bottom Quiet Framing + Scrubbed Progress Hairline */}
      <div className="relative z-20 w-full px-6 sm:px-10 lg:px-14 pb-8 sm:pb-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.24em] text-zinc-600">
        <span className="text-zinc-500/70">{chapter.kanji}</span>
        <div className="w-20 sm:w-32 h-px bg-white/[0.1] overflow-hidden relative">
          <div
            ref={progressRef}
            className="h-full w-full bg-zinc-200/80 origin-left scale-x-0 will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
