"use client";

import React from "react";
import { PORTFOLIO_DATA, TechItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { Icon3DCard } from "@/components/canvas/Icon3DCard";
import { RuntimeDieIcon, SignalPulseIcon, StackPlanesIcon } from "@/components/icons/CustomIcons";

interface TechArsenalSectionProps {
  technologies?: TechItem[];
}

export function TechArsenalSection({ technologies }: TechArsenalSectionProps) {
  const { t } = useLanguage();
  const techs =
    technologies && technologies.length > 0
      ? technologies
      : PORTFOLIO_DATA.technologies;

  return (
    <section
      id="arsenal"
      className="relative w-full pt-20 border-y border-slate-200/[0.08] bg-[#07090d]"
    >
      {/* Full-Bleed Section Header */}
      <div className="px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-slate-200/[0.08] gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-slate-500 mb-3">
            <span className="text-slate-300 font-semibold">01</span>
            <span className="text-slate-700">//</span>
            <span className="text-sky-400 tracking-wider">{t.arsenal.eyebrow}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            {t.arsenal.title}
          </h2>
          <p className="font-sans text-slate-400 text-sm sm:text-base max-w-xl mt-2.5 leading-relaxed">
            {t.arsenal.description}
          </p>
        </div>

        {/* Hairline Status Quick Spec */}
        <div className="font-mono text-xs text-slate-400 flex flex-wrap gap-5 border-t md:border-t-0 md:border-l border-slate-200/[0.08] pt-4 md:pt-0 md:pl-6 shrink-0">
          <div className="flex items-center space-x-2">
            <SignalPulseIcon className="w-3.5 h-3.5 text-slate-300" strokeWidth={1.5} />
            <span><strong className="text-slate-200">RUST + NODE.JS</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <StackPlanesIcon className="w-3.5 h-3.5 text-sky-400" strokeWidth={1.5} />
            <span><strong className="text-slate-200">JAVA 21 JVM</strong></span>
          </div>
        </div>
      </div>

      {/* Full-Bleed Architectural Hairline 3D Matrix (zero boxed cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200/[0.07]">
        {techs.map((item, idx) => (
          <Icon3DCard key={item.id} item={item} index={idx} />
        ))}

        {/* Sixth Cell: Borderless Orchestration Cell */}
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
          }}
          className="relative bg-[#07090d] ambient-wash p-7 sm:p-9 lg:p-10 flex flex-col justify-between overflow-hidden"
        >
          <div className="relative z-10">
            <div className="inline-flex items-center space-x-2 font-mono text-[10px] uppercase tracking-wider text-sky-400 pb-2 border-b border-sky-400/25">
              <RuntimeDieIcon className="w-3.5 h-3.5 text-sky-400" strokeWidth={1.5} />
              <span>{t.arsenal.orchestrationBadge}</span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-100 mt-4">
              {t.arsenal.orchestrationTitle}
            </h3>
            <p className="font-mono text-xs text-slate-400 mt-1">
              {t.arsenal.orchestrationSub}
            </p>
            <div className="mt-5 space-y-2.5 text-xs sm:text-[13px] text-slate-400 leading-relaxed font-sans">
              {t.arsenal.orchestrationBullets.map((b, bIdx) => (
                <p key={bIdx}>{b}</p>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-4 border-t border-slate-200/[0.08] font-mono text-[11px] text-slate-500 flex justify-between items-center">
            <span>{t.arsenal.interopLabel}</span>
            <span className="text-sky-400 font-medium">{t.arsenal.interopValue}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
