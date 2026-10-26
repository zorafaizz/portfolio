"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  autoplay?: boolean;
  delay?: number;
  duration?: number;
}

const CHARS = "ABCDEF0123456789_#*+<>~-[]{}";

export function ScrambleText({
  text,
  className = "",
  triggerOnHover = true,
  autoplay = true,
  delay = 0,
  duration = 800,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState<string>(text);
  const isScramblingRef = useRef<boolean>(false);
  const frameRef = useRef<number | null>(null);

  const startScramble = useCallback(() => {
    if (isScramblingRef.current) return;
    isScramblingRef.current = true;

    const startTime = performance.now();
    const length = text.length;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const revealedLength = Math.floor(progress * length);

      let scrambled = "";
      for (let i = 0; i < length; i++) {
        if (text[i] === " ") {
          scrambled += " ";
        } else if (i < revealedLength) {
          scrambled += text[i];
        } else {
          scrambled += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(scrambled);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
        isScramblingRef.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, duration]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;
    if (autoplay) {
      if (delay > 0) {
        timeoutId = setTimeout(() => {
          startScramble();
        }, delay);
      } else {
        startScramble();
      }
    } else {
      setDisplayText(text);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      isScramblingRef.current = false;
    };
  }, [autoplay, delay, startScramble, text]);

  return (
    <span
      className={`font-mono select-none transition-colors duration-150 ${className}`}
      onMouseEnter={() => {
        if (triggerOnHover) startScramble();
      }}
      title={text}
    >
      {displayText}
    </span>
  );
}
