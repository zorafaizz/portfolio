"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreatureMode } from "@/components/canvas/CreatureFollower";
import { PortfolioData, PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { LOCALE_OPTIONS, useLanguage } from "@/lib/i18n";
import { BrandMark } from "@/components/icons/BrandMark";
import {
  ReplayGlyphIcon,
  MenuBarsIcon,
  CloseCrossIcon,
  GlobeMeridianIcon,
  ChevronGlyphIcon,
} from "@/components/icons/CustomIcons";

interface NavbarProps {
  identity?: PortfolioData["identity"];
}

export function Navbar({ identity: customIdentity }: NavbarProps) {
  const identity = customIdentity || PORTFOLIO_DATA.identity;
  const { locale, setLocale, t } = useLanguage();
  const router = useRouter();

  const [creatureMode, setCreatureMode] = useState<CreatureMode>("dragon");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isTouch || reduced) {
        setCreatureMode("off");
      }
    }
  }, []);

  // Close language popover on outside click / Escape
  useEffect(() => {
    if (!langMenuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [langMenuOpen]);

  // Stealth keyboard shortcut: Ctrl + Shift + L -> /login
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "L" || e.key === "l")) {
        e.preventDefault();
        router.push("/login");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  const cycleCreatureMode = (targetMode: CreatureMode) => {
    setCreatureMode(targetMode);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent<CreatureMode>("creature-mode-change", {
          detail: targetMode,
        })
      );
    }
  };

  const triggerReplayIntro = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("replay-portfolio-intro"));
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio-scroll-to", { detail: `#${id}` }));
  };

  const currentLocaleObj = LOCALE_OPTIONS.find((o) => o.code === locale) || LOCALE_OPTIONS[0];

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none bg-[#101114]/95 backdrop-blur-md border-b border-[rgba(166,175,185,0.16)]">
      <nav className="pointer-events-auto max-w-[1440px] mx-auto w-full flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 h-16">
        {/* Left: Brand Mark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-[#DEDDD5] hover:opacity-85 transition-opacity shrink-0 cursor-pointer"
          aria-label="Back to top"
        >
          <BrandMark className="w-5 h-5 text-[#DEDDD5]" />
          <span className="font-sans font-bold tracking-[-0.02em] text-sm">
            {identity.shortName || "Faiz"}
          </span>
        </button>

        {/* Center: Editorial Section Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-sans text-[#A6AFB9]">
          {[
            { id: "manifesto", label: t.nav.manifesto },
            { id: "arsenal", label: t.nav.arsenal },
            { id: "domains", label: t.nav.domains },
            { id: "timeline", label: t.nav.timeline },
            { id: "cv", label: t.nav.cv },
            { id: "specs", label: t.nav.telemetry },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="editorial-link hover:text-[#DEDDD5] transition-colors py-1 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Link
            href="/review"
            className="editorial-link text-[#E04D55] hover:text-[#DEDDD5] font-mono text-[11px] transition-colors py-1"
          >
            /review
          </Link>
        </div>

        {/* Right: Creature Companion & Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Creature Companion Switcher */}
          <div className="hidden sm:flex items-center border border-[rgba(166,175,185,0.2)] bg-[#181A1F] p-0.5 font-mono text-[10px] tracking-wider">
            {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
              <button
                key={m}
                onClick={() => cycleCreatureMode(m)}
                className={`px-2 py-1 transition-colors cursor-pointer ${
                  creatureMode === m
                    ? "bg-[#C72E36] text-[#DEDDD5] font-medium"
                    : "text-[#A6AFB9] hover:text-[#DEDDD5]"
                }`}
                title={m === "dragon" ? "Mecha-Dragon IK" : m === "spider" ? "Cyber-Spider IK" : "Off"}
              >
                {m.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 border border-[rgba(166,175,185,0.2)] bg-[#181A1F] hover:border-[rgba(222,221,213,0.4)] text-[#DEDDD5] font-mono text-[10px] tracking-wider transition-colors cursor-pointer"
              title={t.nav.language}
              aria-expanded={langMenuOpen}
            >
              <GlobeMeridianIcon className="w-3 h-3 text-[#A6AFB9]" strokeWidth={1.5} />
              <span className="font-semibold">{currentLocaleObj.short}</span>
              <ChevronGlyphIcon className="w-2.5 h-2.5 text-[#A6AFB9]" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 border border-[rgba(166,175,185,0.22)] bg-[#101114]/95 backdrop-blur-md p-1 shadow-2xl z-50 space-y-0.5 overscroll-contain">
                {LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLocale(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-[11px] font-mono transition-colors cursor-pointer ${
                      locale === opt.code
                        ? "bg-[#DEDDD5] text-[#101114] font-semibold"
                        : "text-[#A6AFB9] hover:bg-[#26282D] hover:text-[#DEDDD5]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-[10px] opacity-65">{opt.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Replay Intro Button */}
          <button
            onClick={triggerReplayIntro}
            className="hidden md:flex items-center justify-center p-2 border border-[rgba(166,175,185,0.2)] bg-[#181A1F] hover:bg-[#DEDDD5] hover:text-[#101114] text-[#DEDDD5] transition-colors cursor-pointer"
            title={t.nav.replayIntroShort}
            aria-label={t.nav.replayIntroShort}
          >
            <ReplayGlyphIcon className="w-3 h-3" strokeWidth={1.5} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[40px] min-w-[40px] flex items-center justify-center border border-[rgba(166,175,185,0.22)] bg-[#181A1F] text-[#DEDDD5] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseCrossIcon className="w-4 h-4" /> : <MenuBarsIcon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden w-full border-b border-[rgba(166,175,185,0.2)] bg-[#101114]/95 backdrop-blur-md px-5 py-5 shadow-2xl space-y-4 overscroll-contain">
          <div className="grid grid-cols-2 gap-2 font-sans text-xs">
            {[
              { id: "manifesto", label: t.nav.manifesto },
              { id: "arsenal", label: t.nav.arsenal },
              { id: "domains", label: t.nav.domains },
              { id: "timeline", label: t.nav.timeline },
              { id: "cv", label: t.nav.cv },
              { id: "specs", label: t.nav.telemetry },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left min-h-[44px] px-3 py-2.5 border border-[rgba(166,175,185,0.16)] text-[#DEDDD5] hover:border-[#C72E36] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <Link
            href="/review"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full min-h-[44px] px-3 py-2.5 border border-[#C72E36]/60 text-[#E04D55] font-mono text-xs text-center"
          >
            /review — Visual Review Hub
          </Link>

          <div className="flex items-center justify-between pt-3 border-t border-[rgba(166,175,185,0.14)] font-mono text-[10px]">
            <span className="text-[#A6AFB9] uppercase tracking-widest">COMPANION</span>
            <div className="flex gap-1">
              {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => cycleCreatureMode(m)}
                  className={`min-h-[36px] px-3 py-1 border cursor-pointer ${
                    creatureMode === m
                      ? "border-[#C72E36] bg-[#C72E36] text-[#DEDDD5] font-semibold"
                      : "border-[rgba(166,175,185,0.2)] text-[#A6AFB9]"
                  }`}
                >
                  {m.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              triggerReplayIntro();
            }}
            className="w-full min-h-[44px] flex items-center justify-center gap-2 px-3 py-2.5 bg-[#DEDDD5] text-[#101114] font-mono text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <ReplayGlyphIcon className="w-3 h-3" strokeWidth={1.5} />
            <span>{t.nav.replayIntroShort}</span>
          </button>
        </div>
      )}
    </header>
  );
}
