"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export type MagneticVariant = "emerald" | "violet" | "ghost" | "light";

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: MagneticVariant;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  ariaPressed?: boolean;
  testId?: string;
  icon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<
  MagneticVariant,
  { outer: string; fill: string; top: string; bottom: string }
> = {
  emerald: {
    outer:
      "bg-[#10b981] text-[#09090b] shadow-[0_0_28px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]",
    fill: "bg-[#f4f4f5]",
    top: "text-[#09090b]",
    bottom: "text-[#09090b]",
  },
  violet: {
    outer:
      "bg-[#8b5cf6] text-[#f4f4f5] shadow-[0_0_28px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.45)]",
    fill: "bg-[#10b981]",
    top: "text-[#f4f4f5]",
    bottom: "text-[#09090b]",
  },
  ghost: {
    outer:
      "bg-white/[0.06] backdrop-blur-md text-[#f4f4f5] hover:shadow-[0_0_32px_rgba(139,92,246,0.35)]",
    fill: "bg-gradient-to-r from-[#10b981] to-[#8b5cf6]",
    top: "text-[#f4f4f5]",
    bottom: "text-[#09090b]",
  },
  light: {
    outer:
      "bg-[#f4f4f5] text-[#09090b] shadow-[0_0_24px_rgba(244,244,245,0.18)] hover:shadow-[0_0_36px_rgba(16,185,129,0.45)]",
    fill: "bg-[#10b981]",
    top: "text-[#09090b]",
    bottom: "text-[#09090b]",
  },
};

export function MagneticButton({
  children,
  variant = "emerald",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
  ariaPressed,
  testId,
  icon,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const inner = innerRef.current;
    if (!btn || !inner || disabled) return;

    const canHover = window.matchMedia("(hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    const xTo = gsap.quickTo(btn, "x", { duration: 0.38, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.38, ease: "power3.out" });
    const innerXTo = gsap.quickTo(inner, "x", { duration: 0.32, ease: "power3.out" });
    const innerYTo = gsap.quickTo(inner, "y", { duration: 0.32, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(Math.max(-10, Math.min(10, relX * 20)));
      yTo(Math.max(-10, Math.min(10, relY * 18)));
      innerXTo(Math.max(-5, Math.min(5, relX * 10)));
      innerYTo(Math.max(-5, Math.min(5, relY * 9)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      innerXTo(0);
      innerYTo(0);
    };

    btn.addEventListener("pointermove", onMove, { passive: true });
    btn.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
    };
  }, [disabled]);

  const v = VARIANT_CLASSES[variant];

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      data-testid={testId}
      className={`magnetic-btn inline-flex items-center justify-center min-h-[48px] px-6 py-3 font-display font-bold tracking-[-0.01em] text-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed select-none ${v.outer} ${className}`}
    >
      <span aria-hidden="true" className={`magnetic-btn__fill ${v.fill}`} />
      <span ref={innerRef} className="relative z-10 inline-flex items-center justify-center overflow-hidden">
        <span className={`magnetic-btn__slot-top ${v.top}`}>
          {icon}
          <span>{children}</span>
        </span>
        <span aria-hidden="true" className={`magnetic-btn__slot-bottom ${v.bottom}`}>
          {icon}
          <span>{children}</span>
        </span>
      </span>
    </button>
  );
}
