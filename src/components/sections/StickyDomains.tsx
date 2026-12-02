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
  VerifiedMarkIcon,
  ArrowEastIcon,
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
        return <VoxelClusterIcon className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />;
      case "ai-llm-automation":
        return <NeuralRouterIcon className="w-5 h-5 text-amber-400" strokeWidth={1.5} />;
      case "network-infrastructure-tkj":
        return <WireTunnelIcon className="w-5 h-5 text-zinc-200" strokeWidth={1.5} />;
      case "financial-markets-telemetry":
        return <OrderflowIcon className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />;
      default:
        return <StackPlanesIcon className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />;
    }
  };

  const getDomainAura = (id: string) => {
    switch (id) {
      case "minecraft-architecture":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.16),transparent_62%)]";
      case "ai-llm-automation":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(139,92,246,0.16),transparent_62%)]";
      case "network-infrastructure-tkj":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(52,211,153,0.15),transparent_62%)]";
      case "financial-markets-telemetry":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(245,158,11,0.15),transparent_62%)]";
      default:
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.12),transparent_62%)]";
    }
  };

  return (
    <section id="domains" className="relative w-full py-20 px-6 max-w-7xl mx-auto border-b border-white/[0.08]">
      {/* Section Header */}
      <div className="pb-8 border-b border-white/[0.06] mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-2">
          <span className="text-zinc-300 font-semibold">02</span>
          <span className="text-zinc-600">//</span>
          <span className="text-emerald-400">{t.domains.eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          {t.domains.title}
        </h2>
        <p className="text-zinc-400 text-sm max-w-xl mt-2 leading-relaxed">
          {t.domains.description}
        </p>
      </div>

      {/* Split-Screen Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        {/* LEFT COLUMN: PINNED STICKY STATUS & TOPOLOGY */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="sticky top-28 space-y-6">
            {/* Domain Telemetry Badge */}
            <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c0c0e] p-6 shadow-xl space-y-6">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${getDomainAura(currentDomain.id)}`}
              />
              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/[0.06] font-mono text-xs">
                <span className="text-zinc-500">{t.domains.activeFocus}</span>
                <span className="text-emerald-400 font-medium">{t.domains.domainCounter} {currentDomain.number} // 04</span>
              </div>

              {/* Huge Number & Title */}
              <div className="relative z-10">
                <div className="font-mono text-6xl font-bold tracking-tighter text-zinc-800 select-none">
                  {currentDomain.number}
                </div>
                <div className="flex items-center space-x-3 mt-2">
                  {getDomainIcon(currentDomain.id)}
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {currentDomain.title}
                  </h3>
                </div>
                <p className="font-mono text-xs text-zinc-400 mt-1">
                  {currentDomain.subtitle}
                </p>
              </div>

              {/* Architecture Layer Stack */}
              <div>
                <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider block mb-3">
                  {t.domains.topologyLabel}
                </span>
                <div className="space-y-2">
                  {currentDomain.architecture.map((layer, lIdx) => (
                    <div
                      key={lIdx}
                      className="p-2.5 rounded border border-white/[0.06] bg-zinc-900/60 font-mono text-xs flex items-center justify-between"
                    >
                      <div>
                        <span className="text-zinc-400 text-[10px] block">{layer.layer}</span>
                        <span className="text-zinc-200 font-medium">{layer.technology}</span>
                      </div>
                      <span className="text-zinc-500 text-[10px] text-right max-w-[140px] truncate">
                        {layer.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons for Specific Domains */}
              {currentDomain.id === "minecraft-architecture" && (
                <MagneticButton
                  variant="emerald"
                  onClick={() => setIsMinecraftModalOpen(true)}
                  className="w-full py-3"
                  icon={<VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />}
                >
                  <span className="inline-flex items-center gap-2">
                    <span>{t.domains.openMinecraftModal}</span>
                    <ExternalArrowIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                </MagneticButton>
              )}
            </div>

            {/* Quick Navigation Indicators */}
            <div className="flex justify-between items-center px-4 py-3 rounded-lg border border-white/[0.06] bg-zinc-950/60 font-mono text-xs text-zinc-500">
              <span>{t.domains.progression}</span>
              <div className="flex space-x-2">
                {domains.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      domainRefs.current[idx]?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-6 h-6 rounded flex items-center justify-center text-[10px] transition-colors ${
                      activeDomainIndex === idx
                        ? "bg-zinc-100 text-zinc-950 font-bold"
                        : "bg-zinc-900 text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SCROLLING IN-DEPTH DOMAIN DETAILS */}
        <div className="lg:col-span-7 space-y-16">
          {domains.map((domain, dIdx) => (
            <div
              key={domain.id}
              ref={(el) => {
                domainRefs.current[dIdx] = el;
              }}
              data-index={dIdx}
              className="space-y-8 scroll-mt-28"
            >
              {/* Domain Header Card */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0e0e11] p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-zinc-500 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center space-x-2">
                    <span className="text-zinc-300 font-semibold">{domain.number}</span>
                    <span>/</span>
                    <span className="text-zinc-400">{t.domains.specTag}</span>
                  </div>
                  <span className="text-emerald-400 text-[11px]">{t.domains.verifiedBadge}</span>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded bg-zinc-900 border border-white/[0.08] mt-1">
                    {getDomainIcon(domain.id)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-zinc-100">
                      {domain.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-400 mt-0.5">{domain.subtitle}</p>
                  </div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">{domain.overview}</p>

                {/* Mobile Button for Minecraft Inspector */}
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

              {/* Subfields Breakdown */}
              <div className="space-y-6">
                {domain.subfields.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    onPointerMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                      e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                    }}
                    className="spotlight-card rounded-lg border border-white/[0.06] bg-[#111113] p-5 space-y-4 hover:border-emerald-500/30 transition-colors overflow-hidden"
                  >
                    <div className="relative z-10">
                      <h4 className="font-display text-lg font-medium text-zinc-100 flex items-center space-x-2">
                        <ArrowEastIcon className="w-4 h-4 text-emerald-400 flex-shrink-0" strokeWidth={1.5} />
                        <span>{sub.title}</span>
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{sub.description}</p>
                    </div>

                    {/* Features list */}
                    <div className="space-y-1.5 pt-2">
                      {sub.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed">
                          <VerifiedMarkIcon className="w-3.5 h-3.5 text-zinc-500 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Specifications table */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-white/[0.06] font-mono text-[11px]">
                      {sub.specs.map((spec, spIdx) => (
                        <div key={spIdx} className="p-2 rounded bg-zinc-950/60 border border-white/[0.04]">
                          <span className="text-zinc-500 block text-[10px]">{spec.label}</span>
                          <span className="text-zinc-200 font-medium block truncate">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Widget Injection for Domain 04: Financial Terminal */}
              {domain.id === "financial-markets-telemetry" && (
                <div className="pt-4">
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
