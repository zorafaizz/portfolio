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
import { KineticPortalTransition } from "@/components/motion/KineticPortalTransition";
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
        className="relative min-h-screen bg-[#09090b] text-[#f4f4f5] selection:bg-[#10b981] selection:text-[#09090b] overflow-x-clip"
        style={{ "--cms-accent": assets.accentColor } as React.CSSProperties}
      >
        <div className="film-grain" aria-hidden="true" />
        <AnimeIntroPreloader identity={data.identity} />
        <Navbar identity={data.identity} />
        <CreatureFollower />

        {/* 00. Full-Bleed Depth-Layered Hero + Fluid X-Ray Playground */}
        <LandoRevealHero identity={data.identity} assets={assets} />

        {/* Full-Bleed Velocity Ribbon Portal */}
        <KineticPortalTransition variant="velocity-ribbon" items={data.marqueeItems} />

        {/* 01. Expressive Kinetic Manifesto */}
        <KineticManifesto
          paragraphs={data.manifestoParagraphs}
          highlightKeywords={data.highlightKeywords}
        />

        {/* Full-Screen Iris Portal */}
        <KineticPortalTransition variant="iris-portal" labelLeft="ARSENAL" />

        {/* 02. Borderless Single-WebGL 3D Turntable Stage */}
        <TechArsenalSection technologies={data.technologies} />

        {/* Full-Bleed Opposite Split Slash Transition */}
        <KineticPortalTransition variant="split-slash" labelLeft="CORE" labelRight="SYSTEMS" />

        {/* 03. Borderless Sticky Domains + Live Tools */}
        <StickyDomains domains={data.domains} />

        {/* 04. Luminous Gradient Beam Timeline */}
        <EngineeringTimeline timeline={data.timeline} />

        {/* 05. Kinetic CV & Credential Dossier */}
        <InteractiveCVSection customCv={data.cv} />

        {/* 06. Monumental Cartoonish Signature Footer */}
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
