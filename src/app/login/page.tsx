"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal, Shield, Lock, KeyRound, AlertCircle, ArrowRight, CornerDownLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", username, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Autentikasi root ditolak.");
        setIsLoading(false);
        return;
      }

      router.push("/admin");
    } catch {
      setErrorMsg("Koneksi gateway terputus.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#08080a] text-zinc-100 font-mono flex flex-col justify-between p-6 select-none">
      {/* Top Telemetry Header */}
      <div className="flex items-center justify-between text-xs text-zinc-500 border-b border-white/[0.06] pb-4 max-w-4xl w-full mx-auto">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span className="text-zinc-200 font-semibold tracking-wider">RESTRICTED_ROOT_GATEWAY</span>
        </div>
        <div className="text-[11px] text-zinc-600">
          SECURITY_PROTOCOL // SHA512_PBKDF2
        </div>
      </div>

      {/* Center Terminal Authentication Box */}
      <div className="max-w-md w-full mx-auto my-auto space-y-6">
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Card Top Icon & Title */}
          <div className="space-y-2 border-b border-white/[0.06] pb-4">
            <div className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px]">
              <Lock className="w-3 h-3 text-amber-400" strokeWidth={1.5} />
              <span>TERMINAL ACCESS ONLY</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-100">
              Admin & CMS Authentication
            </h1>
            <p className="text-xs text-zinc-500">
              Kredensial root diperlukan untuk memodifikasi dataset produksi dan CV.
            </p>
          </div>

          {/* Error Notice */}
          {errorMsg && (
            <div className="p-3 rounded border border-rose-500/30 bg-rose-500/10 text-rose-400 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="text-zinc-400 block mb-1.5 flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.5} />
                <span>ROOT_IDENTIFIER (USERNAME)</span>
              </label>
              <input
                type="text"
                required
                autoFocus
                placeholder="faiz"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-950 border border-white/[0.08] rounded-lg p-2.5 text-zinc-100 placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            <div>
              <label className="text-zinc-400 block mb-1.5 flex items-center space-x-1.5">
                <KeyRound className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.5} />
                <span>ROOT_PASSPHRASE</span>
              </label>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-950 border border-white/[0.08] rounded-lg p-2.5 text-zinc-100 placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold flex items-center justify-center space-x-2 transition-all duration-150 disabled:opacity-50"
            >
              {isLoading ? (
                <span>MEMVERIFIKASI KREDENSIAL...</span>
              ) : (
                <>
                  <span>OTORISASI MASUK</span>
                  <CornerDownLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                </>
              )}
            </button>
          </form>

          {/* Hint */}
          <div className="pt-2 border-t border-white/[0.04] text-[10px] text-zinc-600 flex justify-between">
            <span>DEFAULT: faiz // tkj-root-2026</span>
            <span>RESTRICTED ROOT</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-[10px] text-zinc-600 max-w-4xl mx-auto w-full pt-4 border-t border-white/[0.06]">
        PORTFOLIO SYSTEM ROOT GATEWAY // SULTAN FAIZ AR RASYID
      </div>
    </main>
  );
}
