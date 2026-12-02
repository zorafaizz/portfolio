"use client";

import React, { useState, useEffect, useRef } from "react";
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
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentLocaleObj = LOCALE_OPTIONS.find((o) => o.code === locale) || LOCALE_OPTIONS[0];

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none bg-gradient-to-b from-[#050506]/90 via-[#050506]/55 to-transparent backdrop-blur-[6px]">
      <nav className="pointer-events-auto max-w-7xl mx-auto w-full flex items-center justify-between gap-4 px-5 sm:px-8 h-16">
        {/* Left: Brand Mark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-[#f3f2ee] hover:opacity-80 transition-opacity shrink-0"
          aria-label="Back to top"
        >
          <BrandMark className="w-5 h-5 text-[#f3f2ee]" />
          <span className="font-display font-bold tracking-tight text-sm uppercase">
            {identity.shortName || "FAIZ"}
          </span>
        </button>

        {/* Center: Editorial Section Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] font-sans uppercase tracking-[0.22em] text-zinc-400">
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
              className="editorial-link hover:text-[#f3f2ee] transition-colors py-1"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right: Minimal Monochrome Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Creature Companion Switcher */}
          <div className="hidden sm:flex items-center border border-white/[0.1] bg-[#050506]/60 p-0.5 font-mono text-[10px] tracking-wider">
            {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
              <button
                key={m}
                onClick={() => cycleCreatureMode(m)}
                className={`px-2 py-1 transition-colors ${
                  creatureMode === m
                    ? "bg-[#f3f2ee] text-[#050506] font-semibold"
                    : "text-zinc-400 hover:text-[#f3f2ee]"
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
              className="flex items-center gap-1.5 px-2.5 py-1.5 border border-white/[0.1] bg-[#050506]/60 hover:border-white/[0.25] text-zinc-200 font-mono text-[10px] tracking-wider transition-colors"
              title={t.nav.language}
              aria-expanded={langMenuOpen}
            >
              <GlobeMeridianIcon className="w-3 h-3 text-zinc-300" strokeWidth={1.5} />
              <span className="font-semibold">{currentLocaleObj.short}</span>
              <ChevronGlyphIcon className="w-2.5 h-2.5 text-zinc-400" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 border border-white/[0.12] bg-[#050506]/95 backdrop-blur-md p-1 shadow-2xl z-50 space-y-0.5 overscroll-contain">
                {LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLocale(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-mono transition-colors ${
                      locale === opt.code
                        ? "bg-[#f3f2ee] text-[#050506] font-semibold"
                        : "text-zinc-300 hover:bg-white/[0.06] hover:text-[#f3f2ee]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-[10px] opacity-60">{opt.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Replay Intro Button */}
          <button
            onClick={triggerReplayIntro}
            className="hidden md:flex items-center justify-center p-1.5 border border-white/[0.1] bg-[#050506]/60 hover:border-white/[0.3] hover:bg-[#f3f2ee] hover:text-[#050506] text-zinc-300 transition-colors"
            title={t.nav.replayIntroShort}
            aria-label={t.nav.replayIntroShort}
          >
            <ReplayGlyphIcon className="w-3 h-3" strokeWidth={1.5} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 border border-white/[0.12] bg-[#050506]/80 text-[#f3f2ee] transition-colors"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseCrossIcon className="w-4 h-4" /> : <MenuBarsIcon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden w-full border-y border-white/[0.1] bg-[#050506]/95 backdrop-blur-md px-5 py-5 shadow-2xl space-y-4 overscroll-contain">
          <div className="grid grid-cols-2 gap-2 font-sans text-xs uppercase tracking-[0.18em]">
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
                className="text-left px-3 py-2.5 border border-white/[0.08] text-zinc-300 hover:text-[#f3f2ee] hover:border-white/[0.25] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-white/[0.08] font-mono text-[10px]">
            <span className="text-zinc-500 uppercase tracking-widest">COMPANION</span>
            <div className="flex gap-1">
              {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => cycleCreatureMode(m)}
                  className={`px-2.5 py-1 border ${
                    creatureMode === m
                      ? "border-[#f3f2ee] bg-[#f3f2ee] text-[#050506] font-semibold"
                      : "border-white/[0.1] text-zinc-400"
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
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-[#f3f2ee] text-[#050506] font-mono text-xs font-semibold uppercase tracking-wider"
          >
            <ReplayGlyphIcon className="w-3 h-3" strokeWidth={1.5} />
            <span>{t.nav.replayIntroShort}</span>
          </button>
        </div>
      )}
    </header>
  );
}
