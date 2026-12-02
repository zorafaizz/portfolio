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
      className="relative w-full bg-[#DEDDD5] text-[#101114] border-b border-[rgba(16,17,20,0.14)] selection:bg-[#101114] selection:text-[#DEDDD5]"
    >
      <div className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 gap-6 border-b border-[rgba(16,17,20,0.16)]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A32027] block mb-2.5">
              03 // {t.timeline.eyebrow}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#101114] leading-[1.05]">
              {t.timeline.title}
            </h2>
          </div>

          <p className="text-[#26282D] text-sm sm:text-base max-w-md leading-relaxed font-sans">
            {t.timeline.description}
          </p>
        </div>

        {/* Sleek 1px Graphite Rail + Split Rows */}
        <div className="relative pl-6 sm:pl-10">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-[rgba(16,17,20,0.16)]" />
          <div
            ref={lineProgressRef}
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#A32027] origin-top will-change-transform"
          />

          <div className="divide-y divide-[rgba(16,17,20,0.14)]">
            {timelineItems.map((milestone, idx) => (
              <div
                key={milestone.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="relative py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left: Crisp Filled Year & Epoch */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="font-sans text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#101114] tabular-mono leading-none">
                    {milestone.year}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A32027] pt-1">
                    {milestone.epoch}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#26282D]/75">
                    {milestone.category}
                  </div>
                </div>

                {/* Right: Editorial Content */}
                <div className="lg:col-span-8 space-y-5">
                  <div>
                    <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#101114]">
                      {milestone.title}
                    </h3>
                    <p className="font-mono text-xs text-[#26282D]/80 mt-1">{milestone.subtitle}</p>
                    <p className="text-[#101114]/90 text-sm sm:text-base leading-relaxed mt-3.5 font-sans">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Key Implementations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {milestone.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start gap-2.5 text-xs text-[#26282D] leading-relaxed"
                      >
                        <span className="text-[#A32027] select-none">—</span>
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Minimal Inline Stack & Metrics */}
                  <div className="pt-4 border-t border-[rgba(16,17,20,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-[11px]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#26282D]">
                      {milestone.stack.map((tech, tIdx) => (
                        <span key={tIdx}>
                          {tech}
                          {tIdx < milestone.stack.length - 1 && (
                            <span className="text-[#26282D]/40 ml-3">/</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] flex-shrink-0">
                      {milestone.telemetry.map((tel, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-1.5">
                          <span className="text-[#26282D]/70">{tel.label}:</span>
                          <span className="text-[#101114] font-semibold tabular-mono">{tel.value}</span>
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
