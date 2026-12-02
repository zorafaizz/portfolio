"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export type MagneticVariant = "emerald" | "cyan" | "violet" | "ghost" | "light";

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

const CRYO_CYAN_STYLE = {
  outer:
    "rounded-lg border border-sky-400/35 bg-sky-400/12 hover:border-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.12)]",
  fill: "bg-sky-300",
  top: "text-sky-300",
  bottom: "text-slate-950",
};

const VARIANT_CLASSES: Record<
  MagneticVariant,
  { outer: string; fill: string; top: string; bottom: string }
> = {
  emerald: CRYO_CYAN_STYLE,
  cyan: CRYO_CYAN_STYLE,
  violet: {
    outer:
      "rounded-lg border border-slate-300/30 bg-slate-200/10 hover:border-slate-200",
    fill: "bg-slate-100",
    top: "text-slate-200",
    bottom: "text-slate-950",
  },
  ghost: {
    outer:
      "rounded-lg border border-slate-200/[0.12] bg-slate-900/80 hover:border-slate-200/[0.26]",
    fill: "bg-slate-100",
    top: "text-slate-200",
    bottom: "text-slate-950",
  },
  light: {
    outer:
      "rounded-lg border border-slate-200 bg-slate-100 hover:border-sky-400",
    fill: "bg-sky-400",
    top: "text-slate-950",
    bottom: "text-slate-950",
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
