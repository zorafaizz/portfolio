"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let updateTicker: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      updateTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(updateTicker);
      gsap.ticker.lagSmoothing(0);
    }

    const handleScrollTo = (e: Event) => {
      const target = (e as CustomEvent<string>).detail;
      if (!target) return;
      const el = document.querySelector(target) as HTMLElement | null;
      if (!el) return;

      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(el, { duration: 1.05 });
      } else {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    const handleRefresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    window.addEventListener("portfolio-scroll-to", handleScrollTo);
    window.addEventListener("orientationchange", handleRefresh);

    const refreshTimer = setTimeout(handleRefresh, 300);

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(handleRefresh);
    }

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener("portfolio-scroll-to", handleScrollTo);
      window.removeEventListener("orientationchange", handleRefresh);
      if (updateTicker) {
        gsap.ticker.remove(updateTicker);
      }
      if (lenis) {
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
