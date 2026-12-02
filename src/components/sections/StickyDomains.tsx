"use client";

import React, { useState, useEffect, useRef } from "react";
import { PORTFOLIO_DATA, DomainItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { MinecraftSpecModal } from "@/components/sections/MinecraftSpecModal";
import { FinancialTerminal } from "@/components/sections/FinancialTerminal";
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
        return <VoxelClusterIcon className="w-5 h-5 text-[#f3f2ee]" strokeWidth={1.5} />;
      case "ai-llm-automation":
        return <NeuralRouterIcon className="w-5 h-5 text-[#f3f2ee]" strokeWidth={1.5} />;
      case "network-infrastructure-tkj":
        return <WireTunnelIcon className="w-5 h-5 text-[#f3f2ee]" strokeWidth={1.5} />;
      case "financial-markets-telemetry":
        return <OrderflowIcon className="w-5 h-5 text-[#f3f2ee]" strokeWidth={1.5} />;
      default:
        return <StackPlanesIcon className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />;
    }
  };

  return (
    <section id="domains" className="relative w-full py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-14 gap-6 border-b border-white/[0.09]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500 block mb-3">
            02 — {t.domains.eyebrow}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-[#f3f2ee] uppercase leading-[0.94]">
            {t.domains.title}
          </h2>
        </div>

        <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
          {t.domains.description}
        </p>
      </div>

      {/* Open Editorial Split-Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
        {/* LEFT COLUMN: STICKY MONUMENTAL FOCUS */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="sticky top-28 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                <span>{t.domains.activeFocus}</span>
                <span className="text-[#f3f2ee]">{currentDomain.number} / 04</span>
              </div>

              <div>
                <div className="font-display text-8xl font-extrabold tracking-tighter text-stroke-bone select-none leading-none">
                  {currentDomain.number}
                </div>
                <div className="flex items-center gap-3 mt-4">
                  {getDomainIcon(currentDomain.id)}
                  <h3 className="font-display text-3xl font-bold tracking-tight text-[#f3f2ee]">
                    {currentDomain.title}
                  </h3>
                </div>
                <p className="font-mono text-xs text-zinc-400 mt-1.5">
                  {currentDomain.subtitle}
                </p>
              </div>

              {/* Open Hairline Architecture Topology */}
              <div className="pt-6 border-t border-white/[0.09] space-y-3">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.24em] block">
                  {t.domains.topologyLabel}
                </span>
                <div className="divide-y divide-white/[0.06]">
                  {currentDomain.architecture.map((arch, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] uppercase block">
                          {arch.layer}
                        </span>
                        <span className="text-[#f3f2ee] font-medium">{arch.technology}</span>
                      </div>
                      <span className="text-zinc-500 font-mono text-[10px] text-right max-w-[190px] truncate">
                        {arch.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {currentDomain.id === "minecraft-architecture" && (
                <button
                  onClick={() => setIsMinecraftModalOpen(true)}
                  className="w-full py-3.5 px-5 bg-[#f3f2ee] hover:bg-white text-[#050506] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t.domains.openMinecraftModal}</span>
                  <ExternalArrowIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>

            {/* Minimal Index Switcher */}
            <div className="pt-4 border-t border-white/[0.08] flex justify-between items-center font-mono text-[11px] text-zinc-500">
              <span className="uppercase tracking-widest">{t.domains.progression}</span>
              <div className="flex gap-1.5">
                {domains.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      domainRefs.current[idx]?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-7 h-7 flex items-center justify-center text-[10px] border transition-colors ${
                      activeDomainIndex === idx
                        ? "border-[#f3f2ee] bg-[#f3f2ee] text-[#050506] font-bold"
                        : "border-white/[0.1] text-zinc-400 hover:text-[#f3f2ee]"
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: OPEN EDITORIAL DOMAIN FLOW */}
        <div className="lg:col-span-7 space-y-20">
          {domains.map((domain, dIdx) => (
            <div
              key={domain.id}
              ref={(el) => {
                domainRefs.current[dIdx] = el;
              }}
              data-index={dIdx}
              className="space-y-8 scroll-mt-28 pt-8 border-t border-white/[0.09] first:border-t-0 first:pt-0"
            >
              {/* Domain Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  <span>{domain.number} / {t.domains.specTag}</span>
                  <span className="text-zinc-300">{t.domains.verifiedBadge}</span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-1">{getDomainIcon(domain.id)}</div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f3f2ee]">
                      {domain.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-400 mt-1">{domain.subtitle}</p>
                  </div>
                </div>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
                  {domain.overview}
                </p>

                {domain.id === "minecraft-architecture" && (
                  <div className="pt-2 lg:hidden">
                    <button
                      onClick={() => setIsMinecraftModalOpen(true)}
                      className="w-full py-3 px-4 bg-[#f3f2ee] text-[#050506] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />
                      <span>{t.domains.openMinecraftModalMobile}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Open Hairline Subfields */}
              <div className="divide-y divide-white/[0.08]">
                {domain.subfields.map((sub, sIdx) => (
                  <div key={sIdx} className="py-6 space-y-4">
                    <div>
                      <h4 className="font-display text-lg sm:text-xl font-bold text-[#f3f2ee]">
                        {sub.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      {sub.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed">
                          <span className="text-zinc-600 select-none">—</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-[11px]">
                      {sub.specs.map((spec, spIdx) => (
                        <div key={spIdx} className="border-l border-white/[0.12] pl-3">
                          <span className="text-zinc-500 block text-[10px] uppercase">{spec.label}</span>
                          <span className="text-[#f3f2ee] font-medium block truncate mt-0.5">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Widget Injection for Domain 04: Financial Terminal */}
              {domain.id === "financial-markets-telemetry" && (
                <div className="pt-2">
                  <FinancialTerminal />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Minecraft Full-Config Inspector Modal */}
      <MinecraftSpecModal
        isOpen={isMinecraftModalOpen}
        onClose={() => setIsMinecraftModalOpen(false)}
      />
    </section>
  );
}
