"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, TechItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { TechStage3D } from "@/components/canvas/TechStage3D";

interface TechArsenalSectionProps {
  technologies?: TechItem[];
}

export function TechArsenalSection({ technologies }: TechArsenalSectionProps) {
  const { t } = useLanguage();
  const techs =
    technologies && technologies.length > 0
      ? technologies
      : PORTFOLIO_DATA.technologies;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = techs[activeIndex] || techs[0];

  return (
    <section
      id="arsenal"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-10 bg-[#09090b] text-[#f4f4f5] overflow-hidden"
    >
      {/* Dynamic floating radial aura shifting smoothly per runtime color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[70vw] max-w-[820px] h-[520px] rounded-full blur-[120px] opacity-25 transition-colors duration-700"
        style={{ background: activeItem.color || "#10b981" }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#10b981] block mb-2.5">
              01 // {t.arsenal.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-[#f4f4f5] leading-[1.0]">
              {t.arsenal.title}
            </h2>
          </div>

          <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
            {t.arsenal.description}
          </p>
        </div>

        {/* Borderless Floating 3D Stage + Kinetic Runtime Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Single Floating 3D Turntable + Borderless Metrics */}
          <div className="lg:col-span-5 space-y-6">
            <TechStage3D item={activeItem} />

            <div className="space-y-4 px-1">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f5]">
                  {activeItem.name}
                </h3>
                <span className="font-mono text-xs text-[#10b981] uppercase shrink-0">
                  {activeItem.proficiency}% // {activeItem.category}
                </span>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
                {activeItem.spec}
              </p>

              {/* Animated Glow Proficiency Bar (no box) */}
              <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#10b981] to-[#8b5cf6] transition-[width] duration-500 ease-out"
                  style={{ width: `${activeItem.proficiency}%` }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 font-mono text-xs">
                {activeItem.metrics.map((m, mIdx) => (
                  <div key={mIdx}>
                    <span className="text-zinc-500 block text-[10px] uppercase">{m.label}</span>
                    <span className="text-[#f4f4f5] tabular-mono font-semibold block truncate mt-0.5">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Giant Borderless Interactive Type Selector */}
          <div
            role="listbox"
            aria-label={t.arsenal.title}
            className="lg:col-span-7 flex flex-col gap-2"
          >
            {techs.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const leadMetric = item.metrics[0];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full text-left py-5 px-5 rounded-3xl transition-[transform,background-color] duration-300 ease-out flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-white/[0.06] translate-x-2"
                      : "hover:bg-white/[0.03] hover:translate-x-1.5"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs tabular-mono ${
                          isSelected ? "text-[#10b981] font-bold" : "text-zinc-500"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                          isSelected
                            ? "text-[#10b981]"
                            : "text-[#f4f4f5] group-hover:text-violet-300"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 pl-8 leading-relaxed">
                      {item.spec}
                    </p>
                  </div>

                  <div className="pl-8 sm:pl-0 sm:text-right shrink-0">
                    <span
                      className={`font-mono text-xs tabular-mono px-3 py-1 rounded-full ${
                        isSelected
                          ? "bg-[#10b981]/15 text-[#10b981]"
                          : "text-zinc-400"
                      }`}
                    >
                      {leadMetric ? `${leadMetric.label}: ${leadMetric.value}` : `${item.proficiency}%`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
