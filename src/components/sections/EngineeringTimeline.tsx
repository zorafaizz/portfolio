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

      // Animate each milestone card entry
      validItems.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.3, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 75%",
              end: "top 45%",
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
      className="relative w-full py-20 px-6 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/[0.06] mb-12 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-2">
            <span className="text-zinc-300 font-semibold">03</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400">{t.timeline.eyebrow}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
            {t.timeline.title}
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mt-2 leading-relaxed">
            {t.timeline.description}
          </p>
        </div>

        {/* Telemetry Stat Pill */}
        <div className="font-mono text-xs text-zinc-400 flex items-center space-x-2.5 border border-white/[0.06] px-3 py-2 rounded-lg bg-zinc-900/40 shrink-0">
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

              {/* Milestone Box */}
              <div
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                }}
                className="spotlight-card rounded-xl border border-white/[0.08] hover:border-emerald-500/35 hover:-translate-y-0.5 bg-[#0d0d10] p-6 sm:p-8 space-y-6 transition-[transform,border-color] duration-200 overflow-hidden"
              >
                {/* Milestone Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-3 font-mono text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="text-zinc-100 font-semibold text-lg">{milestone.year}</span>
                    <span className="text-zinc-600">//</span>
                    <span className="text-emerald-400">{milestone.epoch}</span>
                  </div>
                  <div className="inline-flex items-center space-x-2 text-zinc-500 text-[11px] bg-zinc-900/60 px-2.5 py-1 rounded border border-white/[0.04]">
                    <SignalPulseIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                    <span>{milestone.category}</span>
                  </div>
                </div>

                {/* Milestone Title & Description */}
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100">
                    {milestone.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 mt-1">{milestone.subtitle}</p>
                  <p className="text-zinc-300 text-sm leading-relaxed mt-4">
                    {milestone.description}
                  </p>
                </div>

                {/* Key Achievements List */}
                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider block">
                    {t.timeline.findingsLabel}
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {milestone.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed p-2.5 rounded bg-zinc-950/40 border border-white/[0.04]"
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

                {/* Tech Stack & Telemetry Strip */}
                <div className="pt-4 border-t border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-xs">
                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-zinc-500 mr-1">{t.timeline.stackLabel}</span>
                    {milestone.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded border border-white/[0.06] bg-zinc-900/80 text-zinc-300 text-[10px]"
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
