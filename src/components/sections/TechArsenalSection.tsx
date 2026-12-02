"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, TechItem } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import { Icon3DCard } from "@/components/canvas/Icon3DCard";

interface TechArsenalSectionProps {
  technologies?: TechItem[];
}

export function TechArsenalSection({ technologies }: TechArsenalSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const techs =
    technologies && technologies.length > 0
      ? technologies
      : PORTFOLIO_DATA.technologies;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = Array.from(grid.children) as HTMLElement[];
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [techs.length]);

  return (
    <section
      id="arsenal"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-12 gap-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500 block mb-3">
            01 — {t.arsenal.eyebrow}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-[#f3f2ee] uppercase leading-[0.94]">
            {t.arsenal.title}
          </h2>
        </div>

        <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
          {t.arsenal.description}
        </p>
      </div>

      {/* Borderless Hairline Architectural Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-white/[0.09]"
      >
        {techs.map((item, idx) => (
          <Icon3DCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
