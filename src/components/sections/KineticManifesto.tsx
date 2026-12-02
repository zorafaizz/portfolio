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
        color: (_i: number, target: HTMLSpanElement) =>
          target.getAttribute("data-keyword") === "true" ? "#10b981" : "#f3f2ee",
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Crisp 3D rotation starting state without muddy blur
      gsap.set(validWords, {
        color: "rgba(243, 242, 238, 0.14)",
        opacity: 1,
        rotateX: -38,
        yPercent: 28,
        transformOrigin: "50% 100%",
        transformPerspective: 1000,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
        },
      });

      tl.to(validWords, {
        rotateX: 0,
        yPercent: 0,
        color: (_index: number, target: HTMLSpanElement) => {
          const isKey = target.getAttribute("data-keyword") === "true";
          return isKey ? "#10b981" : "#f3f2ee";
        },
        stagger: 0.035,
        ease: "power2.out",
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
      className="relative w-full min-h-[100svh] bg-[#050506] select-none flex"
    >
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between py-20 sm:py-24 px-5 sm:px-8">
        {/* Quiet Corner Editorial Header */}
        <div className="flex items-center justify-between pb-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-zinc-500">
          <span>MANIFESTO</span>
          <span>
            {t.manifesto.headerRightA} / {t.manifesto.headerRightB}
          </span>
        </div>

        {/* Pinned Scrollytelling Kinetic Display */}
        <div
          ref={containerRef}
          className="my-auto py-8 space-y-8 sm:space-y-10 max-w-6xl"
          style={{ perspective: "1000px" }}
        >
          {paragraphs.map((paragraph, pIdx) => {
            const words = paragraph.split(" ");
            return (
              <p
                key={pIdx}
                className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.025em] leading-[1.16] select-none"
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
                      className="inline-block mr-[0.26em] will-change-transform cursor-default"
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
            );
          })}
        </div>

        <div className="pt-4 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-zinc-500">
          <span>00 / 05</span>
          <span>SCROLL ↓</span>
        </div>
      </div>
    </section>
  );
}
