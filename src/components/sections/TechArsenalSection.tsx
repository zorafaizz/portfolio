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
      className="relative w-full py-20 px-6 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/[0.06] mb-10 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-2">
            <span className="text-zinc-300 font-semibold">01</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400">{t.arsenal.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
            {t.arsenal.title}
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mt-2 leading-relaxed">
            {t.arsenal.description}
          </p>
        </div>

        {/* Status Quick Spec */}
        <div className="font-mono text-xs text-zinc-400 flex flex-wrap gap-4 border border-white/[0.06] px-3 py-2 rounded-lg bg-zinc-900/40 shrink-0">
          <div className="flex items-center space-x-1.5">
            <SignalPulseIcon className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} />
            <span><strong className="text-zinc-200">RUST + NODE.JS</strong></span>
          </div>
          <div className="flex items-center space-x-1.5">
            <StackPlanesIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span><strong className="text-zinc-200">JAVA 21 JVM</strong></span>
          </div>
        </div>
      </div>

      {/* Grid of 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techs.map((item, idx) => (
          <Icon3DCard key={item.id} item={item} index={idx} />
        ))}

        {/* Sixth Card: Composite Integration Card */}
        <div className="relative rounded-lg border border-dashed border-white/[0.12] bg-zinc-950/40 p-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] uppercase text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded bg-emerald-500/10">
              <RuntimeDieIcon className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
              <span>{t.arsenal.orchestrationBadge}</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-100 mt-2">
              {t.arsenal.orchestrationTitle}
            </h3>
            <p className="font-mono text-xs text-zinc-400 mt-0.5">
              {t.arsenal.orchestrationSub}
            </p>
            <div className="mt-4 space-y-2 text-xs text-zinc-400 leading-relaxed font-mono">
              {t.arsenal.orchestrationBullets.map((b, bIdx) => (
                <p key={bIdx}>{b}</p>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 flex justify-between items-center">
            <span>{t.arsenal.interopLabel}</span>
            <span className="text-zinc-200 font-medium">{t.arsenal.interopValue}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
