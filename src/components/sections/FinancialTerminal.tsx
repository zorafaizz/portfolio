"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/lib/i18n";
import {
  OrderflowIcon,
  SignalPulseIcon,
  SlidersGlyphIcon,
  ShieldLockIcon,
  VerifiedMarkIcon,
  AlertTriangleIcon,
  ChartBarsIcon,
} from "@/components/icons/CustomIcons";

export function FinancialTerminal() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"smc" | "crypto" | "calculator">("smc");

  // Interactive Risk Calculator State
  const [accountBalance, setAccountBalance] = useState<number>(10000);
  const [riskPercent, setRiskPercent] = useState<number>(1.0);
  const [stopLossPips, setStopLossPips] = useState<number>(25);
  const [takeProfitPips, setTakeProfitPips] = useState<number>(75);

  const riskAnalysis = useMemo(() => {
    const riskAmount = (accountBalance * riskPercent) / 100;
    const rewardAmount = stopLossPips > 0 ? (riskAmount / stopLossPips) * takeProfitPips : 0;
    const rrRatio = stopLossPips > 0 ? takeProfitPips / stopLossPips : 0;
    // Pip value standard for 1 lot EURUSD = $10 / pip
    const lotSize = stopLossPips > 0 ? riskAmount / (stopLossPips * 10) : 0;
    const isApproved = rrRatio >= 2.5;

    return {
      riskAmount: riskAmount.toFixed(2),
      rewardAmount: rewardAmount.toFixed(2),
      rrRatio: rrRatio.toFixed(2),
      lotSize: lotSize.toFixed(2),
      isApproved,
    };
  }, [accountBalance, riskPercent, stopLossPips, takeProfitPips]);

  return (
    <div className="border border-[rgba(166,175,185,0.2)] bg-[#101114] overflow-hidden text-[#DEDDD5]">
      {/* Terminal Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 border-b border-[rgba(166,175,185,0.16)] bg-[#181A1F] gap-3">
        <div className="flex items-center space-x-3">
          <SignalPulseIcon className="w-4 h-4 text-[#E04D55]" strokeWidth={1.5} />
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#DEDDD5]">
                {t.financial.title}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 bg-[#C72E36]/15 text-[#E04D55] border border-[#C72E36]/35">
                {t.financial.badge}
              </span>
            </div>
            <p className="font-mono text-[11px] text-[#A6AFB9]">
              {t.financial.subtitle}
            </p>
          </div>
        </div>

        {/* Live Ticker Strip */}
        <div className="flex items-center space-x-2.5 font-mono text-[11px] tabular-mono">
          <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#101114] border border-[rgba(166,175,185,0.16)]">
            <span className="text-[#A6AFB9]">XAUUSD</span>
            <span className="text-[#DEDDD5] font-medium">2,748.20</span>
          </div>
          <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#101114] border border-[rgba(166,175,185,0.16)]">
            <span className="text-[#A6AFB9]">BTCUSD</span>
            <span className="text-[#E04D55] font-medium">68,420</span>
          </div>
          <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#101114] border border-[rgba(166,175,185,0.16)]">
            <span className="text-[#A6AFB9]">EURUSD</span>
            <span className="text-[#DEDDD5] font-medium">1.0824</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[rgba(166,175,185,0.16)] bg-[#16181D] px-5 overflow-x-auto text-xs font-mono">
        <button
          onClick={() => setActiveTab("smc")}
          className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
            activeTab === "smc"
              ? "border-[#C72E36] text-[#DEDDD5]"
              : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
          }`}
        >
          <OrderflowIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{t.financial.tabs.smc}</span>
        </button>
        <button
          onClick={() => setActiveTab("calculator")}
          className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
            activeTab === "calculator"
              ? "border-[#C72E36] text-[#DEDDD5]"
              : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
          }`}
        >
          <SlidersGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{t.financial.tabs.calculator}</span>
        </button>
        <button
          onClick={() => setActiveTab("crypto")}
          className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
            activeTab === "crypto"
              ? "border-[#C72E36] text-[#DEDDD5]"
              : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
          }`}
        >
          <ChartBarsIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{t.financial.tabs.crypto}</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-5 sm:p-6">
        {/* TAB 1: SMC LIQUIDITY MAPPING */}
        {activeTab === "smc" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                  1. ASIAN SESSION LIQUIDITY SWEEP
                </span>
                <p className="text-xs text-[#A6AFB9] leading-relaxed">
                  Pasar London Open sering merekayasa penembusan palsu (Judas Swing) di atas Asian High atau di bawah Asian Low untuk mengambil likuiditas pending stop orders sebelum ekspansi sebenarnya.
                </p>
                <div className="pt-2 font-mono text-[10px] text-[#A6AFB9] border-t border-[rgba(166,175,185,0.12)]">
                  TRIGGER: Rejection wick + MSS (Market Structure Shift) M5
                </div>
              </div>

              <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                  2. FAIR VALUE GAP (FVG) MITIGATION
                </span>
                <p className="text-xs text-[#A6AFB9] leading-relaxed">
                  Ketidakseimbangan harga (imbalance 3-candle) yang ditinggalkan oleh order institusional. Titik masuk presisi dieksekusi saat harga kembali mengisi 50% Consequent Encroachment (CE).
                </p>
                <div className="pt-2 font-mono text-[10px] text-[#A6AFB9] border-t border-[rgba(166,175,185,0.12)]">
                  ENTRY: 50% CE level with limit order
                </div>
              </div>

              <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                  3. STRICT ASYMMETRICAL RR
                </span>
                <p className="text-xs text-[#A6AFB9] leading-relaxed">
                  Tidak pernah mengeksekusi perdagangan dengan rasio potensi keuntungan berbanding risiko di bawah 1:2.5. Keuntungan diukur secara matematis, bukan harapan emosional.
                </p>
                <div className="pt-2 font-mono text-[10px] text-[#A6AFB9] border-t border-[rgba(166,175,185,0.12)]">
                  MIN RR: 1:2.5 | TARGET: 1:3.5+
                </div>
              </div>
            </div>

            <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] font-mono text-xs text-[#A6AFB9] space-y-2">
              <div className="flex items-center space-x-2 text-[#DEDDD5] font-semibold">
                <ShieldLockIcon className="w-4 h-4 text-[#E04D55]" strokeWidth={1.5} />
                <span>ATURAN INVALIDASI (ZERO HOPE TRADING):</span>
              </div>
              <p>• Jika penutupan candle menembus Swing Invalidation Point, posisi otomatis ditutup via hard Stop Loss tanpa campur tangan manual.</p>
              <p>• Dilarang membuka posisi baru 15 menit menjelang rilis data high-impact: US CPI, Core PCE, Non-Farm Payrolls (NFP), dan keputusan FOMC.</p>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE CALCULATOR */}
        {activeTab === "calculator" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Calculator Inputs */}
              <div className="space-y-4 font-mono text-xs">
                <div>
                  <label className="text-zinc-400 block mb-1.5 flex items-center justify-between">
                    <span>{t.financial.calcBalance}</span>
                    <span className="text-zinc-200 font-semibold">${accountBalance.toLocaleString()}</span>
                  </label>
                  <input
                    type="range"
                    min="1000"
                    max="100000"
                    step="1000"
                    value={accountBalance}
                    onChange={(e) => setAccountBalance(Number(e.target.value))}
                    className="w-full accent-[#C72E36] h-1.5 bg-[#26282D] cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-[#A6AFB9] block mb-1.5 flex items-center justify-between">
                    <span>{t.financial.calcRiskPct}</span>
                    <span className="text-[#E04D55] font-semibold tabular-mono">{riskPercent.toFixed(1)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0.25"
                    max="2.0"
                    step="0.25"
                    value={riskPercent}
                    onChange={(e) => setRiskPercent(Number(e.target.value))}
                    className="w-full accent-[#C72E36] h-1.5 bg-[#26282D] cursor-pointer"
                  />
                  <span className="text-[10px] text-[#A6AFB9]">{t.financial.calcRiskHint}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="text-[#A6AFB9] block mb-1">{t.financial.calcSl}</label>
                    <input
                      type="number"
                      min="5"
                      max="200"
                      value={stopLossPips}
                      onChange={(e) => setStopLossPips(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-[#181A1F] border border-[rgba(166,175,185,0.22)] p-2 text-[#DEDDD5] font-mono text-xs focus:outline-none focus:border-[#E04D55]"
                    />
                  </div>
                  <div>
                    <label className="text-[#A6AFB9] block mb-1">{t.financial.calcTp}</label>
                    <input
                      type="number"
                      min="10"
                      max="600"
                      value={takeProfitPips}
                      onChange={(e) => setTakeProfitPips(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-[#181A1F] border border-[rgba(166,175,185,0.22)] p-2 text-[#DEDDD5] font-mono text-xs focus:outline-none focus:border-[#E04D55]"
                    />
                  </div>
                </div>
              </div>

              {/* Calculator Output Telemetry */}
              <div className="p-5 border border-[rgba(166,175,185,0.18)] bg-[#16181D] font-mono text-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[rgba(166,175,185,0.14)] mb-4">
                    <span className="text-[#A6AFB9]">{t.financial.calcTelemetryTitle}</span>
                    {riskAnalysis.isApproved ? (
                      <span className="inline-flex items-center space-x-1 text-[#DEDDD5] text-[10px] px-2 py-0.5 bg-[#26282D] border border-[rgba(222,221,213,0.3)]">
                        <VerifiedMarkIcon className="w-3 h-3 text-[#E04D55]" strokeWidth={1.5} />
                        <span>{t.financial.calcApproved}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-[#E04D55] text-[10px] px-2 py-0.5 bg-[#C72E36]/15 border border-[#C72E36]/35">
                        <AlertTriangleIcon className="w-3 h-3" strokeWidth={1.5} />
                        <span>{t.financial.calcRejected}</span>
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs tabular-mono">
                    <div>
                      <span className="text-[#A6AFB9] block">{t.financial.calcRiskStake}</span>
                      <span className="text-lg font-semibold text-[#DEDDD5]">${riskAnalysis.riskAmount}</span>
                    </div>
                    <div>
                      <span className="text-[#A6AFB9] block">{t.financial.calcReward}</span>
                      <span className="text-lg font-semibold text-[#E04D55]">${riskAnalysis.rewardAmount}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">{t.financial.calcRR}</span>
                      <span className="text-lg font-semibold text-zinc-200">1 : {riskAnalysis.rrRatio}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">{t.financial.calcLotSize}</span>
                      <span className="text-lg font-semibold text-zinc-200">{riskAnalysis.lotSize} Lots</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] text-[10px] text-zinc-500">
                  {t.financial.calcNote}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CRYPTO ON-CHAIN */}
        {activeTab === "crypto" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs tabular-mono">
              <div className="p-3 border border-[rgba(166,175,185,0.16)] bg-[#16181D]">
                <span className="text-[#A6AFB9] block">EXCHANGE NETFLOW (7D)</span>
                <span className="text-[#E04D55] font-semibold text-base">-14,280 BTC</span>
                <span className="text-[#A6AFB9] text-[10px] block mt-0.5">Outflow / Akumulasi Cold Storage</span>
              </div>
              <div className="p-3 border border-[rgba(166,175,185,0.16)] bg-[#16181D]">
                <span className="text-[#A6AFB9] block">FUTURES FUNDING RATE</span>
                <span className="text-[#DEDDD5] font-semibold text-base">+0.0082%</span>
                <span className="text-[#A6AFB9] text-[10px] block mt-0.5">Netral / Tidak Terlalu Overheated</span>
              </div>
              <div className="p-3 border border-[rgba(166,175,185,0.16)] bg-[#16181D]">
                <span className="text-[#A6AFB9] block">SOPR (SPENT OUTPUT PROFIT)</span>
                <span className="text-[#DEDDD5] font-semibold text-base">1.042</span>
                <span className="text-[#A6AFB9] text-[10px] block mt-0.5">Holder dalam posisi profit</span>
              </div>
            </div>

            <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] font-mono text-xs text-[#A6AFB9] space-y-2">
              <span className="text-[#E04D55] font-semibold block">Prinsip Analisis Siklus Pasar Aset Digital:</span>
              <p>1. Membedah siklus 4 tahunan pasca-Halving: Akumulasi institusi, ekspansi likuiditas global, dan fase distribusi parabola.</p>
              <p>2. Menghindari chasing pump pada altcoin berkapitalisasi rendah tanpa dasar likuiditas atau metrik on-chain yang terverifikasi.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
