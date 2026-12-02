"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, PortfolioData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { BrandMark } from "@/components/icons/BrandMark";
import { MagneticButton } from "@/components/motion/MagneticButton";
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
        wordmark.querySelectorAll(".footer-char"),
        { y: 50, opacity: 0.15, rotate: -6 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          stagger: 0.04,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: footer,
            start: "top 80%",
            end: "bottom 92%",
            scrub: 0.5,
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
    } catch {}
  };

  const githubUrl = data.cv.personal.github.startsWith("http")
    ? data.cv.personal.github
    : `https://${data.cv.personal.github}`;
  const githubLabel = data.cv.personal.github.replace(/^https?:\/\//, "");

  return (
    <footer
      id="specs"
      ref={footerRef}
      className="relative w-full pt-24 pb-12 px-5 sm:px-10 bg-[#09090b] text-[#f4f4f5] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Spec Telemetry Band (No Boxes) */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center justify-between mb-10 gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#10b981]">
              05 // {t.footer.specTitle}
            </span>

            <MagneticButton
              variant="violet"
              onClick={copyTelemetrySpec}
              icon={
                copied ? (
                  <CheckGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <CopyGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                )
              }
            >
              {copied ? t.footer.copiedBtn : t.footer.copyBtn}
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-mono text-xs">
            {data.systemSpecs.map((specCat, idx) => (
              <div key={idx} className="space-y-4 p-5 rounded-3xl bg-white/[0.02]">
                <span className="text-[10px] font-semibold text-[#10b981] uppercase tracking-[0.22em] block">
                  {specCat.category}
                </span>
                <div className="space-y-3 text-[11px]">
                  {specCat.items.map((item, iIdx) => (
                    <div key={iIdx}>
                      <span className="text-zinc-500 block text-[10px]">{item.key}</span>
                      <span className="text-[#f4f4f5] font-medium block truncate mt-0.5 tabular-mono">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monumental Cartoonish Kinetic Closing Signature */}
        <div className="py-8 overflow-hidden">
          <div
            ref={wordmarkRef}
            className="font-display text-[11.5vw] sm:text-[10vw] font-bold leading-[0.95] tracking-[-0.025em] select-none"
          >
            {data.identity.name.split(" ").slice(0, 2).join(" ").split("").map((ch, idx) => (
              <span
                key={idx}
                className={`footer-char kinetic-char inline-block ${
                  idx >= 7 ? "text-[#10b981]" : "text-[#f4f4f5]"
                }`}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </div>
        </div>

        {/* Closing Links */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-3 text-[#f4f4f5]">
            <BrandMark className="w-5 h-5 text-[#f4f4f5]" />
            <span className="uppercase tracking-[0.2em] text-[11px]">{t.footer.roleTag}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[11px]">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-zinc-200 hover:text-[#10b981] transition-colors"
            >
              {githubLabel}
            </a>

            <a
              href={`mailto:${data.cv.personal.email}`}
              className="inline-flex items-center gap-1.5 editorial-link text-zinc-200 hover:text-[#10b981] transition-colors"
            >
              <MailGlyphIcon className="w-3.5 h-3.5 text-[#10b981]" strokeWidth={1.5} />
              <span>{data.cv.personal.email}</span>
            </a>

            <Link
              href="/review"
              className="editorial-link text-violet-400 hover:text-white transition-colors"
            >
              /review
            </Link>

            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <PinGlyphIcon className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} />
              <span>{data.identity.location}</span>
            </span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          <span>{t.footer.integrity}</span>
          <span>&copy; {new Date().getFullYear()} {data.identity.name}</span>
        </div>
      </div>
    </footer>
  );
}
