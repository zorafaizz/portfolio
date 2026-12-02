"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";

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
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const paragraphs =
    customParagraphs && customParagraphs.length > 0
      ? customParagraphs
      : PORTFOLIO_DATA.manifestoParagraphs;
  const paragraphsKey = paragraphs.join("|");

  const getKeywordColor = (word: string): string | null => {
    const clean = word.replace(/[,/#!$%^&*;:{}=\-_`~()]/g, "").trim().toLowerCase();
    const cleanNoDots = clean.replace(/\./g, "");
    const cmsKeywords = (highlightKeywords || PORTFOLIO_DATA.highlightKeywords || []).map((k) =>
      k.toLowerCase()
    );

    const emeraldSet = ["tkj", "wireguard", "dns", "resolver", "linux", "minecraft", "20.0", "200", "tps", "production"];
    const violetSet = ["rust", "nodejs", "node.js", "python", "ai", "router", "javascript", "java"];
    const amberSet = ["aikar", "flags", "math", "latensi"];

    if (emeraldSet.includes(clean) || emeraldSet.includes(cleanNoDots)) return "#10b981";
    if (violetSet.includes(clean) || violetSet.includes(cleanNoDots)) return "#a78bfa";
    if (amberSet.includes(clean) || amberSet.includes(cleanNoDots)) return "#f59e0b";
    if (cmsKeywords.some((k) => k === clean || k === cleanNoDots)) return "#10b981";
    return null;
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const validWords = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!section || validWords.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(validWords, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        color: (_i: number, target: HTMLSpanElement) =>
          target.getAttribute("data-keycolor") || "#f4f4f5",
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(validWords, {
        color: "rgba(244, 244, 245, 0.14)",
        y: 26,
        rotateX: -48,
        scale: 0.92,
        transformPerspective: 900,
        transformOrigin: "50% 100%",
      });

      gsap.to(validWords, {
        y: 0,
        rotateX: 0,
        scale: 1,
        color: (_index: number, target: HTMLSpanElement) =>
          target.getAttribute("data-keycolor") || "#f4f4f5",
        stagger: 0.03,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "bottom 58%",
          scrub: 0.5,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [paragraphsKey]);

  wordRefs.current = [];
  let wordGlobalIndex = 0;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-36 px-5 sm:px-10 bg-[#09090b] text-[#f4f4f5] ambient-mesh overflow-hidden"
    >
      <div className="w-full max-w-[1360px] mx-auto space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
          <span className="text-[#10b981] font-semibold">00 // MANIFESTO</span>
          <span>
            {t.manifesto.headerRightA} ·{" "}
            <span className="text-violet-400">{t.manifesto.headerRightB}</span>
          </span>
        </div>

        {/* Expressive Full-Width Kinetic Bricolage + Fredoka Statement */}
        <div className="space-y-9 sm:space-y-12 max-w-6xl">
          {paragraphs.map((paragraph, pIdx) => {
            const words = paragraph.split(" ");
            return (
              <p
                key={pIdx}
                className="font-display text-[1.85rem] sm:text-4xl md:text-5xl lg:text-[3.65rem] font-bold tracking-[-0.02em] leading-[1.16]"
              >
                {words.map((word, wIdx) => {
                  const currentIndex = wordGlobalIndex++;
                  const keyColor = getKeywordColor(word);
                  return (
                    <span
                      key={wIdx}
                      ref={(el) => {
                        wordRefs.current[currentIndex] = el;
                      }}
                      data-keycolor={keyColor || ""}
                      className="inline-block mr-[0.24em] kinetic-char will-change-transform cursor-default"
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
