"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type PortalVariant = "velocity-ribbon" | "iris-portal" | "split-slash";

interface KineticPortalTransitionProps {
  variant: PortalVariant;
  items?: string[];
  labelLeft?: string;
  labelRight?: string;
}

const DEFAULT_TOKENS = [
  "WIREGUARD",
  "20.0 TPS",
  "RUST SYSTEMS",
  "AI ROUTER",
  "LINUX KERNEL",
  "SMC TELEMETRY",
  "UNBOUND DOH",
];

export function KineticPortalTransition({
  variant,
  items,
  labelLeft = "CORE",
  labelRight = "SYSTEMS",
}: KineticPortalTransitionProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackARef = useRef<HTMLDivElement | null>(null);
  const trackBRef = useRef<HTMLDivElement | null>(null);
  const irisRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);
  const slashBeamRef = useRef<HTMLDivElement | null>(null);

  const tokens = items && items.length > 0 ? items : DEFAULT_TOKENS;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (variant === "velocity-ribbon" && trackARef.current && trackBRef.current) {
        const skewSetterA = gsap.quickTo(trackARef.current, "skewX", {
          duration: 0.35,
          ease: "power2.out",
        });
        const skewSetterB = gsap.quickTo(trackBRef.current, "skewX", {
          duration: 0.35,
          ease: "power2.out",
        });

        gsap.to(trackARef.current, {
          xPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        gsap.to(trackBRef.current, {
          xPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = Math.max(-10, Math.min(10, self.getVelocity() / -220));
            skewSetterA(v);
            skewSetterB(-v);
          },
          onLeave: () => {
            skewSetterA(0);
            skewSetterB(0);
          },
          onLeaveBack: () => {
            skewSetterA(0);
            skewSetterB(0);
          },
        });
      }

      if (variant === "iris-portal" && irisRef.current && wordRef.current) {
        const isDesktop = window.innerWidth >= 1024;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: isDesktop ? "top top" : "top 80%",
            end: isDesktop ? "+=55%" : "bottom 35%",
            pin: isDesktop,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          irisRef.current,
          { clipPath: "circle(14% at 50% 50%)" },
          { clipPath: "circle(115% at 50% 50%)", ease: "power2.inOut" },
          0
        ).fromTo(
          wordRef.current,
          { scale: 0.72, opacity: 0.35 },
          { scale: 1.55, opacity: 1, ease: "power2.out" },
          0
        );
      }

      if (variant === "split-slash" && trackARef.current && trackBRef.current) {
        gsap.fromTo(
          trackARef.current,
          { xPercent: 14, opacity: 0.2 },
          {
            xPercent: -12,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              end: "bottom 20%",
              scrub: 0.55,
            },
          }
        );

        gsap.fromTo(
          trackBRef.current,
          { xPercent: -14, opacity: 0.2 },
          {
            xPercent: 12,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              end: "bottom 20%",
              scrub: 0.55,
            },
          }
        );

        if (slashBeamRef.current) {
          gsap.fromTo(
            slashBeamRef.current,
            { scaleX: 0.15, opacity: 0.3 },
            {
              scaleX: 1,
              opacity: 0.9,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top 85%",
                end: "center 40%",
                scrub: 0.5,
              },
            }
          );
        }
      }
    }, root);

    return () => ctx.revert();
  }, [variant]);

  if (variant === "velocity-ribbon") {
    const repeated = [...tokens, ...tokens, ...tokens];
    return (
      <div
        ref={rootRef}
        aria-hidden="true"
        className="relative w-full py-10 sm:py-16 overflow-hidden select-none bg-[#09090b]"
      >
        {/* Tilted dual full-bleed kinetic bands reacting to scroll velocity */}
        <div className="space-y-2 sm:space-y-3 -rotate-2 scale-[1.04]">
          <div
            ref={trackARef}
            className="flex items-center whitespace-nowrap gap-6 sm:gap-10 will-change-transform"
          >
            {repeated.map((tok, i) => (
              <span
                key={`a-${i}`}
                className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight inline-flex items-center gap-6 sm:gap-10"
              >
                <span className={i % 2 === 0 ? "text-[#f4f4f5]" : "text-[#10b981]"}>
                  {tok}
                </span>
                <span className="text-[#8b5cf6] text-xl sm:text-3xl">✦</span>
              </span>
            ))}
          </div>

          <div
            ref={trackBRef}
            className="-ml-[35%] flex items-center whitespace-nowrap gap-6 sm:gap-10 will-change-transform"
          >
            {repeated.map((tok, i) => (
              <span
                key={`b-${i}`}
                className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight inline-flex items-center gap-6 sm:gap-10"
              >
                <span className={i % 2 === 0 ? "text-[#a78bfa]/80" : "text-zinc-500"}>
                  {tok}
                </span>
                <span className="text-[#10b981]/80 text-lg sm:text-2xl">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "iris-portal") {
    return (
      <div
        ref={rootRef}
        aria-hidden="true"
        className="relative w-full h-[46dvh] sm:h-[58dvh] lg:h-[86svh] overflow-hidden bg-[#09090b] flex items-center justify-center select-none"
      >
        <div
          ref={irisRef}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.28) 0%, rgba(139,92,246,0.24) 42%, rgba(9,9,11,0.98) 76%)",
          }}
        >
          <div className="w-[62vw] max-w-[620px] aspect-square rounded-full bg-gradient-to-tr from-[#10b981]/20 via-[#8b5cf6]/15 to-transparent blur-3xl pointer-events-none" />
        </div>

        <div
          ref={wordRef}
          className="relative z-10 font-display text-[17vw] sm:text-[15vw] lg:text-[13vw] font-bold tracking-[-0.03em] leading-none bg-gradient-to-r from-[#f4f4f5] via-[#10b981] to-[#a78bfa] bg-clip-text text-transparent will-change-transform"
        >
          {labelLeft}
        </div>
      </div>
    );
  }

  // variant === "split-slash"
  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="relative w-full py-16 sm:py-24 overflow-hidden bg-[#09090b] select-none flex flex-col justify-center items-center"
    >
      <div
        ref={slashBeamRef}
        className="pointer-events-none absolute w-[125vw] h-[3px] -rotate-6 bg-gradient-to-r from-transparent via-[#10b981] to-[#8b5cf6] opacity-75 blur-[1px]"
      />

      <div
        ref={trackARef}
        className="font-display text-[14vw] sm:text-[11vw] font-bold tracking-[-0.03em] leading-[0.9] text-[#f4f4f5] whitespace-nowrap will-change-transform"
      >
        {labelLeft}
      </div>
      <div
        ref={trackBRef}
        className="font-display text-[14vw] sm:text-[11vw] font-bold tracking-[-0.03em] leading-[0.9] bg-gradient-to-r from-[#10b981] via-[#34d399] to-[#8b5cf6] bg-clip-text text-transparent whitespace-nowrap will-change-transform"
      >
        {labelRight}
      </div>
    </div>
  );
}
