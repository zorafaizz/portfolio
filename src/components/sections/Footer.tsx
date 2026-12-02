"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { BrandMark } from "@/components/icons/BrandMark";
import {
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
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        { yPercent: 25, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top 85%",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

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
    <footer
      id="specs"
      ref={footerRef}
      className="relative w-full pt-24 pb-12 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Compact System Specification Hairline Table */}
      <div className="mb-20">
        <div className="flex items-center justify-between pb-6 border-b border-white/[0.09] mb-10 gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
              05 — {t.footer.specTitle}
            </span>
          </div>

          <button
            onClick={copyTelemetrySpec}
            className="flex items-center gap-2 px-3.5 py-2 border border-white/[0.12] hover:bg-[#f3f2ee] hover:text-[#050506] text-zinc-200 font-mono text-[11px] uppercase tracking-wider transition-colors"
          >
            {copied ? (
              <>
                <CheckGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{t.footer.copiedBtn}</span>
              </>
            ) : (
              <>
                <CopyGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{t.footer.copyBtn}</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-mono text-xs">
          {data.systemSpecs.map((specCat, idx) => (
            <div key={idx} className="space-y-4">
              <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.22em] block pb-2 border-b border-white/[0.08]">
                {specCat.category}
              </span>
              <div className="space-y-3 text-[11px]">
                {specCat.items.map((item, iIdx) => (
                  <div key={iIdx}>
                    <span className="text-zinc-500 block text-[10px]">{item.key}</span>
                    <span className="text-[#f3f2ee] font-medium block truncate mt-0.5">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monumental Closing Kinetic Wordmark */}
      <div className="py-10 border-t border-white/[0.09] overflow-hidden">
        <div
          ref={wordmarkRef}
          className="font-display text-[clamp(2.8rem,12.2vw,11.5rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-[#f3f2ee] uppercase select-none will-change-transform"
        >
          {data.identity.name.split(" ").slice(0, 2).join(" ")}
        </div>
      </div>

      {/* Clean Closing Links & Metadata */}
      <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-xs text-zinc-500">
        <div className="flex items-center gap-3 text-[#f3f2ee]">
          <BrandMark className="w-4 h-4 text-[#f3f2ee]" />
          <span className="uppercase tracking-[0.2em] text-[11px]">{t.footer.roleTag}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px]">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-zinc-300 hover:text-[#f3f2ee] transition-colors"
          >
            {githubLabel}
          </a>

          <span className="text-zinc-700">/</span>

          <a
            href={`mailto:${data.cv.personal.email}`}
            className="inline-flex items-center gap-1.5 editorial-link text-zinc-300 hover:text-[#f3f2ee] transition-colors"
          >
            <MailGlyphIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>{data.cv.personal.email}</span>
          </a>

          <span className="text-zinc-700 hidden sm:inline">/</span>

          <span className="inline-flex items-center gap-1.5 text-zinc-500">
            <PinGlyphIcon className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.5} />
            <span>{data.identity.location}</span>
          </span>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
        <span>{t.footer.integrity}</span>
        <span>&copy; {new Date().getFullYear()} {data.identity.name.toUpperCase()}</span>
      </div>
    </footer>
  );
}
