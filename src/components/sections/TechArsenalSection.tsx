"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Icon3DCard } from "@/components/canvas/Icon3DCard";
import { Cpu, Terminal, Zap, Layers } from "lucide-react";

export function TechArsenalSection() {
  const techs = PORTFOLIO_DATA.technologies;

  return (
    <section
      id="arsenal"
      className="relative w-full py-28 px-6 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/[0.06] mb-12 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-3">
            <span className="text-zinc-300 font-semibold">01</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400">CORE ARSENAL</span>
            <span className="text-zinc-600">//</span>
            <span>SYSTEM LANGUAGES & RUNTIMES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100">
            Tech Arsenal & System Runtimes
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Kombinasi bahasa berorientasi sistem, backend asinkron, dan lingkungan JVM berkapasitas tinggi. Setiap kartu dilengkapi 3D WebGL metallic geometry dan kalkulasi kemiringan perspektif 3D.
          </p>
        </div>

        {/* Status Quick Spec */}
        <div className="font-mono text-xs text-zinc-400 flex flex-wrap gap-4 border border-white/[0.06] p-3 rounded-lg bg-zinc-900/40">
          <div className="flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} />
            <span>PRIMARY: <strong className="text-zinc-200">RUST + NODE.JS</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Layers className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>SERVER: <strong className="text-zinc-200">JAVA 21 JVM</strong></span>
          </div>
        </div>
      </div>

      {/* Grid of 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techs.map((item, idx) => (
          <Icon3DCard key={item.id} item={item} index={idx} />
        ))}

        {/* Sixth Card: Composite Integration Card */}
        <div className="relative rounded-lg border border-dashed border-white/[0.12] bg-zinc-950/40 p-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] uppercase text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded bg-emerald-500/10">
              <Cpu className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
              <span>ORCHESTRATION</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-100 mt-2">
              Cross-Platform Systems
            </h3>
            <p className="font-mono text-xs text-zinc-400 mt-0.5">
              Multi-Runtime IPC & IPC Bridges
            </p>
            <div className="mt-4 space-y-2 text-xs text-zinc-400 leading-relaxed font-mono">
              <p>• Fast Rust CLI binaries bridging to Node.js daemon workers via UNIX domain sockets.</p>
              <p>• Python analytics scripts exporting JSON telemetry directly into SQLite WAL pools.</p>
              <p>• Java 21 plugin hooks exposing REST/gRPC endpoints for web dashboard visualization.</p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 flex justify-between items-center">
            <span>INTEROPERABILITY:</span>
            <span className="text-zinc-200 font-medium">100% NATIVE IPC</span>
          </div>
        </div>
      </div>
    </section>
  );
}
