"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { BrandMark } from "@/components/icons/BrandMark";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  ShieldLockIcon,
  CopyGlyphIcon,
  CheckGlyphIcon,
  MailGlyphIcon,
  PinGlyphIcon,
} from "@/components/icons/CustomIcons";

interface FooterProps {
  data?: PortfolioData;
}

export function Footer({ data: customData }: FooterProps) {
  const { t } = useLanguage();
  const data = customData || PORTFOLIO_DATA;
  const [copied, setCopied] = useState<boolean>(false);

  const copyTelemetrySpec = async () => {
    const publicSpec = {
      identity: data.identity,
      technologies: data.technologies,
      domains: data.domains,
      systemSpecs: data.systemSpecs,
    };
    const specString = JSON.stringify(publicSpec, null, 2);
    try {
      await navigator.clipboard.writeText(specString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  const githubUrl = data.cv.personal.github.startsWith("http")
    ? data.cv.personal.github
    : `https://${data.cv.personal.github}`;
  const githubLabel = data.cv.personal.github.replace(/^https?:\/\//, "");

  return (
    <footer id="specs" className="relative w-full py-20 px-6 max-w-7xl mx-auto font-mono text-xs">
      {/* Comprehensive System Specification Grid */}
      <div className="mb-16">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-8">
          <div className="flex items-center space-x-2">
            <BrandMark className="w-4 h-4 text-zinc-200" />
            <span className="text-zinc-200 font-semibold uppercase tracking-wider">
              {t.footer.specTitle}
            </span>
          </div>
          <MagneticButton
            variant="ghost"
            onClick={copyTelemetrySpec}
            className="min-h-[36px] px-3 py-1"
            icon={
              copied ? (
                <CheckGlyphIcon className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
              ) : (
                <CopyGlyphIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
              )
            }
          >
            {copied ? t.footer.copiedBtn : t.footer.copyBtn}
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.systemSpecs.map((specCat, idx) => (
            <div
              key={idx}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
              }}
              className="spotlight-card p-4 rounded-lg border border-white/[0.06] hover:border-emerald-500/30 bg-[#0c0c0e] space-y-3 overflow-hidden transition-colors duration-200"
            >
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
            <span>{data.identity.name.toUpperCase()}</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400 text-xs font-normal">{t.footer.roleTag}</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1 max-w-md font-sans">
            {data.identity.positioningStatement}
          </p>
        </div>

        {/* Links & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={githubUrl}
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
            <span>{githubLabel}</span>
          </a>

          <a
            href={`mailto:${data.cv.personal.email}`}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            <MailGlyphIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>{data.cv.personal.email}</span>
          </a>

          <div className="flex items-center space-x-1.5 text-zinc-500 px-2 py-1">
            <PinGlyphIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>{data.identity.location}</span>
          </div>
        </div>
      </div>

      {/* Telemetry Status Bar Bottom */}
      <div className="mt-8 pt-4 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-zinc-600">
        <div className="flex items-center space-x-2">
          <ShieldLockIcon className="w-3 h-3 text-emerald-500" strokeWidth={1.5} />
          <span className="text-zinc-400">{t.footer.integrity}</span>
        </div>
        <div>
          <span>{t.footer.producedFor} {data.identity.name.toUpperCase()} &copy; {new Date().getFullYear()}</span>
        </div>
      </div>

      {/* Holographic Closing Wordmark Signature + Horizon Glow */}
      <div className="relative mt-14 pt-14 pb-2 overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_100%,rgba(16,185,129,0.14)_0%,rgba(139,92,246,0.07)_36%,transparent_68%)]"
        />
        <div
          aria-label="FAIZ.SYS"
          className="relative z-10 flex items-center justify-center font-display text-[clamp(3rem,15vw,10.5rem)] font-bold tracking-[-0.04em] leading-[0.88] text-zinc-800/80"
        >
          {"FAIZ.SYS".split("").map((ch, i) => (
            <span
              key={i}
              className={`kinetic-char cursor-default ${
                ch === "." ? "text-emerald-500/80" : ""
              }`}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
