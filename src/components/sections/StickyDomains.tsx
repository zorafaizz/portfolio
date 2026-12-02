"use client";

import React, { useState, useEffect, useRef } from "react";
import { PORTFOLIO_DATA, DomainItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { MinecraftSpecModal } from "@/components/sections/MinecraftSpecModal";
import { FinancialTerminal } from "@/components/sections/FinancialTerminal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  StackPlanesIcon,
  VoxelClusterIcon,
  NeuralRouterIcon,
  WireTunnelIcon,
  OrderflowIcon,
  ExternalArrowIcon,
} from "@/components/icons/CustomIcons";

interface StickyDomainsProps {
  domains?: DomainItem[];
}

export function StickyDomains({ domains: customDomains }: StickyDomainsProps) {
  const { t } = useLanguage();
  const [activeDomainIndex, setActiveDomainIndex] = useState<number>(0);
  const [isMinecraftModalOpen, setIsMinecraftModalOpen] = useState<boolean>(false);
  const domainRefs = useRef<(HTMLDivElement | null)[]>([]);

  const domains =
    customDomains && customDomains.length > 0
      ? customDomains
      : PORTFOLIO_DATA.domains;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveDomainIndex(index);
            }
          }
        });
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.1,
      }
    );

    domainRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentDomain: DomainItem = domains[activeDomainIndex] || domains[0];

  const getDomainIcon = (id: string) => {
    switch (id) {
      case "minecraft-architecture":
        return <VoxelClusterIcon className="w-5 h-5 text-[#10b981]" strokeWidth={1.5} />;
      case "ai-llm-automation":
        return <NeuralRouterIcon className="w-5 h-5 text-[#a78bfa]" strokeWidth={1.5} />;
      case "network-infrastructure-tkj":
        return <WireTunnelIcon className="w-5 h-5 text-[#34d399]" strokeWidth={1.5} />;
      case "financial-markets-telemetry":
        return <OrderflowIcon className="w-5 h-5 text-[#f59e0b]" strokeWidth={1.5} />;
      default:
        return <StackPlanesIcon className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />;
    }
  };

  return (
    <section
      id="domains"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-10 bg-[#09090b] text-[#f4f4f5] ambient-mesh overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#10b981] block mb-2.5">
              02 // {t.domains.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-[#f4f4f5] leading-[1.0]">
              {t.domains.title}
            </h2>
          </div>

          <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
            {t.domains.description}
          </p>
        </div>

        {/* Borderless Sticky Split-Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
          {/* LEFT COLUMN: STICKY GLOWING FOCUS */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <span>{t.domains.activeFocus}</span>
                  <span className="text-[#10b981] tabular-mono">{currentDomain.number} / 04</span>
                </div>

                <div>
                  <div className="font-display text-8xl font-bold tracking-tight bg-gradient-to-br from-[#10b981] via-[#34d399] to-[#8b5cf6] bg-clip-text text-transparent select-none leading-none">
                    {currentDomain.number}
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    {getDomainIcon(currentDomain.id)}
                    <h3 className="font-display text-3xl font-bold tracking-tight text-[#f4f4f5]">
                      {currentDomain.title}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-zinc-400 mt-1.5">
                    {currentDomain.subtitle}
                  </p>
                </div>

                {/* Soft Floating Architecture Stack */}
                <div className="pt-4 space-y-2">
                  <span className="font-mono text-[10px] text-violet-400 uppercase tracking-[0.22em] block mb-2">
                    {t.domains.topologyLabel}
                  </span>
                  {currentDomain.architecture.map((arch, idx) => (
                    <div
                      key={idx}
                      className="py-2.5 px-3 rounded-2xl hover:bg-white/[0.04] transition-colors flex items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] uppercase block">
                          {arch.layer}
                        </span>
                        <span className="text-[#f4f4f5] font-medium">{arch.technology}</span>
                      </div>
                      <span className="text-zinc-400 font-mono text-[10px] text-right max-w-[190px] truncate">
                        {arch.role}
                      </span>
                    </div>
                  ))}
                </div>

                {currentDomain.id === "minecraft-architecture" && (
                  <MagneticButton
                    variant="emerald"
                    onClick={() => setIsMinecraftModalOpen(true)}
                    className="w-full"
                    icon={<VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{t.domains.openMinecraftModal}</span>
                      <ExternalArrowIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </span>
                  </MagneticButton>
                )}
              </div>

              {/* Minimal Pill Jump Switcher */}
              <div className="pt-4 flex justify-between items-center font-mono text-[11px] text-zinc-400">
                <span className="uppercase tracking-widest">{t.domains.progression}</span>
                <div className="flex gap-2">
                  {domains.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        domainRefs.current[idx]?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-display font-bold transition-colors cursor-pointer ${
                        activeDomainIndex === idx
                          ? "bg-[#10b981] text-[#09090b] shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                          : "bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12]"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: OPEN BORDERLESS DOMAIN STREAM */}
          <div className="lg:col-span-7 space-y-20">
            {domains.map((domain, dIdx) => (
              <div
                key={domain.id}
                ref={(el) => {
                  domainRefs.current[dIdx] = el;
                }}
                data-index={dIdx}
                className="space-y-8 scroll-mt-24"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    <span className="tabular-mono text-[#10b981]">{domain.number} / {t.domains.specTag}</span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400">
                      {t.domains.verifiedBadge}
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="mt-1.5">{getDomainIcon(domain.id)}</div>
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f4f5]">
                        {domain.title}
                      </h3>
                      <p className="font-mono text-xs text-violet-300 mt-1">{domain.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
                    {domain.overview}
                  </p>

                  {domain.id === "minecraft-architecture" && (
                    <div className="pt-2 lg:hidden">
                      <MagneticButton
                        variant="emerald"
                        onClick={() => setIsMinecraftModalOpen(true)}
                        className="w-full"
                        icon={<VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />}
                      >
                        {t.domains.openMinecraftModalMobile}
                      </MagneticButton>
                    </div>
                  )}
                </div>

                {/* Borderless Soft Hover Subfields */}
                <div className="space-y-6">
                  {domain.subfields.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-6 rounded-3xl bg-white/[0.025] hover:bg-white/[0.05] transition-colors space-y-4"
                    >
                      <div>
                        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#f4f4f5]">
                          {sub.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                          {sub.description}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {sub.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed">
                            <span className="text-[#10b981] select-none">✦</span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-[11px]">
                        {sub.specs.map((spec, spIdx) => (
                          <div key={spIdx} className="pl-3 bg-white/[0.03] py-2 px-3 rounded-2xl">
                            <span className="text-zinc-500 block text-[10px] uppercase">{spec.label}</span>
                            <span className="text-[#10b981] font-medium block truncate mt-0.5 tabular-mono">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Financial Terminal inside Domain 04 */}
                {domain.id === "financial-markets-telemetry" && (
                  <div className="pt-2">
                    <FinancialTerminal />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <MinecraftSpecModal
        isOpen={isMinecraftModalOpen}
        onClose={() => setIsMinecraftModalOpen(false)}
      />
    </section>
  );
}
