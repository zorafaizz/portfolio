"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, TimelineMilestone } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import {
  BranchNodeIcon,
  VerifiedMarkIcon,
  SignalPulseIcon,
} from "@/components/icons/CustomIcons";

interface EngineeringTimelineProps {
  timeline?: TimelineMilestone[];
}

export function EngineeringTimeline({ timeline }: EngineeringTimelineProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineProgressRef = useRef<HTMLDivElement | null>(null);
  const sparkRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const timelineItems =
    timeline && timeline.length > 0 ? timeline : PORTFOLIO_DATA.timeline;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const lineProgress = lineProgressRef.current;
    const spark = sparkRef.current;
    const validItems = itemRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!container || !lineProgress || validItems.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Animate vertical laser progress line & traveling tip spark
      gsap.fromTo(
        lineProgress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      if (spark) {
        gsap.fromTo(
          spark,
          { y: 0, opacity: 0.35 },
          {
            y: () => Math.max(0, (lineProgress.offsetHeight || 200) - 8),
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 60%",
              end: "bottom 80%",
              scrub: true,
            },
          }
        );
      }

      // Animate each milestone editorial block entry (blur-to-sharp + upward)
      validItems.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.25, y: 36, filter: "blur(5px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 78%",
              end: "top 45%",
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
      className="relative w-full py-24 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#09090b]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/[0.08] mb-14 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-3">
            <span className="text-zinc-300 font-semibold">03</span>
            <span className="text-zinc-700">//</span>
            <span className="text-emerald-400 tracking-wider">{t.timeline.eyebrow}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-100">
            {t.timeline.title}
          </h2>
          <p className="font-sans text-zinc-400 text-sm sm:text-base max-w-2xl mt-2.5 leading-relaxed">
            {t.timeline.description}
          </p>
        </div>

        {/* Hairline Telemetry Pill */}
        <div className="font-mono text-xs text-zinc-400 flex items-center space-x-2.5 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6 shrink-0">
          <BranchNodeIcon className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span>{t.timeline.pill}</span>
        </div>
      </div>

      {/* Vertical Timeline Structure */}
      <div className="relative pl-6 sm:pl-10 md:pl-16">
        {/* Continuous Background Rail Line */}
        <div className="absolute left-[11px] sm:left-[19px] md:left-[31px] top-4 bottom-4 w-[2px] bg-zinc-800" />

        {/* Glowing Laser Progress Line (GSAP Driven) */}
        <div
          ref={lineProgressRef}
          className="absolute left-[11px] sm:left-[19px] md:left-[31px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-emerald-500 via-emerald-400 to-amber-500 origin-top shadow-[0_0_12px_rgba(16,185,129,0.5)] will-change-transform"
        />

        {/* Traveling Laser Spark Orb */}
        <div
          ref={sparkRef}
          aria-hidden="true"
          className="absolute left-[12px] sm:left-[20px] md:left-[32px] top-4 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_4px_rgba(16,185,129,0.85)] pointer-events-none z-10 will-change-transform"
        />

        {/* Milestone Cards */}
        <div className="space-y-16">
          {timelineItems.map((milestone, idx) => (
            <div
              key={milestone.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="relative group"
            >
              {/* Laser Node Beacon */}
              <div className="absolute -left-[30px] sm:-left-[38px] md:-left-[50px] top-6 w-5 h-5 rounded-full border-2 border-emerald-400 bg-[#09090b] flex items-center justify-center shadow-[0_0_8px_rgba(16,185,129,0.4)] z-10 transition-transform duration-200 group-hover:scale-125">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Borderless Open-Canvas Editorial Milestone Block */}
              <div
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                }}
                className="ambient-wash border-b border-white/[0.07] pb-14 pt-2 px-4 -mx-4 space-y-6 transition-transform duration-200 hover:translate-x-1 overflow-hidden"
              >
                {/* Monumental Year & Epoch Strip */}
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                  <div className="flex items-baseline space-x-4">
                    <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-zinc-100 leading-none">
                      {milestone.year}
                    </span>
                    <span className="font-mono text-xs text-emerald-400 tracking-wider">// {milestone.epoch}</span>
                  </div>
                  <div className="inline-flex items-center space-x-2 font-mono text-zinc-400 text-[11px] uppercase tracking-wider">
                    <SignalPulseIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
                    <span>{milestone.category}</span>
                  </div>
                </div>

                {/* Milestone Title & Description */}
                <div className="relative z-10">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
                    {milestone.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 mt-1">{milestone.subtitle}</p>
                  <p className="font-sans text-zinc-300 text-sm sm:text-base leading-relaxed mt-4 max-w-4xl">
                    {milestone.description}
                  </p>
                </div>

                {/* Key Achievements Borderless Editorial Strip */}
                <div className="relative z-10 space-y-3 pt-2">
                  <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider block">
                    {t.timeline.findingsLabel}
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {milestone.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start space-x-2.5 text-xs sm:text-[13px] font-sans text-zinc-300 leading-relaxed pl-3 border-l border-emerald-500/35"
                      >
                        <VerifiedMarkIcon
                          className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0"
                          strokeWidth={1.5}
                        />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack & Telemetry Hairline Footer */}
                <div className="relative z-10 pt-4 border-t border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-xs">
                  {/* Stack Tokens */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span className="text-[10px] text-zinc-500 mr-1">{t.timeline.stackLabel}</span>
                    {milestone.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-zinc-300 text-[11px] border-b border-white/[0.12] pb-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Telemetry Metrics */}
                  <div className="flex items-center space-x-3 text-[11px] flex-shrink-0">
                    {milestone.telemetry.map((tel, mIdx) => (
                      <div key={mIdx} className="flex items-center space-x-1.5">
                        <span className="text-zinc-500">{tel.label}:</span>
                        <span className="text-zinc-200 font-medium">{tel.value}</span>
                        {mIdx < milestone.telemetry.length - 1 && (
                          <span className="text-zinc-700 ml-2">/</span>
                        )}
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
