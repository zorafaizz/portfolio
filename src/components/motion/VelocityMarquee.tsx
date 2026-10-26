"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export function VelocityMarquee() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const skewRef = useRef<{ value: number }>({ value: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    if (!track) return;

    let xPos = 0;
    const baseSpeed = 0.8;
    let currentSpeed = baseSpeed;
    let targetSpeed = baseSpeed;
    let animFrame: number;

    // Track scroll velocity via ScrollTrigger
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        // Clamp skew between -15 and 15 degrees
        const targetSkew = gsap.utils.clamp(-12, 12, velocity / 180);
        gsap.to(skewRef.current, {
          value: targetSkew,
          duration: 0.3,
          ease: "power2.out",
        });

        // Boost speed with scroll velocity
        targetSpeed = baseSpeed + Math.abs(velocity) * 0.003;
      },
    });

    const loop = () => {
      // Lerp speed back to baseSpeed
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      targetSpeed += (baseSpeed - targetSpeed) * 0.04;

      // Decay skew when scroll stops
      skewRef.current.value *= 0.95;

      xPos -= currentSpeed;
      // Single repetition wrap
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(xPos) >= halfWidth) {
        xPos = 0;
      }

      track.style.transform = `translate3d(${xPos}px, 0, 0) skewX(${skewRef.current.value}deg)`;

      animFrame = requestAnimationFrame(loop);
    };

    animFrame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrame);
      st.kill();
    };
  }, []);

  const items = PORTFOLIO_DATA.marqueeItems;
  // Double list for infinite loop
  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-y border-white/[0.08] bg-zinc-950/80 py-4 select-none"
    >
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        ref={trackRef}
        className="flex whitespace-nowrap will-change-transform font-mono text-xs tracking-widest text-zinc-400"
      >
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 mx-3">
            <span className="text-zinc-200 uppercase font-medium">{item}</span>
            <span className="text-zinc-600">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
