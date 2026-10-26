"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import gsap from "gsap";
import { Terminal, Shield, Cpu, Activity, Play, X } from "lucide-react";

export function AnimeIntroPreloader() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bootLog, setBootLog] = useState<string>("SYSTEM_IDLE");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const topDoorRef = useRef<HTMLDivElement | null>(null);
  const bottomDoorRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const startIntro = useCallback(() => {
    setIsVisible(true);
    setProgress(0);

    const container = containerRef.current;
    const topDoor = topDoorRef.current;
    const bottomDoor = bottomDoorRef.current;
    const title = titleRef.current;

    // Reset doors position
    if (topDoor && bottomDoor) {
      gsap.set(topDoor, { yPercent: 0 });
      gsap.set(bottomDoor, { yPercent: 0 });
    }

    if (tlRef.current) tlRef.current.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        setIsVisible(false);
        try {
          sessionStorage.setItem("portfolio_intro_seen", "true");
        } catch {}
      },
    });

    tlRef.current = tl;

    // 0.0s - 1.5s: Boot Sequence logs
    const logs = [
      "INITIALIZING TKJ-KERNEL 6.8 // x86_64_SMP",
      "MOUNTING ROOT_VFS: /dev/nvme0n1p2 [EXT4_RW]",
      "WIREGUARD_TUNNEL: wg0 INTERFACE UP [ChaCha20]",
      "UNBOUND_DOH_RESOLVER: 127.0.0.1:5335 BOUND",
      "MINECRAFT_TICK_ENGINE: FOLIA_ASYNC_CHUNKS [20.00 TPS]",
      "SYSTEM_READY // SULTAN FAIZ AR RASYID",
    ];

    logs.forEach((log, i) => {
      tl.add(() => {
        setBootLog(log);
      }, i * 0.25);
    });

    // Progress counter (0 to 100%) from 1.5s to 3.2s
    const progressObj = { val: 0 };
    tl.to(
      progressObj,
      {
        val: 100,
        duration: 1.7,
        ease: "power2.inOut",
        onUpdate: () => {
          setProgress(Math.round(progressObj.val));
        },
      },
      1.5
    );

    // 3.2s - 4.4s: Lock title in center with flash
    if (title) {
      tl.fromTo(
        title,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" },
        3.2
      );
    }

    // 4.5s - 5.0s: Mecha Shutter Doors Open
    if (topDoor && bottomDoor) {
      tl.to(
        topDoor,
        {
          yPercent: -100,
          duration: 0.7,
          ease: "expo.inOut",
        },
        4.5
      );
      tl.to(
        bottomDoor,
        {
          yPercent: 100,
          duration: 0.7,
          ease: "expo.inOut",
        },
        4.5
      );
    }
  }, []);

  const skipIntro = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.kill();
    }
    const topDoor = topDoorRef.current;
    const bottomDoor = bottomDoorRef.current;

    if (topDoor && bottomDoor) {
      gsap.to([topDoor, bottomDoor], {
        yPercent: (i) => (i === 0 ? -100 : 100),
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => {
          setIsVisible(false);
          try {
            sessionStorage.setItem("portfolio_intro_seen", "true");
          } catch {}
        },
      });
    } else {
      setIsVisible(false);
      try {
        sessionStorage.setItem("portfolio_intro_seen", "true");
      } catch {}
    }
  }, []);

  // Check sessionStorage on mount
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem("portfolio_intro_seen");
      if (!seen) {
        startIntro();
      }
    } catch {
      startIntro();
    }

    const handleReplay = () => {
      startIntro();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        skipIntro();
      }
    };

    window.addEventListener("replay-portfolio-intro", handleReplay);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("replay-portfolio-intro", handleReplay);
      window.removeEventListener("keydown", handleKeyDown);
      if (tlRef.current) tlRef.current.kill();
    };
  }, [startIntro, skipIntro]);

  // Audio / Frequency Waveform Canvas Simulation
  useEffect(() => {
    if (!isVisible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    canvas.width = 400;
    canvas.height = 80;

    const renderWave = (time: number) => {
      animId = requestAnimationFrame(renderWave);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(16, 185, 129, 0.6)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();

      const centerY = canvas.height / 2;
      const bars = 48;
      const step = canvas.width / bars;

      for (let i = 0; i < bars; i++) {
        const x = i * step;
        const freq = Math.sin(time * 0.006 + i * 0.3) * Math.cos(time * 0.003 + i * 0.15);
        const amp = Math.abs(freq) * (canvas.height * 0.42);

        ctx.moveTo(x, centerY - amp);
        ctx.lineTo(x, centerY + amp);
      }
      ctx.stroke();
    };

    animId = requestAnimationFrame(renderWave);
    return () => cancelAnimationFrame(animId);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden font-mono"
    >
      {/* Top Shutter Door */}
      <div
        ref={topDoorRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#08080a] border-b border-emerald-500/20 z-10 flex flex-col justify-between p-6 will-change-transform"
      >
        {/* Top Diagnostic Telemetry Bar */}
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>DIAGNOSTIC_BOOT // TACTICAL_ACTIVE</span>
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">システム起動 // 構造解析</span>
          </div>

          <div className="text-[11px] text-zinc-600 hidden sm:block">
            SECURITY CLEARANCE: ROOT_LEVEL_4
          </div>
        </div>

        {/* Japanese Mecha Graphic Sub-Text */}
        <div className="text-right text-[11px] text-zinc-600 font-light tracking-widest">
          神経接続完了 // 高速演算ルーチン確立
        </div>
      </div>

      {/* Bottom Shutter Door */}
      <div
        ref={bottomDoorRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#08080a] border-t border-emerald-500/20 z-10 flex flex-col justify-between p-6 will-change-transform"
      >
        {/* Frequency Waveform Canvas Center Bottom */}
        <div className="flex justify-center items-center w-full pt-4">
          <canvas ref={canvasRef} className="w-[300px] h-[60px] opacity-75" />
        </div>

        {/* Bottom Status Bar & Skip Button */}
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center space-x-2 text-[11px]">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span className="text-zinc-300 truncate max-w-xs sm:max-w-md">{bootLog}</span>
          </div>

          <button
            onClick={skipIntro}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.12] bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs transition-colors shadow-lg"
          >
            <span>LEWATI INTRO // ESC</span>
            <X className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Center Cinematic Overlay Elements */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none p-6">
        {/* Giant Percentage Counter */}
        <div className="font-mono text-7xl sm:text-9xl md:text-[11rem] font-bold tracking-tighter text-zinc-100 select-none">
          {progress.toString().padStart(2, "0")}
          <span className="text-emerald-400 text-4xl sm:text-6xl md:text-7xl font-light ml-2">
            %
          </span>
        </div>

        {/* Typographic Identity Lockup */}
        <div ref={titleRef} className="text-center mt-6 space-y-2">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-100">
            SULTAN FAIZ AR RASYID
          </h2>
          <div className="flex items-center justify-center space-x-3 text-xs sm:text-sm font-mono text-zinc-400">
            <span className="text-emerald-400">SYSTEMS ARCHITECT</span>
            <span className="text-zinc-600">//</span>
            <span>GRADE 12 SMK TKJ</span>
            <span className="text-zinc-600">//</span>
            <span className="text-zinc-400">20.0 TPS CORE</span>
          </div>
        </div>

        {/* Background Coordinate Crosshair Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
          <div className="w-[500px] h-[500px] border border-white/[0.08] rounded-full flex items-center justify-center">
            <div className="w-[350px] h-[350px] border border-emerald-500/20 border-dashed rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
