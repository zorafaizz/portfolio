import React from "react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { AnimeIntroPreloader } from "@/components/motion/AnimeIntroPreloader";
import { Navbar } from "@/components/sections/Navbar";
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

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-[#09090b] text-[#f4f4f5] selection:bg-zinc-800 selection:text-zinc-100 overflow-x-hidden">
        {/* 5-Second Anime / Mecha Tactical Intro Preloader */}
        <AnimeIntroPreloader />

        {/* Floating Telemetry Navbar with Creature & Intro Switcher */}
        <Navbar />

        {/* Procedural Canvas Overlay: Mecha-Leviathan (5-Finger Wings, 45 Segments) & Cyber-Spider */}
        <CreatureFollower />

        {/* Hero Section: Interactive Dual-Layer X-Ray Telemetry */}
        <LandoRevealHero />

        {/* Dynamic Velocity-Skew Marquee Band */}
        <VelocityMarquee />

        {/* Section 00: Scroll-Pinned 3D Kinetic Manifesto */}
        <KineticManifesto />

        {/* Chapter Transition 01: System Runtimes */}
        <KineticChapterDivider chapterKey="arsenal" />

        {/* Section 01: 3D Tech Arsenal (Three.js WebGL + 3D Tilt Cards) */}
        <TechArsenalSection />

        {/* Chapter Transition 02: Specialized Domains */}
        <KineticChapterDivider chapterKey="domains" />

        {/* Section 02: Pinned Sticky Architecture Split-Screen (4 Domains + Tools) */}
        <StickyDomains />

        {/* Chapter Transition 03: Architectural Timeline */}
        <KineticChapterDivider chapterKey="timeline" />

        {/* Section 03: Engineering Timeline & Lab Milestones */}
        <EngineeringTimeline />

        {/* Chapter Transition 04: Verified Curriculum Vitae */}
        <KineticChapterDivider chapterKey="cv" />

        {/* Section 04: Scrollytelling Interactive CV & Multi-Template Generator */}
        <InteractiveCVSection />

        {/* Chapter Transition 05: Specifications & Telemetry */}
        <KineticChapterDivider chapterKey="specs" />

        {/* Section 05: Comprehensive System Spec Footer */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
