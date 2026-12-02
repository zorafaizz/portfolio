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
      "rounded-lg border border-emerald-500/35 bg-emerald-500/15 hover:border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.14)]",
    fill: "bg-emerald-400",
    top: "text-emerald-400",
    bottom: "text-zinc-950",
  },
  violet: {
    outer:
      "rounded-lg border border-violet-500/35 bg-violet-500/15 hover:border-violet-400",
    fill: "bg-violet-400",
    top: "text-violet-300",
    bottom: "text-zinc-950",
  },
  ghost: {
    outer:
      "rounded-lg border border-white/[0.12] bg-zinc-900/80 hover:border-white/[0.25]",
    fill: "bg-zinc-100",
    top: "text-zinc-200",
    bottom: "text-zinc-950",
  },
  light: {
    outer:
      "rounded-lg border border-zinc-200 bg-zinc-100 hover:border-emerald-400",
    fill: "bg-emerald-400",
    top: "text-zinc-950",
    bottom: "text-zinc-950",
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

    const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });
    const innerXTo = gsap.quickTo(inner, "x", { duration: 0.3, ease: "power3.out" });
    const innerYTo = gsap.quickTo(inner, "y", { duration: 0.3, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(Math.max(-9, Math.min(9, relX * 18)));
      yTo(Math.max(-9, Math.min(9, relY * 16)));
      innerXTo(Math.max(-4, Math.min(4, relX * 8)));
      innerYTo(Math.max(-4, Math.min(4, relY * 8)));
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
      className={`magnetic-btn inline-flex items-center justify-center min-h-[42px] px-4 py-2 font-mono text-xs font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed select-none ${v.outer} ${className}`}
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
