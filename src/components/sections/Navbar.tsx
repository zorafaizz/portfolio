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
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none bg-gradient-to-b from-[#09090b]/95 via-[#09090b]/75 to-transparent backdrop-blur-md">
      <nav className="pointer-events-auto max-w-[1440px] mx-auto w-full flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 h-16">
        {/* Left: Brand Mark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-[#f4f4f5] hover:opacity-85 transition-opacity shrink-0 cursor-pointer"
          aria-label="Back to top"
        >
          <BrandMark className="w-5 h-5 text-[#f4f4f5]" />
          <span className="font-display font-bold tracking-tight text-base">
            {identity.shortName || "Faiz"}
          </span>
        </button>

        {/* Center: Editorial Section Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-display font-semibold tracking-wide text-zinc-400">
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
              className="editorial-link hover:text-[#10b981] transition-colors py-1 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Link
            href="/review"
            className="editorial-link text-violet-400 hover:text-white font-mono text-[11px] transition-colors py-1"
          >
            /review
          </Link>
        </div>

        {/* Right: Creature Companion & Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Creature Companion Switcher */}
          <div className="hidden sm:flex items-center rounded-full bg-white/[0.06] backdrop-blur-md p-0.5 font-mono text-[10px] tracking-wider">
            {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
              <button
                key={m}
                onClick={() => cycleCreatureMode(m)}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  creatureMode === m
                    ? "bg-[#10b981] text-[#09090b] font-bold"
                    : "text-zinc-300 hover:text-white"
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
              className="flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#f4f4f5] font-mono text-[10px] tracking-wider transition-colors cursor-pointer"
              title={t.nav.language}
              aria-expanded={langMenuOpen}
            >
              <GlobeMeridianIcon className="w-3 h-3 text-[#10b981]" strokeWidth={1.5} />
              <span className="font-semibold">{currentLocaleObj.short}</span>
              <ChevronGlyphIcon className="w-2.5 h-2.5 text-zinc-400" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-[#111113]/95 backdrop-blur-xl p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50 space-y-0.5 overscroll-contain">
                {LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLocale(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-mono transition-colors cursor-pointer ${
                      locale === opt.code
                        ? "bg-[#10b981] text-[#09090b] font-bold"
                        : "text-zinc-300 hover:bg-white/[0.08] hover:text-white"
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
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#8b5cf6] text-[#f4f4f5] transition-colors cursor-pointer"
            title={t.nav.replayIntroShort}
            aria-label={t.nav.replayIntroShort}
          >
            <ReplayGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center bg-white/[0.08] text-[#f4f4f5] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseCrossIcon className="w-4 h-4" /> : <MenuBarsIcon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden w-full bg-[#09090b]/95 backdrop-blur-xl px-5 py-6 shadow-2xl space-y-4 overscroll-contain">
          <div className="grid grid-cols-2 gap-2.5 font-display text-sm font-semibold">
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
                className="text-left min-h-[44px] px-4 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-[#10b981] hover:text-[#09090b] text-[#f4f4f5] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <Link
            href="/review"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-violet-500/15 text-violet-300 font-mono text-xs text-center"
          >
            /review — Visual Review Hub
          </Link>

          <div className="flex items-center justify-between pt-2 font-mono text-[10px]">
            <span className="text-zinc-400 uppercase tracking-widest">COMPANION</span>
            <div className="flex gap-1.5">
              {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => cycleCreatureMode(m)}
                  className={`min-h-[36px] px-3 py-1 rounded-full cursor-pointer ${
                    creatureMode === m
                      ? "bg-[#10b981] text-[#09090b] font-bold"
                      : "bg-white/[0.06] text-zinc-300"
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
            className="w-full min-h-[44px] rounded-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#f4f4f5] text-[#09090b] font-display text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <ReplayGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.nav.replayIntroShort}</span>
          </button>
        </div>
      )}
    </header>
  );
}
