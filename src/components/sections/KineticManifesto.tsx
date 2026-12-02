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
    const validWords = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!section || validWords.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(validWords, {
        opacity: 1,
        y: 0,
        color: (_i: number, target: HTMLSpanElement) =>
          target.getAttribute("data-keyword") === "true" ? "#A32027" : "#101114",
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Direction A Bone surface contrast scrub without scroll-trapping pin lock
      gsap.set(validWords, {
        color: "rgba(16, 17, 20, 0.24)",
        y: 10,
      });

      gsap.to(validWords, {
        y: 0,
        color: (_index: number, target: HTMLSpanElement) => {
          const isKey = target.getAttribute("data-keyword") === "true";
          return isKey ? "#A32027" : "#101114";
        },
        stagger: 0.025,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 74%",
          end: "bottom 65%",
          scrub: 0.45,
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
      className="relative w-full bg-[#DEDDD5] text-[#101114] border-b border-[rgba(16,17,20,0.14)] selection:bg-[#101114] selection:text-[#DEDDD5]"
    >
      <div className="w-full max-w-7xl mx-auto py-20 sm:py-28 px-5 sm:px-8 space-y-12">
        {/* Editorial Rule Header */}
        <div className="flex items-center justify-between pb-5 border-b border-[rgba(16,17,20,0.14)] font-mono text-[11px] uppercase tracking-[0.22em] text-[#26282D]">
          <span>00.5 // MANIFESTO</span>
          <span>
            {t.manifesto.headerRightA} / {t.manifesto.headerRightB}
          </span>
        </div>

        {/* High-Contrast Satoshi Editorial Spread */}
        <div className="space-y-8 sm:space-y-10 max-w-5xl">
          {paragraphs.map((paragraph, pIdx) => {
            const words = paragraph.split(" ");
            return (
              <p
                key={pIdx}
                className="font-sans text-[1.5rem] sm:text-3xl md:text-[2.35rem] lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.22]"
              >
                {words.map((word, wIdx) => {
                  const currentIndex = wordGlobalIndex++;
                  const isKey = isKeyword(word);
                  return (
                    <span
                      key={wIdx}
                      ref={(el) => {
                        wordRefs.current[currentIndex] = el;
                      }}
                      data-keyword={isKey ? "true" : "false"}
                      className="inline-block mr-[0.25em] will-change-transform"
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
