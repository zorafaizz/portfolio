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
          { opacity: 0.25, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              end: "top 46%",
              scrub: 0.45,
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
      className="relative w-full py-24 sm:py-32 px-5 sm:px-10 bg-[#09090b] text-[#f4f4f5] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#a78bfa] block mb-2.5">
              03 // {t.timeline.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-[#f4f4f5] leading-[1.0]">
              {t.timeline.title}
            </h2>
          </div>

          <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
            {t.timeline.description}
          </p>
        </div>

        {/* Glowing Emerald-to-Violet Vertical Energy Rail */}
        <div className="relative pl-6 sm:pl-12">
          <div className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-white/[0.06]" />
          <div
            ref={lineProgressRef}
            className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#10b981] via-[#8b5cf6] to-[#f59e0b] origin-top will-change-transform shadow-[0_0_16px_rgba(16,185,129,0.5)]"
          />

          <div className="space-y-16">
            {timelineItems.map((milestone, idx) => (
              <div
                key={milestone.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Glowing Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[53px] top-3 w-3 h-3 rounded-full bg-[#10b981] shadow-[0_0_16px_rgba(16,185,129,0.85)]"
                />

                {/* Left: Monumental Fredoka Year */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="font-display text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-r from-[#f4f4f5] via-[#10b981] to-[#a78bfa] bg-clip-text text-transparent tabular-mono leading-none">
                    {milestone.year}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#10b981] pt-1">
                    {milestone.epoch}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {milestone.category}
                  </div>
                </div>

                {/* Right: Open Kinetic Content */}
                <div className="lg:col-span-8 space-y-5 p-6 rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f4f4f5]">
                      {milestone.title}
                    </h3>
                    <p className="font-mono text-xs text-violet-300 mt-1">{milestone.subtitle}</p>
                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mt-3.5 font-sans">
                      {milestone.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {milestone.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed"
                      >
                        <span className="text-[#10b981] select-none">◆</span>
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-[11px]">
                    <div className="flex flex-wrap items-center gap-2 text-zinc-300">
                      {milestone.stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-full bg-white/[0.05] text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] flex-shrink-0">
                      {milestone.telemetry.map((tel, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-1.5">
                          <span className="text-zinc-500">{tel.label}:</span>
                          <span className="text-[#10b981] font-semibold tabular-mono">{tel.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
