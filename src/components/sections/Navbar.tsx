"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CreatureMode } from "@/components/canvas/CreatureFollower";
import { PortfolioData, PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { LOCALE_OPTIONS, useLanguage } from "@/lib/i18n";
import { isSfxEnabled, playMechanicalTick, toggleSfx } from "@/lib/sfx";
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
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(false);
  const [fps, setFps] = useState<number>(60);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSfxEnabled(isSfxEnabled());
    if (typeof window !== "undefined") {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isTouch || reduced) {
        setCreatureMode("off");
      }
    }

    const onCreatureSync = (e: Event) => {
      const detail = (e as CustomEvent<CreatureMode>).detail;
      if (detail) setCreatureMode(detail);
    };
    const onSfxSync = (e: Event) => {
      const detail = (e as CustomEvent<{ enabled: boolean }>).detail;
      if (detail) setSfxEnabled(detail.enabled);
    };

    window.addEventListener("creature-mode-change", onCreatureSync);
    window.addEventListener("sfx-state-change", onSfxSync);
    return () => {
      window.removeEventListener("creature-mode-change", onCreatureSync);
      window.removeEventListener("sfx-state-change", onSfxSync);
    };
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
    playMechanicalTick();
    setCreatureMode(targetMode);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent<CreatureMode>("creature-mode-change", {
          detail: targetMode,
        })
      );
    }
  };

  const handleToggleSfx = () => {
    const next = toggleSfx();
    setSfxEnabled(next);
  };

  const handleOpenPalette = () => {
    setMobileMenuOpen(false);
    playMechanicalTick();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-command-palette"));
    }
  };

  const triggerReplayIntro = () => {
    playMechanicalTick();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("replay-portfolio-intro"));
    }
  };

  const scrollToSection = (id: string) => {
    playMechanicalTick();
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
                    ? "bg-sky-400/15 text-sky-300 font-semibold border border-sky-400/35 shadow-[0_0_12px_rgba(56,189,248,0.18)]"
                    : "text-slate-400 hover:text-slate-100 border border-transparent"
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
              <GlobeMeridianIcon className="w-3 h-3 text-sky-400" strokeWidth={1.5} />
              <span className="font-semibold">{currentLocaleObj.short}</span>
              <ChevronGlyphIcon className="w-2.5 h-2.5 text-slate-400" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl border border-slate-200/[0.1] bg-slate-950/95 backdrop-blur-md p-1.5 shadow-2xl z-50 space-y-0.5">
                {LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLocale(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] transition-colors ${
                      locale === opt.code
                        ? "bg-sky-400/15 text-sky-300 font-semibold"
                        : "text-slate-300 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-[10px] text-zinc-500">{opt.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compact Command Palette Trigger */}
          <button
            type="button"
            data-testid="navbar-cmd-btn"
            onClick={handleOpenPalette}
            className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full border border-white/[0.08] bg-zinc-900/60 hover:bg-slate-800 hover:border-sky-400/35 text-slate-300 hover:text-sky-300 transition-colors text-[10px] tracking-wide whitespace-nowrap"
            title="FAIZ.OS Command Palette (⌘K)"
            aria-label="Open FAIZ.OS Command Palette"
          >
            ⌘K
          </button>

          {/* Compact Creature Switcher */}
          <div className="hidden sm:flex items-center rounded-full border border-white/[0.08] bg-zinc-900/60 p-0.5 text-[9.5px] lg:text-[10px]">
            <button
              onClick={() => cycleCreatureMode("dragon")}
              className={`px-1.5 py-0.5 rounded-full transition-colors ${
                creatureMode === "dragon"
                  ? "bg-slate-800 text-sky-300 font-medium"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              title="Mecha-Dragon IK"
            >
              DRAGON
            </button>
            <button
              onClick={() => cycleCreatureMode("spider")}
              className={`px-1.5 py-0.5 rounded-full transition-colors ${
                creatureMode === "spider"
                  ? "bg-slate-800 text-slate-100 font-medium"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              title="Cyber-Spider IK"
            >
              SPIDER
            </button>
            <button
              onClick={() => cycleCreatureMode("overdrive")}
              className={`px-1.5 py-0.5 rounded-full transition-colors ${
                creatureMode === "overdrive"
                  ? "bg-sky-400/20 text-sky-300 font-semibold"
                  : "text-slate-400 hover:text-sky-300"
              }`}
              title="Overdrive: Dual Dragon + Spider IK"
            >
              OD
            </button>
            <button
              onClick={() => cycleCreatureMode("off")}
              className={`px-1.5 py-0.5 rounded-full transition-colors ${
                creatureMode === "off"
                  ? "bg-zinc-800 text-zinc-300 font-medium"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
              title="Off"
            >
              OFF
            </button>
          </div>

          {/* Procedural Web Audio SFX Toggle (Desktop lg+) */}
          <button
            type="button"
            data-testid="navbar-sfx-btn"
            aria-pressed={sfxEnabled}
            onClick={handleToggleSfx}
            className={`hidden lg:inline-flex items-center space-x-1 px-2 py-1 rounded-full border text-[10px] transition-colors whitespace-nowrap ${
              sfxEnabled
                ? "border-sky-400/40 bg-sky-400/15 text-sky-300 font-medium"
                : "border-slate-200/[0.08] bg-slate-900/60 text-slate-400 hover:text-slate-200"
            }`}
            title={sfxEnabled ? "Mute procedural SFX" : "Enable procedural Web Audio SFX"}
            aria-label="Toggle procedural Web Audio SFX"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3" aria-hidden="true">
              <path d="M2.5 6.5h2.5l3-2.5v8l-3-2.5H2.5v-3Z" strokeLinejoin="round" />
              {sfxEnabled ? (
                <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 4a5.5 5.5 0 0 1 0 8" strokeLinecap="round" />
              ) : (
                <path d="M10.5 6l3 4M13.5 6l-3 4" strokeLinecap="round" />
              )}
            </svg>
            <span>SFX</span>
          </button>

          {/* Compact Replay Intro Icon Button */}
          <button
            onClick={triggerReplayIntro}
            className="hidden lg:flex items-center justify-center p-1.5 rounded-full border border-slate-200/[0.08] bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-sky-300 transition-colors"
            title={t.nav.replayIntroShort}
            aria-label={t.nav.replayIntroShort}
          >
            <ReplayGlyphIcon className="w-3 h-3 text-sky-400" strokeWidth={1.5} />
          </button>

          {/* FPS Pill (Wide screens only) */}
          <div className="hidden xl:flex items-center space-x-1.5 text-[10px] text-slate-400 px-2.5 py-1 rounded-full border border-slate-200/[0.06] bg-slate-900/40 whitespace-nowrap">
            <SignalPulseIcon className="w-3 h-3 text-sky-400" strokeWidth={1.5} />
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
                      ? "border-sky-400/40 bg-sky-400/15 text-sky-300 font-semibold"
                      : "border-slate-200/[0.06] bg-slate-900/60 text-slate-300 hover:text-sky-300 hover:border-sky-400/30"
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
              {(["dragon", "spider", "overdrive", "off"] as CreatureMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => cycleCreatureMode(m)}
                  className={`px-2 py-1 rounded border ${
                    creatureMode === m
                      ? "border-sky-400/40 bg-sky-400/15 text-sky-300"
                      : "border-slate-200/[0.06] bg-slate-900 text-slate-400"
                  }`}
                >
                  {m === "overdrive" ? "OD" : m.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleOpenPalette}
              className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg border border-slate-200/10 bg-slate-900/70 text-slate-200 hover:text-sky-300 font-medium"
            >
              <span>⌘K PALETTE</span>
            </button>
            <button
              type="button"
              onClick={handleToggleSfx}
              aria-pressed={sfxEnabled}
              className={`flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg border font-medium ${
                sfxEnabled
                  ? "border-sky-400/40 bg-sky-400/15 text-sky-300"
                  : "border-slate-200/10 bg-slate-900/70 text-slate-400"
              }`}
            >
              <span>SFX: {sfxEnabled ? "ON" : "MUTED"}</span>
            </button>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              triggerReplayIntro();
            }}
            className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-300 font-medium"
          >
            <ReplayGlyphIcon className="w-3 h-3" strokeWidth={1.5} />
            <span>{t.nav.replayIntroShort}</span>
          </button>
        </div>
      )}
    </header>
  );
}
