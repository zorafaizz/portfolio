"use client";

import React, { useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioData } from "@/lib/portfolio-data";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { localizePortfolioData } from "@/lib/i18n-data";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { AnimeIntroPreloader } from "@/components/motion/AnimeIntroPreloader";
import { Navbar } from "@/components/sections/Navbar";
import { CreatureFollower } from "@/components/canvas/CreatureFollower";
import { LandoRevealHero } from "@/components/canvas/LandoRevealHero";
import { KineticManifesto } from "@/components/sections/KineticManifesto";
import { TechArsenalSection } from "@/components/sections/TechArsenalSection";
import { StickyDomains } from "@/components/sections/StickyDomains";
import { EngineeringTimeline } from "@/components/sections/EngineeringTimeline";
import { InteractiveCVSection } from "@/components/sections/InteractiveCVSection";
import { Footer } from "@/components/sections/Footer";

interface PortfolioShellProps {
  baseData: PortfolioData;
  assets: {
    heroBg: string;
    xRayPortrait: string;
    cvPhoto: string;
    accentColor: string;
  };
}

function PortfolioContent({ baseData, assets }: PortfolioShellProps) {
  const { locale } = useLanguage();
  const data = useMemo(() => localizePortfolioData(baseData, locale), [baseData, locale]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const id = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [locale]);

  return (
    <SmoothScroll>
      <main
        className="relative min-h-screen bg-[#101114] text-[#DEDDD5] selection:bg-[#DEDDD5] selection:text-[#101114] overflow-x-clip"
        style={{ "--cms-accent": assets.accentColor } as React.CSSProperties}
      >
        <div className="film-grain" aria-hidden="true" />
        <AnimeIntroPreloader identity={data.identity} />
        <Navbar identity={data.identity} />
        <CreatureFollower />
        {/* 00. Direction C: Chiaroscuro Stage Hero */}
        <LandoRevealHero identity={data.identity} assets={assets} />
        {/* 01. Direction A Spread: Warm Bone Manifesto */}
        <KineticManifesto
          paragraphs={data.manifestoParagraphs}
          highlightKeywords={data.highlightKeywords}
        />
        {/* 02. Graphite Turntable: Consolidated Single-WebGL Tech Arsenal */}
        <TechArsenalSection technologies={data.technologies} />
        {/* 03. Gunmetal Architecture Split: Sticky Domains + Live Tools */}
        <StickyDomains domains={data.domains} />
        {/* 04. Warm Bone Ledger: Engineering Timeline */}
        <EngineeringTimeline timeline={data.timeline} />
        {/* 05. Graphite Dossier: Interactive CV & Print */}
        <InteractiveCVSection customCv={data.cv} />
        {/* 06. Understated Telemetry Closing Footer */}
        <Footer data={data} />
      </main>
    </SmoothScroll>
  );
}

export function PortfolioShell({ baseData, assets }: PortfolioShellProps) {
  return (
    <LanguageProvider>
      <PortfolioContent baseData={baseData} assets={assets} />
    </LanguageProvider>
  );
}
