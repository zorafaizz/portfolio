"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, ChapterDividerData } from "@/lib/portfolio-data";
import { Compass, ArrowRight } from "lucide-react";

interface KineticChapterDividerProps {
  chapterKey: keyof typeof PORTFOLIO_DATA.chapters;
}

export function KineticChapterDivider({ chapterKey }: KineticChapterDividerProps) {
  const chapter: ChapterDividerData = PORTFOLIO_DATA.chapters[chapterKey];
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const leftTextRef = useRef<HTMLDivElement | null>(null);
  const rightTextRef = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const leftText = leftTextRef.current;
    const rightText = rightTextRef.current;
    const numberEl = numberRef.current;
    const line = lineRef.current;

    if (!section || !leftText || !rightText || !numberEl || !line) return;

    const ctx = gsap.context(() => {
      // Split horizontal movement timeline with pinned scrub
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        leftText,
        { xPercent: 30, opacity: 0.4 },
        { xPercent: -35, opacity: 1, ease: "none" },
        0
      )
        .fromTo(
          rightText,
          { xPercent: -30, opacity: 0.4 },
          { xPercent: 35, opacity: 1, ease: "none" },
          0
        )
        .fromTo(
          numberEl,
          { scale: 0.75, opacity: 0.2 },
          { scale: 1.25, opacity: 0.9, ease: "none" },
          0
        )
        .fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, ease: "power2.out" },
          0
        );
    }, section);

    return () => ctx.revert();
  }, []);

  if (!chapter) return null;

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-[80vh] flex flex-col justify-between overflow-hidden bg-[#09090b] border-y border-white/[0.08] select-none"
    >
      {/* Background Graphic Kanji & Grid */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-[0.04]">
        <span className="font-mono text-[22vw] font-bold text-white tracking-widest select-none">
          {chapter.kanji.split("//")[0].trim()}
        </span>
      </div>

      {/* Top Telemetry Header Bar */}
      <div className="relative z-10 w-full px-8 pt-8 max-w-7xl mx-auto flex items-center justify-between font-mono text-xs text-zinc-500">
        <div className="flex items-center space-x-3">
          <span className="text-zinc-200 font-semibold">CHAPTER {chapter.number}</span>
          <span className="text-zinc-600">//</span>
          <span className="text-emerald-400">{chapter.tag}</span>
        </div>
        <div className="flex items-center space-x-2 text-[11px] text-zinc-400">
          <Compass className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
          <span>{chapter.kanji}</span>
        </div>
      </div>

      {/* Center Kinetic Giant Typography Band */}
      <div className="relative z-10 w-full my-auto flex flex-col items-center justify-center overflow-hidden py-4">
        {/* Giant Number Backdrop */}
        <div
          ref={numberRef}
          className="absolute font-mono text-[24vw] font-black text-zinc-900/80 tracking-tighter select-none pointer-events-none"
        >
          {chapter.number}
        </div>

        {/* Upper Left Heading Line */}
        <div
          ref={leftTextRef}
          className="w-full text-center whitespace-nowrap will-change-transform"
        >
          <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-zinc-100">
            {chapter.titleLeft}
          </span>
        </div>

        {/* Central Dividing Hairline */}
        <div
          ref={lineRef}
          className="w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent my-3 will-change-transform"
        />

        {/* Lower Right Heading Line */}
        <div
          ref={rightTextRef}
          className="w-full text-center whitespace-nowrap will-change-transform"
        >
          <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tighter text-zinc-400">
            {chapter.titleRight}
          </span>
        </div>
      </div>

      {/* Bottom Subtitle Bar */}
      <div className="relative z-10 w-full px-8 pb-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-2 text-zinc-300">
          <ArrowRight className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span>{chapter.subtitle}</span>
        </div>
        <div className="text-[11px] text-zinc-600">
          SCROLL_TO_EXPAND // SECTION_{chapter.number}
        </div>
      </div>
    </div>
  );
}
