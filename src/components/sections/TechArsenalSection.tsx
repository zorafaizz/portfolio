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
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto text-[#DEDDD5]"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 gap-6 border-b border-[rgba(166,175,185,0.16)]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E04D55] block mb-2.5">
            01 // {t.arsenal.eyebrow}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#DEDDD5] leading-[1.05]">
            {t.arsenal.title}
          </h2>
        </div>

        <p className="text-[#A6AFB9] text-sm sm:text-base max-w-md leading-relaxed font-sans">
          {t.arsenal.description}
        </p>
      </div>

      {/* Consolidated Single-WebGL Stage + Editorial Capability Index */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Single Shared Three.js Turntable Stage & Active Readout */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <TechStage3D item={activeItem} />

          <div className="border border-[rgba(166,175,185,0.16)] bg-[#181A1F] p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-sans text-xl font-bold text-[#DEDDD5] tracking-[-0.02em]">
                {activeItem.name}
              </h3>
              <span className="font-mono text-[11px] text-[#E04D55] uppercase shrink-0">
                {activeItem.category}
              </span>
            </div>

            <p className="text-sm text-[#A6AFB9] leading-relaxed">{activeItem.spec}</p>

            {activeItem.details && activeItem.details.length > 0 && (
              <ul className="space-y-1.5 pt-2 border-t border-[rgba(166,175,185,0.12)] text-xs text-[#A6AFB9]">
                {activeItem.details.map((d, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2">
                    <span className="text-[#C72E36] select-none">—</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="pt-3 border-t border-[rgba(166,175,185,0.12)] grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
              {activeItem.metrics.map((m, mIdx) => (
                <div key={mIdx}>
                  <span className="text-[#A6AFB9] block text-[10px] uppercase">{m.label}</span>
                  <span className="text-[#DEDDD5] tabular-mono font-medium block truncate mt-0.5">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Clean Hairline Capability Ledger */}
        <div
          role="listbox"
          aria-label={t.arsenal.title}
          className="lg:col-span-7 divide-y divide-[rgba(166,175,185,0.16)] border-y border-[rgba(166,175,185,0.16)]"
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
                className={`w-full text-left py-5 px-4 sm:px-5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? "bg-[#26282D]/70 border-l-2 border-[#C72E36]"
                    : "hover:bg-[#181A1F]/70 border-l-2 border-transparent"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#A6AFB9] tabular-mono">
                      0{idx + 1}
                    </span>
                    <span className="font-sans text-lg sm:text-xl font-bold text-[#DEDDD5] tracking-[-0.015em]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#A6AFB9] hidden sm:inline">
                      // {item.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A6AFB9] leading-relaxed pl-7">
                    {item.spec}
                  </p>
                </div>

                <div className="pl-7 sm:pl-0 sm:text-right shrink-0">
                  <span
                    className={`font-mono text-xs tabular-mono block ${
                      isSelected ? "text-[#E04D55]" : "text-[#DEDDD5]"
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
    </section>
  );
}
