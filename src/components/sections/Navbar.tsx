"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CreatureMode } from "@/components/canvas/CreatureFollower";
import { PortfolioData, PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { LOCALE_OPTIONS, useLanguage } from "@/lib/i18n";
import { BrandMark } from "@/components/icons/BrandMark";
import {
  SignalPulseIcon,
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
  const [fps, setFps] = useState<number>(60);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");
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

  // Live FPS counter
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId: number;

    const measure = (now: number) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(measure);
    };

    animId = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Track active section with IntersectionObserver for nav highlighting
  useEffect(() => {
    const ids = ["manifesto", "arsenal", "domains", "timeline", "cv", "specs"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const ratioMap = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratioMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = "";
        let bestRatio = 0;
        for (const id of ids) {
          const r = ratioMap.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        } else if (window.scrollY < window.innerHeight * 0.65) {
          setActiveSection("");
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < window.innerHeight * 0.55) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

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
    <header className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      <nav className="pointer-events-auto max-w-6xl w-full flex items-center justify-between gap-3 px-4 py-2 rounded-full border border-white/[0.08] bg-zinc-950/85 backdrop-blur-md shadow-lg shadow-black/40 text-xs font-mono">
        {/* Left: Brand */}
        <div className="flex items-center space-x-2.5 shrink-0">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-2 text-zinc-100 hover:text-white transition-colors whitespace-nowrap"
          >
            <BrandMark className="w-4 h-4 text-zinc-100" />
            <span className="font-semibold tracking-tight">
              {identity.shortName ? `${identity.shortName.toUpperCase()}.SYS` : "FAIZ.SYS"}
            </span>
          </button>
          <span className="text-zinc-600 hidden xl:inline">/</span>
          <span className="text-zinc-500 text-[11px] hidden xl:inline whitespace-nowrap">
            {identity.education.fieldCode}
          </span>
        </div>

        {/* Center: Section Links */}
        <div className="hidden md:flex items-center gap-0.5 lg:gap-1.5 text-[10px] lg:text-[11px] whitespace-nowrap">
          {[
            { id: "manifesto", label: t.nav.manifesto },
            { id: "arsenal", label: t.nav.arsenal },
            { id: "domains", label: t.nav.domains },
            { id: "timeline", label: t.nav.timeline },
            { id: "cv", label: t.nav.cv },
            { id: "specs", label: t.nav.telemetry },
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-1.5 lg:px-2.5 py-1 rounded-full transition-colors ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                    : "text-zinc-400 hover:text-zinc-100 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right: Compact Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Compact Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className="flex items-center space-x-1 px-2 py-1 rounded-full border border-white/[0.08] bg-zinc-900/70 hover:bg-zinc-800 text-zinc-200 text-[10px] transition-colors whitespace-nowrap"
              title={t.nav.language}
              aria-expanded={langMenuOpen}
            >
              <GlobeMeridianIcon className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
              <span className="font-semibold">{currentLocaleObj.short}</span>
              <ChevronGlyphIcon className="w-2.5 h-2.5 text-zinc-400" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl border border-white/[0.1] bg-zinc-950/95 backdrop-blur-md p-1.5 shadow-2xl z-50 space-y-0.5">
                {LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLocale(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] transition-colors ${
                      locale === opt.code
                        ? "bg-emerald-500/15 text-emerald-400 font-semibold"
                        : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-[10px] text-zinc-500">{opt.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compact Creature Switcher */}
          <div className="hidden sm:flex items-center rounded-full border border-white/[0.08] bg-zinc-900/60 p-0.5 text-[9.5px] lg:text-[10px]">
            <button
              onClick={() => cycleCreatureMode("dragon")}
              className={`px-1.5 lg:px-2 py-0.5 rounded-full transition-colors ${
                creatureMode === "dragon"
                  ? "bg-zinc-800 text-emerald-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="Mecha-Dragon IK"
            >
              DRAGON
            </button>
            <button
              onClick={() => cycleCreatureMode("spider")}
              className={`px-1.5 lg:px-2 py-0.5 rounded-full transition-colors ${
                creatureMode === "spider"
                  ? "bg-zinc-800 text-amber-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="Cyber-Spider IK"
            >
              SPIDER
            </button>
            <button
              onClick={() => cycleCreatureMode("off")}
              className={`px-1.5 lg:px-2 py-0.5 rounded-full transition-colors ${
                creatureMode === "off"
                  ? "bg-zinc-800 text-zinc-300 font-medium"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
              title="Off"
            >
              OFF
            </button>
          </div>

          {/* Compact Replay Intro Icon Button */}
          <button
            onClick={triggerReplayIntro}
            className="hidden lg:flex items-center justify-center p-1.5 rounded-full border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-emerald-400 transition-colors"
            title={t.nav.replayIntroShort}
            aria-label={t.nav.replayIntroShort}
          >
            <ReplayGlyphIcon className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
          </button>

          {/* FPS Pill (Wide screens only) */}
          <div className="hidden xl:flex items-center space-x-1.5 text-[10px] text-zinc-400 px-2.5 py-1 rounded-full border border-white/[0.06] bg-zinc-900/40 whitespace-nowrap">
            <SignalPulseIcon className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
            <span>
              <strong className="text-zinc-200">{fps}</strong> FPS
            </span>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 rounded-full border border-white/[0.08] bg-zinc-900/80 text-zinc-300 hover:text-white transition-colors"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseCrossIcon className="w-4 h-4" /> : <MenuBarsIcon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-2 w-full max-w-6xl rounded-2xl border border-white/[0.08] bg-zinc-950/95 backdrop-blur-md p-4 shadow-2xl font-mono text-xs space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "manifesto", label: `00 // ${t.nav.manifesto}` },
              { id: "arsenal", label: `01 // ${t.nav.arsenal}` },
              { id: "domains", label: `02 // ${t.nav.domains}` },
              { id: "timeline", label: `03 // ${t.nav.timeline}` },
              { id: "cv", label: `04 // ${t.nav.cv}` },
              { id: "specs", label: `05 // ${t.nav.telemetry}` },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left px-3 py-2 rounded-lg border transition-colors ${
                    isActive
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400 font-semibold"
                      : "border-white/[0.06] bg-zinc-900/60 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/30"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[10px]">
            <span className="text-zinc-500">IK OVERLAY:</span>
            <div className="flex gap-1">
              {(["dragon", "spider", "off"] as CreatureMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => cycleCreatureMode(m)}
                  className={`px-2 py-1 rounded border ${
                    creatureMode === m
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                      : "border-white/[0.06] bg-zinc-900 text-zinc-400"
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
            className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-medium"
          >
            <ReplayGlyphIcon className="w-3 h-3" strokeWidth={1.5} />
            <span>{t.nav.replayIntroShort}</span>
          </button>
        </div>
      )}
    </header>
  );
}
