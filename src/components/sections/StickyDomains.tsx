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
    const onOpenMinecraftModal = () => {
      setIsMinecraftModalOpen(true);
    };
    window.addEventListener("open-minecraft-modal", onOpenMinecraftModal);
    return () => {
      window.removeEventListener("open-minecraft-modal", onOpenMinecraftModal);
    };
  }, []);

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
        return <VoxelClusterIcon className="w-5 h-5 text-sky-400" strokeWidth={1.5} />;
      case "ai-llm-automation":
        return <NeuralRouterIcon className="w-5 h-5 text-slate-200" strokeWidth={1.5} />;
      case "network-infrastructure-tkj":
        return <WireTunnelIcon className="w-5 h-5 text-sky-300" strokeWidth={1.5} />;
      case "financial-markets-telemetry":
        return <OrderflowIcon className="w-5 h-5 text-sky-400" strokeWidth={1.5} />;
      default:
        return <StackPlanesIcon className="w-5 h-5 text-slate-400" strokeWidth={1.5} />;
    }
  };

  const getDomainAura = (id: string) => {
    switch (id) {
      case "minecraft-architecture":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(56,189,248,0.14),transparent_62%)]";
      case "ai-llm-automation":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(203,213,225,0.12),transparent_62%)]";
      case "network-infrastructure-tkj":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(14,165,233,0.14),transparent_62%)]";
      case "financial-markets-telemetry":
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(125,211,252,0.12),transparent_62%)]";
      default:
        return "bg-[radial-gradient(circle_at_85%_15%,rgba(56,189,248,0.1),transparent_62%)]";
    }
  };

  return (
    <section id="domains" className="relative w-full py-24 px-6 sm:px-10 lg:px-16 border-b border-slate-200/[0.08] bg-[#07090d]">
      {/* Section Header */}
      <div className="pb-10 border-b border-slate-200/[0.08] mb-14">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-slate-500 mb-3">
          <span className="text-slate-300 font-semibold">02</span>
          <span className="text-slate-700">//</span>
          <span className="text-sky-400 tracking-wider">{t.domains.eyebrow}</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
          {t.domains.title}
        </h2>
        <p className="font-sans text-slate-400 text-sm sm:text-base max-w-2xl mt-2.5 leading-relaxed">
          {t.domains.description}
        </p>
      </div>

      {/* Split-Screen Full-Bleed Architectural Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
        {/* LEFT COLUMN: BORDERLESS MONUMENTAL STICKY FOCUS */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="sticky top-28 space-y-8 relative">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-10 blur-2xl opacity-85 transition-opacity duration-500 ${getDomainAura(currentDomain.id)}`}
            />

            <div className="relative z-10 space-y-7">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/[0.08] font-mono text-xs">
                <span className="text-slate-500 uppercase tracking-wider">{t.domains.activeFocus}</span>
                <span className="text-sky-400 font-semibold">{t.domains.domainCounter} {currentDomain.number} // 04</span>
              </div>

              {/* Monumental Translucent Index & Display Title */}
              <div>
                <div className="font-display text-8xl font-extrabold tracking-tighter text-slate-200/[0.06] leading-none select-none">
                  {currentDomain.number}
                </div>
                <div className="flex items-center space-x-3 -mt-4">
                  {getDomainIcon(currentDomain.id)}
                  <h3 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                    {currentDomain.title}
                  </h3>
                </div>
                <p className="font-mono text-xs text-slate-400 mt-2">
                  {currentDomain.subtitle}
                </p>
              </div>

              {/* Borderless Hairline Architecture Stack */}
              <div>
                <span className="font-mono text-[11px] text-slate-500 uppercase tracking-wider block mb-3">
                  {t.domains.topologyLabel}
                </span>
                <div className="divide-y divide-slate-200/[0.07] border-y border-slate-200/[0.07]">
                  {currentDomain.architecture.map((layer, lIdx) => (
                    <div
                      key={lIdx}
                      className="py-3 font-mono text-xs flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-slate-500 text-[10px] block uppercase tracking-wider">{layer.layer}</span>
                        <span className="text-slate-200 font-medium">{layer.technology}</span>
                      </div>
                      <span className="text-slate-400 text-[10px] text-right max-w-[170px] truncate">
                        {layer.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button for Domain 01: Minecraft Inspector */}
              {currentDomain.id === "minecraft-architecture" && (
                <MagneticButton
                  variant="cyan"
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

              {/* Minimal Hairline Quick Navigation */}
              <div className="pt-4 border-t border-slate-200/[0.08] flex justify-between items-center font-mono text-xs text-slate-500">
                <span>{t.domains.progression}</span>
                <div className="flex space-x-3">
                  {domains.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        domainRefs.current[idx]?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`pb-0.5 text-[11px] border-b transition-colors ${
                        activeDomainIndex === idx
                          ? "border-sky-400 text-sky-300 font-bold"
                          : "border-transparent text-slate-500 hover:text-slate-200"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BORDERLESS EDITORIAL CHAPTERS */}
        <div className="lg:col-span-7 space-y-20">
          {domains.map((domain, dIdx) => (
            <div
              key={domain.id}
              ref={(el) => {
                domainRefs.current[dIdx] = el;
              }}
              data-index={dIdx}
              className="space-y-8 scroll-mt-28"
            >
              {/* Open Domain Editorial Header */}
              <div className="pb-6 border-b border-slate-200/[0.08] space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                  <div className="flex items-center space-x-2">
                    <span className="text-sky-400 font-semibold">{domain.number}</span>
                    <span>/</span>
                    <span className="text-slate-400">{t.domains.specTag}</span>
                  </div>
                  <span className="text-sky-400 text-[11px]">{t.domains.verifiedBadge}</span>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="mt-1.5 flex-shrink-0">
                    {getDomainIcon(domain.id)}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100">
                      {domain.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-400 mt-1">{domain.subtitle}</p>
                  </div>
                </div>

                <p className="font-sans text-slate-400 text-sm sm:text-[15px] leading-relaxed">{domain.overview}</p>

                {/* Mobile Button for Minecraft Inspector */}
                {domain.id === "minecraft-architecture" && (
                  <div className="pt-2 lg:hidden">
                    <MagneticButton
                      variant="cyan"
                      onClick={() => setIsMinecraftModalOpen(true)}
                      className="w-full"
                      icon={<VoxelClusterIcon className="w-4 h-4" strokeWidth={1.5} />}
                    >
                      {t.domains.openMinecraftModalMobile}
                    </MagneticButton>
                  </div>
                )}
              </div>

              {/* Borderless Subfields Editorial Breakdown */}
              <div className="divide-y divide-slate-200/[0.08]">
                {domain.subfields.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    onPointerMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                      e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                    }}
                    className="ambient-wash py-7 px-4 -mx-4 space-y-4 overflow-hidden transition-colors"
                  >
                    <div className="relative z-10">
                      <h4 className="font-display text-xl font-bold text-slate-100 flex items-center space-x-2.5">
                        <ArrowEastIcon className="w-4 h-4 text-sky-400 flex-shrink-0" strokeWidth={1.5} />
                        <span>{sub.title}</span>
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">{sub.description}</p>
                    </div>

                    {/* Features list */}
                    <div className="relative z-10 space-y-2 pt-1">
                      {sub.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2.5 text-xs sm:text-[13px] font-sans text-slate-400 leading-relaxed">
                          <VerifiedMarkIcon className="w-3.5 h-3.5 text-sky-400/80 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Hairline Specifications Row */}
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200/[0.06] sm:divide-x divide-slate-200/[0.06] font-mono text-[11px]">
                      {sub.specs.map((spec, spIdx) => (
                        <div key={spIdx} className={spIdx > 0 ? "sm:pl-4 min-w-0" : "min-w-0"}>
                          <span className="text-slate-500 block text-[10px]">{spec.label}</span>
                          <span className="text-slate-200 font-medium block truncate mt-0.5">{spec.value}</span>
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
