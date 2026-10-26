"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CreatureMode } from "@/components/canvas/CreatureFollower";
import { Terminal, Activity, Compass, Play, FileText } from "lucide-react";

export function Navbar() {
  const router = useRouter();
  const [creatureMode, setCreatureMode] = useState<CreatureMode>("dragon");
  const [fps, setFps] = useState<number>(60);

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

  // Stealth keyboard shortcut listener: Ctrl + Shift + L -> /login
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
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto max-w-6xl w-full flex items-center justify-between px-4 py-2 rounded-full border border-white/[0.08] bg-zinc-950/80 backdrop-blur-md shadow-lg shadow-black/40 text-xs font-mono">
        {/* Left: Brand Telemetry */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-2 text-zinc-100 hover:text-white transition-colors"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span className="font-semibold tracking-tight">FAIZ.SYS</span>
          </button>
          <span className="text-zinc-600 hidden sm:inline">/</span>
          <span className="text-zinc-500 text-[11px] hidden sm:inline">TKJ-SPEC-012</span>
        </div>

        {/* Center: Section Navigation Links */}
        <div className="hidden md:flex items-center space-x-4 text-zinc-400 text-[11px]">
          <button
            onClick={() => scrollToSection("manifesto")}
            className="hover:text-zinc-100 transition-colors"
          >
            MANIFESTO
          </button>
          <button
            onClick={() => scrollToSection("arsenal")}
            className="hover:text-zinc-100 transition-colors"
          >
            ARSENAL
          </button>
          <button
            onClick={() => scrollToSection("domains")}
            className="hover:text-zinc-100 transition-colors"
          >
            DOMAINS
          </button>
          <button
            onClick={() => scrollToSection("timeline")}
            className="hover:text-zinc-100 transition-colors"
          >
            TIMELINE
          </button>
          <button
            onClick={() => scrollToSection("cv")}
            className="hover:text-zinc-100 transition-colors"
          >
            CV
          </button>
          <button
            onClick={() => scrollToSection("specs")}
            className="hover:text-zinc-100 transition-colors"
          >
            TELEMETRY
          </button>
        </div>

        {/* Right: Creature Switcher, Replay & FPS / TPS Indicator */}
        <div className="flex items-center space-x-2.5">
          {/* Replay Intro Button */}
          <button
            onClick={triggerReplayIntro}
            className="hidden sm:flex items-center space-x-1 px-2 py-1 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-emerald-400 text-[10px] transition-colors"
            title="Tonton Ulang Intro Sinematik Mecha"
          >
            <Play className="w-2.5 h-2.5 text-emerald-400" strokeWidth={1.5} />
            <span>REPLAY INTRO</span>
          </button>

          {/* Creature Mode Selector */}
          <div className="flex items-center rounded border border-white/[0.08] bg-zinc-900/60 p-0.5 text-[10px]">
            <span className="px-1.5 text-zinc-500 flex items-center space-x-1">
              <Compass className="w-3 h-3 text-zinc-400" strokeWidth={1.5} />
              <span className="hidden lg:inline">IK:</span>
            </span>
            <button
              onClick={() => cycleCreatureMode("dragon")}
              className={`px-2 py-0.5 rounded transition-colors ${
                creatureMode === "dragon"
                  ? "bg-zinc-800 text-emerald-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="Skeletal Mecha-Leviathan (5-Finger Wings, 45 Segments IK)"
            >
              DRAGON
            </button>
            <button
              onClick={() => cycleCreatureMode("spider")}
              className={`px-2 py-0.5 rounded transition-colors ${
                creatureMode === "spider"
                  ? "bg-zinc-800 text-amber-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="Tactical Cyber-Arachnid (3-Joint IK + Shockwave Ripples)"
            >
              SPIDER
            </button>
            <button
              onClick={() => cycleCreatureMode("off")}
              className={`px-2 py-0.5 rounded transition-colors ${
                creatureMode === "off"
                  ? "bg-zinc-800 text-zinc-300 font-medium"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
              title="Matikan overlay kanvas"
            >
              OFF
            </button>
          </div>

          {/* Performance Pill */}
          <div className="hidden lg:flex items-center space-x-2 text-[10px] text-zinc-400 px-2 py-1 rounded border border-white/[0.06] bg-zinc-900/40">
            <Activity className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
            <span>
              <strong className="text-zinc-200">{fps}</strong> FPS
            </span>
            <span className="text-zinc-600">|</span>
            <span>
              <strong className="text-zinc-200">20.0</strong> TPS
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
