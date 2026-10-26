"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Terminal, Shield, Copy, Check, Mail, MapPin } from "lucide-react";

export function Footer() {
  const [copied, setCopied] = useState<boolean>(false);

  const copyTelemetrySpec = () => {
    const specString = JSON.stringify(PORTFOLIO_DATA, null, 2);
    navigator.clipboard.writeText(specString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="specs" className="relative w-full py-20 px-6 max-w-7xl mx-auto font-mono text-xs">
      {/* Comprehensive System Specification Grid */}
      <div className="mb-16">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-8">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
            <span className="text-zinc-200 font-semibold uppercase tracking-wider">
              HARDWARE & ARCHITECTURAL SPEC SHEET
            </span>
          </div>
          <button
            onClick={copyTelemetrySpec}
            className="flex items-center space-x-1.5 px-3 py-1 rounded border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
                <span className="text-emerald-400">SPEC_COPIED_TO_CLIPBOARD</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                <span>SALIN FULL JSON SPEC</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.systemSpecs.map((specCat, idx) => (
            <div key={idx} className="p-4 rounded-lg border border-white/[0.06] bg-[#0c0c0e] space-y-3">
              <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wide block border-b border-white/[0.04] pb-2">
                {specCat.category}
              </span>
              <div className="space-y-2 text-[11px]">
                {specCat.items.map((item, iIdx) => (
                  <div key={iIdx}>
                    <span className="text-zinc-500 block text-[10px]">{item.key}:</span>
                    <span className="text-zinc-300 font-medium block truncate">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Summary Strip */}
      <div className="pt-10 border-t border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-zinc-500">
        <div>
          <div className="flex items-center space-x-2 text-zinc-200 text-sm font-semibold">
            <span>SULTAN FAIZ AR RASYID</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400 text-xs font-normal">TKJ VOCATIONAL SYSTEMS</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1 max-w-md font-sans">
            Membangun sistem berkecepatan tinggi, optimasi 20.0 TPS game server, otomasi AI otonom, dan jaringan privat terenkripsi.
          </p>
        </div>

        {/* Links & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href="https://github.com/zorafaiz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            <span>github.com/zorafaiz</span>
          </a>

          <a
            href="mailto:contact@zorafaiz.dev"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>contact@zorafaiz.dev</span>
          </a>

          <div className="flex items-center space-x-1.5 text-zinc-500 px-2 py-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>Jakarta, ID (UTC+7)</span>
          </div>
        </div>
      </div>

      {/* Telemetry Status Bar Bottom */}
      <div className="mt-8 pt-4 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-zinc-600">
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1">
            <Shield className="w-3 h-3 text-emerald-500" strokeWidth={1.5} />
            <span className="text-zinc-400">TELEMETRY_INTEGRITY: 100% NOMINAL</span>
          </span>
          <span>•</span>
          <span>GRAALVM / AIKAR / FOLIA COMPLIANT</span>
        </div>
        <div>
          <span>PRODUCED FOR SULTAN FAIZ AR RASYID &copy; 2026</span>
        </div>
      </div>
    </footer>
  );
}
