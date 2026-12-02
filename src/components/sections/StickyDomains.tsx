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
        return <VoxelClusterIcon className="w-5 h-5 text-[#E04D55]" strokeWidth={1.5} />;
      case "ai-llm-automation":
        return <NeuralRouterIcon className="w-5 h-5 text-[#E04D55]" strokeWidth={1.5} />;
      case "network-infrastructure-tkj":
        return <WireTunnelIcon className="w-5 h-5 text-[#E04D55]" strokeWidth={1.5} />;
      case "financial-markets-telemetry":
        return <OrderflowIcon className="w-5 h-5 text-[#E04D55]" strokeWidth={1.5} />;
      default:
        return <StackPlanesIcon className="w-5 h-5 text-[#A6AFB9]" strokeWidth={1.5} />;
    }
  };

  return (
    <section
      id="domains"
      className="relative w-full bg-[#16181D] text-[#DEDDD5] border-y border-[rgba(166,175,185,0.16)]"
    >
      <div className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 gap-6 border-b border-[rgba(166,175,185,0.16)]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E04D55] block mb-2.5">
              02 // {t.domains.eyebrow}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#DEDDD5] leading-[1.05]">
              {t.domains.title}
            </h2>
          </div>

          <p className="text-[#A6AFB9] text-sm sm:text-base max-w-md leading-relaxed font-sans">
            {t.domains.description}
          </p>
        </div>

        {/* Open Editorial Split-Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
          {/* LEFT COLUMN: STICKY MONUMENTAL FOCUS */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6AFB9]">
                  <span>{t.domains.activeFocus}</span>
                  <span className="text-[#E04D55] tabular-mono">{currentDomain.number} / 04</span>
                </div>

                <div>
                  <div className="font-sans text-7xl font-bold tracking-[-0.04em] text-[#C72E36] tabular-mono select-none leading-none">
                    {currentDomain.number}
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    {getDomainIcon(currentDomain.id)}
                    <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#DEDDD5]">
                      {currentDomain.title}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-[#A6AFB9] mt-1.5">
                    {currentDomain.subtitle}
                  </p>
                </div>

                {/* Open Hairline Architecture Topology */}
                <div className="pt-6 border-t border-[rgba(166,175,185,0.16)] space-y-3">
                  <span className="font-mono text-[10px] text-[#A6AFB9] uppercase tracking-[0.22em] block">
                    {t.domains.topologyLabel}
                  </span>
                  <div className="divide-y divide-[rgba(166,175,185,0.12)]">
                    {currentDomain.architecture.map((arch, idx) => (
                      <div key={idx} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                        <div>
                          <span className="text-[#A6AFB9] font-mono text-[10px] uppercase block">
                            {arch.layer}
                          </span>
                          <span className="text-[#DEDDD5] font-medium">{arch.technology}</span>
                        </div>
                        <span className="text-[#A6AFB9] font-mono text-[10px] text-right max-w-[190px] truncate">
                          {arch.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {currentDomain.id === "minecraft-architecture" && (
                  <button
                    onClick={() => setIsMinecraftModalOpen(true)}
                    className="w-full min-h-[48px] py-3.5 px-5 bg-[#DEDDD5] hover:bg-[#C72E36] text-[#101114] hover:text-[#DEDDD5] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />
                    <span>{t.domains.openMinecraftModal}</span>
                    <ExternalArrowIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              {/* Minimal Index Switcher */}
              <div className="pt-4 border-t border-[rgba(166,175,185,0.14)] flex justify-between items-center font-mono text-[11px] text-[#A6AFB9]">
                <span className="uppercase tracking-widest">{t.domains.progression}</span>
                <div className="flex gap-1.5">
                  {domains.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        domainRefs.current[idx]?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`w-8 h-8 flex items-center justify-center text-[10px] border transition-colors cursor-pointer ${
                        activeDomainIndex === idx
                          ? "border-[#C72E36] bg-[#C72E36] text-[#DEDDD5] font-bold"
                          : "border-[rgba(166,175,185,0.22)] text-[#A6AFB9] hover:text-[#DEDDD5]"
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
          <div className="lg:col-span-7 space-y-16">
            {domains.map((domain, dIdx) => (
              <div
                key={domain.id}
                ref={(el) => {
                  domainRefs.current[dIdx] = el;
                }}
                data-index={dIdx}
                className="space-y-6 scroll-mt-24 pt-8 border-t border-[rgba(166,175,185,0.16)] first:border-t-0 first:pt-0"
              >
                {/* Domain Header */}
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6AFB9]">
                    <span className="tabular-mono">{domain.number} / {t.domains.specTag}</span>
                    <span className="text-[#E04D55]">{t.domains.verifiedBadge}</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="mt-1">{getDomainIcon(domain.id)}</div>
                    <div>
                      <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#DEDDD5]">
                        {domain.title}
                      </h3>
                      <p className="font-mono text-xs text-[#A6AFB9] mt-1">{domain.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-[#DEDDD5]/85 text-sm sm:text-base leading-relaxed font-sans">
                    {domain.overview}
                  </p>

                  {domain.id === "minecraft-architecture" && (
                    <div className="pt-2 lg:hidden">
                      <button
                        onClick={() => setIsMinecraftModalOpen(true)}
                        className="w-full min-h-[48px] py-3 px-4 bg-[#DEDDD5] text-[#101114] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />
                        <span>{t.domains.openMinecraftModalMobile}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Open Hairline Subfields */}
                <div className="divide-y divide-[rgba(166,175,185,0.14)]">
                  {domain.subfields.map((sub, sIdx) => (
                    <div key={sIdx} className="py-5 space-y-3.5">
                      <div>
                        <h4 className="font-sans text-lg sm:text-xl font-bold text-[#DEDDD5]">
                          {sub.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#A6AFB9] mt-1 leading-relaxed">
                          {sub.description}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {sub.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#A6AFB9] leading-relaxed">
                            <span className="text-[#C72E36] select-none">—</span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-[11px]">
                        {sub.specs.map((spec, spIdx) => (
                          <div key={spIdx} className="border-l border-[rgba(166,175,185,0.22)] pl-3">
                            <span className="text-[#A6AFB9] block text-[10px] uppercase">{spec.label}</span>
                            <span className="text-[#DEDDD5] font-medium block truncate mt-0.5 tabular-mono">{spec.value}</span>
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
      </div>

      {/* Minecraft Full-Config Inspector Modal */}
      <MinecraftSpecModal
        isOpen={isMinecraftModalOpen}
        onClose={() => setIsMinecraftModalOpen(false)}
      />
    </section>
  );
}
