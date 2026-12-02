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
      className="relative w-full overflow-hidden bg-[#050506] py-8 sm:py-12 select-none space-y-3"
    >
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-[#050506] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-[#050506] to-transparent z-10 pointer-events-none" />

      {/* Ribbon 1: Monumental Display Leftward */}
      <div
        ref={track1Ref}
        className="flex w-max whitespace-nowrap will-change-transform font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-none"
      >
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 mx-4">
            <span className="text-[#f3f2ee]">{item}</span>
            <span className="text-zinc-700 font-light">—</span>
          </div>
        ))}
      </div>

      {/* Ribbon 2: Hollow Outlined Kinetic Rightward */}
      <div
        ref={track2Ref}
        className="flex w-max whitespace-nowrap will-change-transform font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-none"
      >
        {repeatedReversed.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 mx-4">
            <span className="text-stroke-bone">{item}</span>
            <span className="text-zinc-800 text-2xl">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
