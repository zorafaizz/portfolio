"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { isSfxEnabled, playMechanicalTick, playPaletteChime, toggleSfx } from "@/lib/sfx";
import { CreatureMode } from "@/components/canvas/CreatureFollower";
import {
  CloseCrossIcon,
  ConsolePromptIcon,
  SignalPulseIcon,
  VoxelClusterIcon,
} from "@/components/icons/CustomIcons";

interface CommandItem {
  id: string;
  keyword: string;
  title: string;
  subtitle: string;
  category: "TELEMETRY" | "CREATURE" | "ACTION" | "NAVIGATION";
  keepOpen?: boolean;
  execute: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [telemetryOutput, setTelemetryOutput] = useState<string>(
    "FAIZ.OS KERNEL READY // TYPE A COMMAND OR SELECT AN ACTION"
  );
  const [sfxActive, setSfxActive] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const openPalette = () => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
    setSfxActive(isSfxEnabled());
    playPaletteChime(true);
  };

  const closePalette = () => {
    setIsOpen(false);
    playPaletteChime(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setSelectedIndex(0);
            setSfxActive(isSfxEnabled());
          }
          playPaletteChime(next);
          return next;
        });
        return;
      }

      if (!isOpen && e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping) {
        e.preventDefault();
        openPalette();
        return;
      }

      if (isOpen && e.key === "Escape") {
        e.preventDefault();
        closePalette();
      }
    };

    const onCustomOpen = () => openPalette();
    const onSfxSync = (e: Event) => {
      const detail = (e as CustomEvent<{ enabled: boolean }>).detail;
      if (detail) setSfxActive(detail.enabled);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    window.addEventListener("sfx-state-change", onSfxSync);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
      window.removeEventListener("sfx-state-change", onSfxSync);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  const setCreature = (mode: CreatureMode, label: string) => {
    window.dispatchEvent(new CustomEvent<CreatureMode>("creature-mode-change", { detail: mode }));
    setTelemetryOutput(label);
    playMechanicalTick();
  };

  const jumpTo = (hash: string, label: string) => {
    window.dispatchEvent(new CustomEvent("portfolio-scroll-to", { detail: hash }));
    setTelemetryOutput(label);
    playMechanicalTick();
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "cmd-overdrive",
        keyword: "overdrive dual dragon spider",
        title: "creature overdrive",
        subtitle: "Deploy Cryo-Dragon + Cyber-Arachnid simultaneously",
        category: "CREATURE",
        execute: () =>
          setCreature(
            "overdrive",
            "CREATURE MODE -> OVERDRIVE // DUAL CRYOGENIC DRAGON + CYBER-ARACHNID ACTIVE"
          ),
      },
      {
        id: "cmd-dragon",
        keyword: "dragon mecha cryo",
        title: "dragon",
        subtitle: "Switch IK overlay to Apex Obsidian Cryo-Dragon",
        category: "CREATURE",
        execute: () => setCreature("dragon", "CREATURE MODE -> DRAGON IK ENGAGED"),
      },
      {
        id: "cmd-spider",
        keyword: "spider arachnid cyber",
        title: "spider",
        subtitle: "Switch IK overlay to 8-Leg Tactical Cyber-Arachnid",
        category: "CREATURE",
        execute: () => setCreature("spider", "CREATURE MODE -> SPIDER 8-LEG IK ENGAGED"),
      },
      {
        id: "cmd-off",
        keyword: "off hide disable creature",
        title: "creature off",
        subtitle: "Disable cursor IK creature canvas overlay",
        category: "CREATURE",
        execute: () => setCreature("off", "CREATURE OVERLAY SUSPENDED"),
      },
      {
        id: "cmd-ping",
        keyword: "ping latency edge network",
        title: "ping",
        subtitle: "Run edge latency check & diagnostic heartbeat",
        category: "TELEMETRY",
        keepOpen: true,
        execute: () => {
          playMechanicalTick();
          setTelemetryOutput(
            "PONG // EDGE RTT: 11.8ms | NODE: ID-JKT-01 // CRYOSTAGE KERNEL NOMINAL"
          );
        },
      },
      {
        id: "cmd-tps",
        keyword: "tps minecraft cluster shards",
        title: "tps",
        subtitle: "Query distributed server tick rate & proxy throughput",
        category: "TELEMETRY",
        keepOpen: true,
        execute: () => {
          playMechanicalTick();
          setTelemetryOutput(
            "CLUSTER TPS: 20.00* | MSPT: 4.2ms | VELOCITY PROXY SHARDS: 4/4 ONLINE"
          );
        },
      },
      {
        id: "cmd-whoami",
        keyword: "whoami identity author profile",
        title: "whoami",
        subtitle: "Inspect operator identity & primary architectural roles",
        category: "TELEMETRY",
        keepOpen: true,
        execute: () => {
          playMechanicalTick();
          setTelemetryOutput(
            "MUHAMMAD FAIZ FADHILAH // SYSTEMS ARCHITECT, DISTRIBUTED JAVA/TS & WEBGL ENGINEER"
          );
        },
      },
      {
        id: "cmd-stack",
        keyword: "stack architecture tech",
        title: "stack",
        subtitle: "Dump live portfolio runtime & procedural rendering stack",
        category: "TELEMETRY",
        keepOpen: true,
        execute: () => {
          playMechanicalTick();
          setTelemetryOutput(
            "STACK // NEXT.JS 16 + REACT 19 + LENIS/GSAP + CANVAS 2D IK + GLSL SHADER + WEB AUDIO"
          );
        },
      },
      {
        id: "cmd-xray",
        keyword: "xray pulse radar scan reveal",
        title: "xray",
        subtitle: "Fire Hero X-Ray diagonal radar scan pulse",
        category: "ACTION",
        execute: () => {
          playMechanicalTick();
          window.dispatchEvent(new CustomEvent("hero-xray-pulse"));
        },
      },
      {
        id: "cmd-sfx",
        keyword: "sfx audio sound mute unmute",
        title: sfxActive ? "sfx mute" : "sfx enable",
        subtitle: sfxActive
          ? "Mute procedural Web Audio synthesizer"
          : "Enable procedural Web Audio mechanical & plasma SFX",
        category: "ACTION",
        keepOpen: true,
        execute: () => {
          const next = toggleSfx();
          setSfxActive(next);
          setTelemetryOutput(
            next
              ? "WEB AUDIO SYNTH ONLINE // PROCEDURAL MICRO-SFX ARMED"
              : "WEB AUDIO SYNTH MUTED // SILENT OPERATION"
          );
        },
      },
      {
        id: "cmd-minecraft",
        keyword: "minecraft blueprint modal architecture",
        title: "minecraft blueprint",
        subtitle: "Open Velocity Proxy & RedisSync technical specification modal",
        category: "ACTION",
        execute: () => {
          playMechanicalTick();
          window.dispatchEvent(new CustomEvent("open-minecraft-modal"));
        },
      },
      {
        id: "cmd-replay",
        keyword: "replay intro boot preloader",
        title: "replay intro",
        subtitle: "Replay kernel initialization preloader sequence",
        category: "ACTION",
        execute: () => {
          playMechanicalTick();
          window.dispatchEvent(new CustomEvent("replay-portfolio-intro"));
        },
      },
      {
        id: "cmd-manifesto",
        keyword: "manifesto glacier light break",
        title: "goto #manifesto",
        subtitle: "Jump to 00 // Editorial Glacier Manifesto",
        category: "NAVIGATION",
        execute: () => jumpTo("#manifesto", "ROUTING -> #manifesto"),
      },
      {
        id: "cmd-arsenal",
        keyword: "arsenal tech skills matrix",
        title: "goto #arsenal",
        subtitle: "Jump to 01 // Tech Arsenal & Core Craft",
        category: "NAVIGATION",
        execute: () => jumpTo("#arsenal", "ROUTING -> #arsenal"),
      },
      {
        id: "cmd-domains",
        keyword: "domains engineering projects",
        title: "goto #domains",
        subtitle: "Jump to 02 // Engineering Domains & Terminal",
        category: "NAVIGATION",
        execute: () => jumpTo("#domains", "ROUTING -> #domains"),
      },
      {
        id: "cmd-timeline",
        keyword: "timeline experience history",
        title: "goto #timeline",
        subtitle: "Jump to 03 // Engineering Timeline",
        category: "NAVIGATION",
        execute: () => jumpTo("#timeline", "ROUTING -> #timeline"),
      },
      {
        id: "cmd-cv",
        keyword: "cv resume dossier",
        title: "goto #cv",
        subtitle: "Jump to 04 // Interactive CV & Contact",
        category: "NAVIGATION",
        execute: () => jumpTo("#cv", "ROUTING -> #cv"),
      },
      {
        id: "cmd-pdf",
        keyword: "pdf export print cv dossier",
        title: "export pdf dossier",
        subtitle: "Open printable ATS/Technical CV layout (/print-cv)",
        category: "NAVIGATION",
        execute: () => {
          playMechanicalTick();
          window.open("/print-cv", "_blank", "noopener,noreferrer");
        },
      },
    ],
    [sfxActive]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.keyword.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(0);
    }
  }, [filtered.length, selectedIndex]);

  const runItem = (item: CommandItem) => {
    item.execute();
    if (!item.keepOpen) {
      closePalette();
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const targetItem = filtered[selectedIndex] ?? filtered[0];
      if (targetItem) {
        runItem(targetItem);
      } else if (query.trim()) {
        setTelemetryOutput(`UNKNOWN DIRECTIVE '${query.trim().toUpperCase()}' // TYPE 'ping' OR 'overdrive'`);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-[#030508]/80 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="FAIZ.OS Command Palette"
        data-testid="command-palette"
        className="w-full max-w-2xl rounded-2xl border border-slate-200/15 bg-[#07090d]/95 shadow-2xl shadow-black/80 overflow-hidden font-mono text-xs text-slate-200"
      >
        {/* Top OS Chrome Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200/10 bg-[#0b1018] text-[10px] tracking-[0.16em] text-slate-400">
          <div className="flex items-center space-x-2">
            <ConsolePromptIcon className="w-3.5 h-3.5 text-sky-400" strokeWidth={1.6} />
            <span className="text-slate-100 font-semibold">FAIZ.OS // COMMAND PALETTE</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline text-slate-500">ESC CLOSE</span>
            <button
              type="button"
              onClick={closePalette}
              aria-label="Close command palette"
              className="p-1 rounded border border-slate-200/10 text-slate-400 hover:text-sky-300 hover:border-sky-400/30 transition-colors"
            >
              <CloseCrossIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="flex items-center px-4 py-3 border-b border-slate-200/10 bg-[#07090d]">
          <span className="text-sky-400 mr-2.5 font-bold">&gt;_</span>
          <input
            ref={inputRef}
            data-testid="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Type overdrive, ping, tps, xray, sfx, minecraft, or jump section..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>

        {/* Live Telemetry Diagnostic Readout */}
        <div
          data-testid="command-palette-telemetry"
          className="flex items-center space-x-2 px-4 py-2 border-b border-slate-200/[0.07] bg-sky-500/[0.06] text-[11px] text-sky-300"
        >
          <SignalPulseIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" strokeWidth={1.6} />
          <span className="truncate">{telemetryOutput}</span>
        </div>

        {/* Command List */}
        <div className="max-h-[46vh] overflow-y-auto divide-y divide-slate-200/[0.04] p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-slate-500">
              No matching directive. Try <span className="text-sky-400">overdrive</span>,{" "}
              <span className="text-sky-400">ping</span>, or <span className="text-sky-400">xray</span>.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={item.id}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    isSelected
                      ? "bg-sky-400/15 text-slate-100 border border-sky-400/35"
                      : "border border-transparent hover:bg-slate-800/40 text-slate-300"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <VoxelClusterIcon className="w-3.5 h-3.5 text-sky-400 shrink-0" strokeWidth={1.5} />
                      <span className="font-semibold text-slate-100">{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 pl-5 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 text-[9px] tracking-[0.14em] px-2 py-0.5 rounded border border-slate-200/10 bg-slate-900/70 text-slate-400">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-slate-200/10 bg-[#0b1018] text-[10px] text-slate-500">
          <span>↑↓ NAVIGATE · ENTER EXECUTE</span>
          <span>SFX: {sfxActive ? "ARMED" : "MUTED"}</span>
        </div>
      </div>
    </div>
  );
}
