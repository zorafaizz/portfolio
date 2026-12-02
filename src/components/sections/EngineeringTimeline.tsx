"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, TimelineMilestone } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";

interface EngineeringTimelineProps {
  timeline?: TimelineMilestone[];
}

export function EngineeringTimeline({ timeline }: EngineeringTimelineProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineProgressRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const timelineItems =
    timeline && timeline.length > 0 ? timeline : PORTFOLIO_DATA.timeline;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const lineProgress = lineProgressRef.current;
    const validItems = itemRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!container || !lineProgress || validItems.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineProgress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 65%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      validItems.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.25, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 78%",
              end: "top 48%",
              scrub: 0.4,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-14 gap-6 border-b border-white/[0.09]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500 block mb-3">
            03 — {t.timeline.eyebrow}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-[#f3f2ee] uppercase leading-[0.94]">
            {t.timeline.title}
          </h2>
        </div>

        <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
          {t.timeline.description}
        </p>
      </div>

      {/* Sleek 1px Bone Rail + Monumental Split Rows */}
      <div className="relative pl-6 sm:pl-10">
        <div className="absolute left-0 top-2 bottom-2 w-px bg-white/[0.08]" />
        <div
          ref={lineProgressRef}
          className="absolute left-0 top-2 bottom-2 w-px bg-[#f3f2ee] origin-top will-change-transform"
        />

        <div className="divide-y divide-white/[0.08]">
          {timelineItems.map((milestone, idx) => (
            <div
              key={milestone.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="relative py-12 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left: Giant Outlined Year & Epoch */}
              <div className="lg:col-span-4 space-y-2">
                <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-tighter text-stroke-bone-strong leading-none">
                  {milestone.year}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                  {milestone.epoch}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {milestone.category}
                </div>
              </div>

              {/* Right: Editorial Content */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f3f2ee]">
                    {milestone.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 mt-1">{milestone.subtitle}</p>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mt-4 font-sans">
                    {milestone.description}
                  </p>
                </div>

                {/* Key Implementations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {milestone.achievements.map((ach, aIdx) => (
                    <div
                      key={aIdx}
                      className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed"
                    >
                      <span className="text-zinc-600 select-none">—</span>
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Minimal Inline Stack & Metrics */}
                <div className="pt-5 border-t border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-[11px]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-400">
                    {milestone.stack.map((tech, tIdx) => (
                      <span key={tIdx}>
                        {tech}
                        {tIdx < milestone.stack.length - 1 && (
                          <span className="text-zinc-700 ml-3">/</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] flex-shrink-0">
                    {milestone.telemetry.map((tel, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-1.5">
                        <span className="text-zinc-500">{tel.label}:</span>
                        <span className="text-[#f3f2ee] font-medium">{tel.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
