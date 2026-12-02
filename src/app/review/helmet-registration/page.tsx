"use client";

import React, { useState } from "react";
import Link from "next/link";

// Exact pixel coordinates measured from untouched 1086x1448 /tp.png alpha silhouette
const MEASURED_SPEC = {
  width: 1086,
  height: 1448,
  crownY: 125,
  widestY: 350,
  widestLeftX: 296,
  widestRightX: 776,
  widestCenterX: 536,
  eyeY: 460,
  chinY: 650,
  chinLeftX: 399,
  chinRightX: 676,
  collarY: 760,
};

export default function HelmetRegistrationPage() {
  const [overlayOpacity, setOverlayOpacity] = useState(85);
  const [splitPercent, setSplitPercent] = useState(100);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [showGrid, setShowGrid] = useState(true);

  const cx = MEASURED_SPEC.widestCenterX + offsetX;
  const eyeY = MEASURED_SPEC.eyeY + offsetY;
  const crownY = MEASURED_SPEC.crownY + offsetY;
  const chinY = MEASURED_SPEC.chinY + offsetY;
  const collarY = MEASURED_SPEC.collarY + offsetY;

  return (
    <main className="min-h-screen bg-[#101114] text-[#DEDDD5] px-5 sm:px-8 py-12 max-w-6xl mx-auto">
      <div className="border-b border-[rgba(166,175,185,0.2)] pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Link
            href="/review"
            className="font-mono text-xs text-[#E04D55] hover:text-[#DEDDD5] inline-block mb-3"
          >
            ← Back to Review Hub
          </Link>
          <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-[-0.03em]">
            Helmet Overlay Registration Calibrator
          </h1>
          <p className="text-sm text-[#A6AFB9] mt-2 max-w-2xl">
            Pre-asset alignment preview using untouched <code className="font-mono text-[#DEDDD5]">/tp.png</code> (1086x1448)
            and measured facial/cranial bounding landmarks. Not a generated placeholder asset.
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 border border-[#C72E36]/40 bg-[#C72E36]/10 text-[#E04D55] shrink-0">
          STATUS: PRE-ASSET REGISTRATION GUIDE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Registration Canvas Stage */}
        <div className="lg:col-span-7 flex flex-col items-center bg-[#16181D] border border-[rgba(166,175,185,0.2)] p-4 sm:p-6">
          <div className="relative w-full max-w-[440px] aspect-[3/4] bg-[#101114] border border-[rgba(166,175,185,0.18)] overflow-hidden">
            {/* Untouched Portrait Base */}
            <img
              src="/tp.png"
              alt="Untouched Sultan Faiz Portrait 1086x1448"
              className="absolute inset-0 w-full h-full object-contain object-bottom"
            />

            {/* Registered Schematic Helmet Envelope (Clippable by split slider) */}
            <svg
              viewBox="0 0 1086 1448"
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{
                opacity: overlayOpacity / 100,
                clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
              }}
            >
              {showGrid && (
                <g stroke="rgba(166,175,185,0.22)" strokeWidth="1" strokeDasharray="6 6">
                  <line x1="0" y1={crownY} x2="1086" y2={crownY} />
                  <line x1="0" y1={eyeY} x2="1086" y2={eyeY} />
                  <line x1="0" y1={chinY} x2="1086" y2={chinY} />
                  <line x1="0" y1={collarY} x2="1086" y2={collarY} />
                  <line x1={cx} y1="0" x2={cx} y2="1448" />
                </g>
              )}

              {/* Outer Protective Helmet Envelope (10-14% radial clearance outside scalp/ears) */}
              <path
                d={`
                  M ${cx - 285} ${eyeY + 35}
                  C ${cx - 295} ${crownY + 40}, ${cx - 190} ${crownY - 68}, ${cx} ${crownY - 70}
                  C ${cx + 190} ${crownY - 68}, ${cx + 295} ${crownY + 40}, ${cx + 285} ${eyeY + 35}
                  L ${cx + 225} ${chinY + 25}
                  L ${cx + 95} ${collarY - 5}
                  L ${cx - 95} ${collarY - 5}
                  L ${cx - 225} ${chinY + 25}
                  Z
                `}
                fill="rgba(38,40,45,0.28)"
                stroke="#DEDDD5"
                strokeWidth="3"
              />

              {/* Crimson Visor Optical Band */}
              <polygon
                points={`
                  ${cx - 245},${eyeY - 25}
                  ${cx - 175},${eyeY - 68}
                  ${cx + 175},${eyeY - 68}
                  ${cx + 245},${eyeY - 25}
                  ${cx + 185},${eyeY + 62}
                  ${cx - 185},${eyeY + 62}
                `}
                fill="rgba(199,46,54,0.18)"
                stroke="#E04D55"
                strokeWidth="3"
              />

              {/* Landmark Dots */}
              <circle cx={cx} cy={crownY} r="7" fill="#E04D55" />
              <circle cx={MEASURED_SPEC.widestLeftX + offsetX} cy={MEASURED_SPEC.widestY + offsetY} r="6" fill="#DEDDD5" />
              <circle cx={MEASURED_SPEC.widestRightX + offsetX} cy={MEASURED_SPEC.widestY + offsetY} r="6" fill="#DEDDD5" />
              <circle cx={cx} cy={eyeY} r="8" fill="#E04D55" />
              <circle cx={cx} cy={chinY} r="7" fill="#DEDDD5" />
            </svg>
          </div>

          <div className="w-full max-w-[440px] flex justify-between pt-3 font-mono text-[10px] text-[#A6AFB9]">
            <span>SOURCE: /tp.png (1086x1448 RGBA)</span>
            <span>SPLIT: {splitPercent}%</span>
          </div>
        </div>

        {/* Registration Controls & Measured Spec Readout */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-5 bg-[#16181D] border border-[rgba(166,175,185,0.2)] space-y-4 font-mono text-xs">
            <h2 className="text-[#E04D55] uppercase tracking-[0.18em]">
              OVERLAY CALIBRATION CONTROLS
            </h2>

            <div>
              <label className="flex justify-between text-[#A6AFB9] mb-1">
                <span>Split Reveal Wipe</span>
                <span className="text-[#DEDDD5]">{splitPercent}%</span>
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                className="w-full accent-[#C72E36]"
              />
            </div>

            <div>
              <label className="flex justify-between text-[#A6AFB9] mb-1">
                <span>Overlay Opacity</span>
                <span className="text-[#DEDDD5]">{overlayOpacity}%</span>
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                className="w-full accent-[#C72E36]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="flex justify-between text-[#A6AFB9] mb-1">
                  <span>Nudge X</span>
                  <span className="text-[#DEDDD5]">{offsetX}px</span>
                </label>
                <input
                  type="range"
                  min={-40}
                  max={40}
                  value={offsetX}
                  onChange={(e) => setOffsetX(Number(e.target.value))}
                  className="w-full accent-[#C72E36]"
                />
              </div>
              <div>
                <label className="flex justify-between text-[#A6AFB9] mb-1">
                  <span>Nudge Y</span>
                  <span className="text-[#DEDDD5]">{offsetY}px</span>
                </label>
                <input
                  type="range"
                  min={-40}
                  max={40}
                  value={offsetY}
                  onChange={(e) => setOffsetY(Number(e.target.value))}
                  className="w-full accent-[#C72E36]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-[#DEDDD5]">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                  className="accent-[#C72E36]"
                />
                <span>Show Landmark Axis Lines</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setOffsetX(0);
                  setOffsetY(0);
                  setOverlayOpacity(85);
                  setSplitPercent(100);
                }}
                className="px-3 py-1 border border-[rgba(166,175,185,0.28)] hover:bg-[#DEDDD5] hover:text-[#101114] transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="p-5 bg-[#16181D] border border-[rgba(166,175,185,0.2)] space-y-2.5 font-mono text-xs">
            <h2 className="text-[#DEDDD5] uppercase tracking-[0.18em]">
              MEASURED /tp.png COORDINATES
            </h2>
            <div className="grid grid-cols-2 gap-y-2 text-[11px] text-[#A6AFB9] tabular-mono">
              <span>Canvas dimensions:</span>
              <span className="text-[#DEDDD5]">1086 x 1448 RGBA</span>
              <span>Head crown apex:</span>
              <span className="text-[#DEDDD5]">y = 125px (8.6%)</span>
              <span>Widest temple span:</span>
              <span className="text-[#DEDDD5]">x = 296..776 (w=481)</span>
              <span>Optical center X:</span>
              <span className="text-[#DEDDD5]">cx = 536px (49.4%)</span>
              <span>Eye/brow visor axis:</span>
              <span className="text-[#E04D55]">y = 460px (31.8%)</span>
              <span>Chin / jawline anchor:</span>
              <span className="text-[#DEDDD5]">y = 650px (44.9%)</span>
              <span>Collar clearance floor:</span>
              <span className="text-[#DEDDD5]">y = 760px (52.5%)</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
