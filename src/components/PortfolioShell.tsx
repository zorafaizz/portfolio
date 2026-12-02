"use client";

import React, { useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioData } from "@/lib/portfolio-data";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { localizePortfolioData } from "@/lib/i18n-data";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgressBeam } from "@/components/motion/ScrollProgressBeam";
import { AnimeIntroPreloader } from "@/components/motion/AnimeIntroPreloader";
import { Navbar } from "@/components/sections/Navbar";
import { CommandPalette } from "@/components/motion/CommandPalette";
import { CreatureFollower } from "@/components/canvas/CreatureFollower";
import { LandoRevealHero } from "@/components/canvas/LandoRevealHero";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { KineticManifesto } from "@/components/sections/KineticManifesto";
import { KineticChapterDivider } from "@/components/motion/KineticChapterDivider";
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
      <ScrollProgressBeam />
      <main
        className="relative min-h-screen bg-[#07090d] text-[#f1f5f9] selection:bg-sky-500/25 selection:text-slate-100 overflow-x-clip"
        style={{ "--cms-accent": assets.accentColor } as React.CSSProperties}
      >
        <AnimeIntroPreloader identity={data.identity} />
        <Navbar identity={data.identity} />
        <CommandPalette />
        <CreatureFollower />
        <LandoRevealHero identity={data.identity} assets={assets} />
        <VelocityMarquee items={data.marqueeItems} />
        <KineticManifesto
          paragraphs={data.manifestoParagraphs}
          highlightKeywords={data.highlightKeywords}
        />
        <KineticChapterDivider chapterKey="arsenal" chapters={data.chapters} />
        <TechArsenalSection technologies={data.technologies} />
        <KineticChapterDivider chapterKey="domains" chapters={data.chapters} />
        <StickyDomains domains={data.domains} />
        <KineticChapterDivider chapterKey="timeline" chapters={data.chapters} />
        <EngineeringTimeline timeline={data.timeline} />
        <KineticChapterDivider chapterKey="cv" chapters={data.chapters} />
        <InteractiveCVSection customCv={data.cv} />
        <KineticChapterDivider chapterKey="specs" chapters={data.chapters} />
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
