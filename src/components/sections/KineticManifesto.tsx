"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { ConsolePromptIcon } from "@/components/icons/CustomIcons";

interface KineticManifestoProps {
  paragraphs?: string[];
  highlightKeywords?: string[];
}

export function KineticManifesto({
  paragraphs: customParagraphs,
  highlightKeywords,
}: KineticManifestoProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const paragraphs =
    customParagraphs && customParagraphs.length > 0
      ? customParagraphs
      : PORTFOLIO_DATA.manifestoParagraphs;
  const paragraphsKey = paragraphs.join("|");

  const isKeyword = (word: string) => {
    const clean = word.replace(/[,/#!$%^&*;:{}=\-_`~()]/g, "").trim().toLowerCase();
    const cleanNoDots = clean.replace(/\./g, "");
    const cmsKeywords = (highlightKeywords || PORTFOLIO_DATA.highlightKeywords || []).map((k) =>
      k.toLowerCase()
    );
    const defaultKeywords = [
      "tkj",
      "wireguard",
      "dns",
      "resolver",
      "linux",
      "javascript",
      "nodejs",
      "node.js",
      "rust",
      "java",
      "python",
      "minecraft",
      "20.0",
      "200",
      "tps",
      "aikar",
      "flags",
      "math",
      "production",
      "latensi",
    ];
    return (
      defaultKeywords.includes(clean) ||
      defaultKeywords.includes(cleanNoDots) ||
      cmsKeywords.some((k) => k === clean || k === cleanNoDots)
    );
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const container = containerRef.current;
    const validWords = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!section || !container || validWords.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(validWords, {
        opacity: 1,
        yPercent: 0,
        rotateX: 0,
        filter: "blur(0px)",
        color: (_i: number, target: HTMLSpanElement) => {
          if (target.getAttribute("data-keyword") !== "true") return "#f4f4f5";
          return target.getAttribute("data-accent") === "violet" ? "#a78bfa" : "#10b981";
        },
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Reveal cleanly as Manifesto enters viewport so landing on #manifesto is immediately legible
      gsap.set(validWords, {
        color: "#71717a",
        opacity: 0.42,
        yPercent: 22,
        rotateX: -28,
        transformOrigin: "50% 100%",
        transformPerspective: 1000,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          end: "top 8%",
          scrub: 0.45,
        },
      });

      tl.to(validWords, {
        opacity: 1,
        rotateX: 0,
        yPercent: 0,
        color: (_index: number, target: HTMLSpanElement) => {
          if (target.getAttribute("data-keyword") !== "true") return "#f4f4f5";
          return target.getAttribute("data-accent") === "violet" ? "#a78bfa" : "#10b981";
        },
        stagger: 0.035,
        ease: "power2.out",
      });
    }, section);

    return () => ctx.revert();
  }, [paragraphsKey]);

  wordRefs.current = [];
  let wordGlobalIndex = 0;
  let accentCounter = 0;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] bg-[#09090b] select-none flex overflow-hidden"
    >
      {/* Subtle atmospheric emerald-violet glow behind manifesto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_30%_50%,rgba(16,185,129,0.08)_0%,rgba(139,92,246,0.05)_45%,transparent_75%)]"
      />
      <div className="relative z-10 w-full flex-1 flex flex-col justify-between py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
        {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/[0.06] gap-3 font-mono text-xs text-zinc-500">
        <span className="flex items-center space-x-2 text-zinc-200 font-medium">
          <ConsolePromptIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
          <span>{t.manifesto.headerTag}</span>
        </span>
        <span className="text-[11px] text-zinc-400">
          {t.manifesto.headerRightA} // {t.manifesto.headerRightB}
        </span>
      </div>

      {/* Full-Bleed Monumental Scrollytelling Text Display */}
      <div
        ref={containerRef}
        className="my-auto py-12 space-y-10 max-w-6xl"
        style={{ perspective: "1000px" }}
      >
        {paragraphs.map((paragraph, pIdx) => {
          const words = paragraph.split(" ");
          return (
            <p
              key={pIdx}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.18] select-none"
            >
              {words.map((word, wIdx) => {
                const currentIndex = wordGlobalIndex++;
                const isKey = isKeyword(word);
                const accent = isKey ? (accentCounter++ % 2 === 0 ? "emerald" : "violet") : "none";
                return (
                  <span
                    key={wIdx}
                    ref={(el) => {
                      wordRefs.current[currentIndex] = el;
                    }}
                    data-keyword={isKey ? "true" : "false"}
                    data-accent={accent}
                    className={`inline-block mr-[0.26em] will-change-transform transition-transform duration-150 hover:scale-110 cursor-default ${
                      isKey ? "font-extrabold" : ""
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          );
        })}
      </div>

      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-zinc-500">
        <span>00 // 05</span>
        <span className="flex items-center space-x-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>SCROLL</span>
        </span>
      </div>
      </div>
    </section>
  );
}
