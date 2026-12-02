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
  const haloRef = useRef<HTMLDivElement | null>(null);
  const scanRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const el1 = element1Ref.current;
    const el2 = element2Ref.current;
    const num = numberRef.current;
    const hairline = hairlineRef.current;
    const progress = progressRef.current;
    const halo = haloRef.current;
    const scan = scanRef.current;

    if (!section || !el1 || !el2 || !num) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      if (progress) gsap.set(progress, { scaleX: 1 });
      if (hairline) gsap.set(hairline, { scaleX: 1, opacity: 1 });
      if (halo) gsap.set(halo, { scale: 1, opacity: 0.55 });
      if (percentRef.current) percentRef.current.textContent = "100%";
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
          onUpdate: (self) => {
            if (percentRef.current) {
              percentRef.current.textContent = `${Math.round(self.progress * 100)
                .toString()
                .padStart(2, "0")}%`;
            }
          },
        },
      });

      if (halo) {
        tl.fromTo(
          halo,
          { scale: 0.65, opacity: 0.2 },
          { scale: 1.15, opacity: 0.85, duration: 1, ease: "none" },
          0
        );
      }

      if (scan) {
        tl.fromTo(
          scan,
          { y: 0, opacity: 0 },
          {
            y: () => section.offsetHeight || window.innerHeight,
            opacity: 0.75,
            duration: 1,
            ease: "none",
          },
          0
        );
      }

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
      className="relative w-full h-[100dvh] min-h-[100svh] flex flex-col justify-between overflow-x-clip bg-[#09090b] select-none"
    >
      {/* Seamless Edge-to-Edge Atmospheric Spotlight & Blooming Core Halo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.06)_0%,rgba(9,9,11,0)_65%)]" />
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(78vw,640px)] h-[min(78vw,640px)] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.16)_0%,rgba(139,92,246,0.11)_38%,transparent_72%)] blur-2xl will-change-transform"
      />
      <div
        ref={scanRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] z-10 bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent shadow-[0_0_16px_rgba(16,185,129,0.65)] will-change-transform"
        style={{ opacity: 0 }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#09090b] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090b] to-transparent" />

      {/* Whisper-Quiet Top Edge Markers */}
      <div className="relative z-20 w-full px-5 sm:px-10 pt-20 sm:pt-24 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em]">
        <span className="text-zinc-500">{chapter.number} / 05</span>
        <span className="text-zinc-400/80">{chapter.tag.replace(/_/g, " ")}</span>
      </div>

      {/* Center Monumental Full-Bleed Display Lockup */}
      <div
        className="relative z-20 my-auto w-full px-3 sm:px-8 flex flex-col items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        <div
          ref={numberRef}
          className="absolute text-[56vw] sm:text-[42vw] md:text-[32vw] leading-none font-mono font-bold text-white/[0.025] tracking-tighter select-none pointer-events-none will-change-transform"
        >
          {chapter.number}
        </div>

        <div
          ref={hairlineRef}
          className="w-16 sm:w-28 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent mb-5 sm:mb-7 will-change-transform"
        />

        <div ref={element1Ref} className="w-full text-center will-change-transform z-10">
          <span
            style={{
              textShadow: "2px 0 22px rgba(16,185,129,0.22), -2px 0 22px rgba(139,92,246,0.2)",
            }}
            className="block font-display text-[clamp(2.85rem,13vw,12.5rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-zinc-100 uppercase"
          >
            {chapter.titleLeft}
          </span>
        </div>

        <div ref={element2Ref} className="w-full text-center will-change-transform z-10 mt-1 sm:mt-2">
          <span className="block font-display text-[clamp(2.85rem,13vw,12.5rem)] leading-[0.9] font-extrabold tracking-[-0.035em] text-stroke-kinetic uppercase">
            {chapter.titleRight}
          </span>
        </div>
      </div>

      {/* Whisper-Quiet Bottom Edge Markers + Scrubbed Progress Hairline */}
      <div className="relative z-20 w-full px-5 sm:px-10 pb-7 sm:pb-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.24em] text-zinc-600">
        <span className="text-zinc-500/70">{chapter.kanji}</span>
        <div className="flex items-center gap-3">
          <span ref={percentRef} className="text-emerald-400/80 tabular-nums">
            00%
          </span>
          <div className="w-20 sm:w-28 h-px bg-white/[0.08] overflow-hidden relative">
            <div
              ref={progressRef}
              className="h-full w-full bg-gradient-to-r from-emerald-400 to-violet-400 origin-left scale-x-0 will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
