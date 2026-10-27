"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Terminal, Code, Cpu } from "lucide-react";

export function KineticManifesto() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const isKeyword = (word: string) => {
    const clean = word.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "").trim().toLowerCase();
    const keywords = [
      "tkj",
      "teknik",
      "komputer",
      "jaringan",
      "wireguard",
      "dns",
      "resolver",
      "linux",
      "javascript",
      "nodejs",
      "rust",
      "java",
      "python",
      "minecraft",
      "200",
      "tps",
      "aikar",
      "flags",
      "matematika",
      "presisi",
      "finansial",
      "asinkron",
    ];
    return keywords.includes(clean);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const container = containerRef.current;
    const validWords = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!section || !container || validWords.length === 0) return;

    const ctx = gsap.context(() => {
      // Depth-of-Field Blur + 3D Rotation starting state
      gsap.set(validWords, {
        color: "#18181b",
        opacity: 0.15,
        filter: "blur(8px)",
        rotateX: -45,
        yPercent: 35,
        transformOrigin: "50% 100%",
        transformPerspective: 1000,
      });

      // Pinned scrub timeline with progressive snap
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      tl.to(validWords, {
        opacity: 1,
        rotateX: 0,
        yPercent: 0,
        filter: "blur(0px)",
        color: (index, target) => {
          const isKey = target.getAttribute("data-keyword") === "true";
          return isKey ? "#10b981" : "#f4f4f5";
        },
        stagger: 0.032,
        ease: "power2.out",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  let wordGlobalIndex = 0;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col justify-between py-20 px-6 max-w-7xl mx-auto border-b border-white/[0.08] select-none"
    >
      {/* Telemetry Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-white/[0.06] gap-4 font-mono text-xs text-zinc-500">
        <div className="flex items-center space-x-3">
          <span className="text-zinc-200 font-medium">00 // OPERATING MANIFESTO</span>
          <span className="text-zinc-600">/</span>
          <span className="text-emerald-400">DEPTH-OF-FIELD KINETIC WAVE</span>
        </div>
        <div className="flex items-center space-x-6 text-[11px]">
          <span className="flex items-center space-x-1.5">
            <Terminal className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span className="text-zinc-300">TKJ VOCATIONAL FOUNDATION</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Cpu className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span className="text-zinc-300">FULL-STACK SYSTEMS</span>
          </span>
        </div>
      </div>

      {/* Pinned Scrollytelling 3D Large Text Display */}
      <div
        ref={containerRef}
        className="my-auto py-10 space-y-8 max-w-5xl"
        style={{ perspective: "1000px" }}
      >
        {PORTFOLIO_DATA.manifestoParagraphs.map((paragraph, pIdx) => {
          const words = paragraph.split(" ");
          return (
            <p
              key={pIdx}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.28] select-none"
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
                    className={`inline-block mr-[0.26em] will-change-transform transition-transform duration-150 hover:scale-110 cursor-default ${
                      isKey ? "font-semibold" : ""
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

      {/* Bottom Technical Footnote */}
      <div className="pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-500">
        <div className="flex items-center space-x-2">
          <Code className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span className="text-zinc-300">DEPTH-OF-FIELD FOCUS:</span>
          <span>Transisi optik blur-to-sharp dengan penyorotan kata kunci emerald bereaksi terhadap scroll.</span>
        </div>
        <div className="flex items-center space-x-2 text-emerald-400 text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>GSAP PINNED SCROLLTRIGGER</span>
        </div>
      </div>
    </section>
  );
}
