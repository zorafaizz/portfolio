"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, TimelineMilestone } from "@/lib/portfolio-data";
import {
  GitCommit,
  CheckCircle2,
  Terminal,
  Activity,
  Layers,
  ArrowUpRight,
  Shield,
  Cpu,
} from "lucide-react";

export function EngineeringTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineProgressRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const timelineItems = PORTFOLIO_DATA.timeline;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const lineProgress = lineProgressRef.current;
    const validItems = itemRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!container || !lineProgress || validItems.length === 0) return;

    const ctx = gsap.context(() => {
      // Animate vertical laser progress line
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
      className="relative w-full py-28 px-6 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/[0.06] mb-16 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-3">
            <span className="text-zinc-300 font-semibold">03</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400">ARCHITECTURAL CHRONOLOGY</span>
            <span className="text-zinc-600">//</span>
            <span>SYSTEM EVOLUTION & LAB RESEARCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100">
            Engineering Milestones
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Perjalanan rekayasa sistem, riset mandiri, dan penerapan infrastruktur nyata: dari perakitan jaringan kabel & kernel Linux di SMK TKJ, tuning JVM 20 TPS Minecraft, bot supervisor otonom, hingga analisis kuantitatif pasar finansial.
          </p>
        </div>

        {/* Telemetry Stat Pill */}
        <div className="font-mono text-xs text-zinc-400 flex items-center space-x-3 border border-white/[0.06] p-3 rounded-lg bg-zinc-900/40">
          <GitCommit className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span>4 PRODUCTION EPOCHS DOCUMENTED</span>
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
              <div className="rounded-xl border border-white/[0.08] hover:border-white/[0.18] bg-[#0d0d10] p-6 sm:p-8 space-y-6 transition-colors duration-200">
                {/* Milestone Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-3 font-mono text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="text-zinc-100 font-semibold text-lg">{milestone.year}</span>
                    <span className="text-zinc-600">//</span>
                    <span className="text-emerald-400">{milestone.epoch}</span>
                  </div>
                  <div className="inline-flex items-center space-x-2 text-zinc-500 text-[11px] bg-zinc-900/60 px-2.5 py-1 rounded border border-white/[0.04]">
                    <Activity className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                    <span>{milestone.category}</span>
                  </div>
                </div>

                {/* Milestone Title & Description */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100">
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
                    KEY EXPERIMENTAL FINDINGS & IMPLEMENTATIONS:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {milestone.achievements.map((ach, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed p-2.5 rounded bg-zinc-950/40 border border-white/[0.04]"
                      >
                        <CheckCircle2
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
                    <span className="text-[10px] text-zinc-500 mr-1">STACK:</span>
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
