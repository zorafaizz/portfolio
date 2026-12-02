"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

interface VelocityMarqueeProps {
  items?: string[];
}

export function VelocityMarquee({ items: customItems }: VelocityMarqueeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const track1Ref = useRef<HTMLDivElement | null>(null);
  const track2Ref = useRef<HTMLDivElement | null>(null);
  const skewRef = useRef<{ value: number }>({ value: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const track1 = track1Ref.current;
    const track2 = track2Ref.current;
    if (!track1 || !track2) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let xPos1 = 0;
    let xPos2 = 0;
    const baseSpeed = 0.85;
    let currentSpeed = baseSpeed;
    let targetSpeed = baseSpeed;
    let animFrame: number;

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const targetSkew = gsap.utils.clamp(-14, 14, velocity / 160);
        gsap.to(skewRef.current, {
          value: targetSkew,
          duration: 0.25,
          ease: "power2.out",
        });

        targetSpeed = baseSpeed + Math.abs(velocity) * 0.0035;
      },
    });

    const loop = () => {
      if (!document.hidden) {
        currentSpeed += (targetSpeed - currentSpeed) * 0.08;
        targetSpeed += (baseSpeed - targetSpeed) * 0.04;
        skewRef.current.value *= 0.94;

        // Track 1 moves left
        xPos1 -= currentSpeed;
        const halfWidth1 = track1.scrollWidth / 2;
        if (halfWidth1 > 0 && Math.abs(xPos1) >= halfWidth1) xPos1 = 0;
        track1.style.transform = `translate3d(${xPos1}px, 0, 0) skewX(${skewRef.current.value}deg)`;

        // Track 2 moves right
        xPos2 += currentSpeed;
        const halfWidth2 = track2.scrollWidth / 2;
        if (halfWidth2 > 0 && Math.abs(xPos2) >= halfWidth2) xPos2 = 0;
        track2.style.transform = `translate3d(${xPos2 - halfWidth2}px, 0, 0) skewX(${-skewRef.current.value}deg)`;
      }

      animFrame = requestAnimationFrame(loop);
    };

    animFrame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrame);
      st.kill();
    };
  }, []);

  const items = customItems && customItems.length > 0 ? customItems : PORTFOLIO_DATA.marqueeItems;
  const repeated = [...items, ...items];
  const reversed = [...items].reverse();
  const repeatedReversed = [...reversed, ...reversed];

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-y border-white/[0.08] bg-zinc-950/90 py-3 select-none space-y-2"
    >
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none" />

      {/* Ribbon 1: Leftward Direction */}
      <div
        ref={track1Ref}
        className="flex w-max whitespace-nowrap will-change-transform font-mono text-xs tracking-widest text-zinc-400"
      >
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 mx-3">
            <span className="text-zinc-100 uppercase font-semibold">{item}</span>
            <span className="text-emerald-500/50">•</span>
          </div>
        ))}
      </div>

      {/* Ribbon 2: Rightward Direction */}
      <div
        ref={track2Ref}
        className="flex w-max whitespace-nowrap will-change-transform font-mono text-[11px] tracking-wider text-zinc-500"
      >
        {repeatedReversed.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 mx-3">
            <span className="text-zinc-400 uppercase font-normal">{item}</span>
            <span className="text-zinc-700">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
