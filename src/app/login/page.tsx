"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Shield, Lock, KeyRound, AlertCircle, CornerDownLeft, Clock } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lockoutSeconds, setLockoutSeconds] = useState(0);

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const interval = setInterval(() => {
      setLockoutSeconds((prev) => {
        if (prev <= 1) {
          setErrorMsg("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutSeconds]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutSeconds > 0) return;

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
        if (data.remainingSeconds) {
          setLockoutSeconds(data.remainingSeconds);
        }
        setErrorMsg(data.error || "Autentikasi root ditolak.");
        setIsLoading(false);
        return;
      }

      // Store token in localStorage as backup for non-cookie HTTP transports
      if (data.token) {
        try {
          localStorage.setItem("admin_token", data.token);
        } catch {}
      }

      // Hard navigation to ensure full session state is loaded
      window.location.href = "/admin";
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
          SECURITY_PROTOCOL // SHA512_PBKDF2_STRICT
        </div>
      </div>

      {/* Center Terminal Authentication Box */}
      <div className="max-w-md w-full mx-auto my-auto space-y-6">
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Card Top Icon & Title */}
          <div className="space-y-2 border-b border-white/[0.06] pb-4">
            <div className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px]">
              <Lock className="w-3 h-3 text-amber-400" strokeWidth={1.5} />
              <span>RESTRICTED ACCESS</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-100">
              Admin & CMS Authentication
            </h1>
            <p className="text-xs text-zinc-500">
              Otorisasi root diperlukan untuk memodifikasi dataset produksi, CV, dan arsitektur sistem.
            </p>
          </div>

          {/* Error / Lockout Notice */}
          {errorMsg && (
            <div className="p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs flex items-start space-x-2.5">
              {lockoutSeconds > 0 ? (
                <Clock className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0 animate-spin" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
              )}
              <div className="space-y-1">
                <span>{errorMsg}</span>
                {lockoutSeconds > 0 && (
                  <span className="block font-semibold text-rose-200 text-[11px]">
                    Sistem dapat dicoba kembali dalam: {lockoutSeconds} detik
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="text-zinc-400 block mb-1.5 flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.5} />
                <span>ROOT_IDENTIFIER</span>
              </label>
              <input
                type="text"
                required
                autoFocus
                placeholder="Username root..."
                disabled={lockoutSeconds > 0}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-950 border border-white/[0.08] rounded-lg p-2.5 text-zinc-100 placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50 disabled:opacity-50"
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
                placeholder="Kata sandi root..."
                disabled={lockoutSeconds > 0}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-950 border border-white/[0.08] rounded-lg p-2.5 text-zinc-100 placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50 disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || lockoutSeconds > 0}
              className="w-full mt-2 py-3 px-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold flex items-center justify-center space-x-2 transition-all duration-150 disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? (
                <span>MEMVERIFIKASI KREDENSIAL...</span>
              ) : lockoutSeconds > 0 ? (
                <span>LOCKED ({lockoutSeconds}s)</span>
              ) : (
                <>
                  <span>OTORISASI MASUK</span>
                  <CornerDownLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                </>
              )}
            </button>
          </form>

          {/* Bottom Security Telemetry (No Plaintext Credentials) */}
          <div className="pt-3 border-t border-white/[0.04] text-[11px] text-zinc-500 flex justify-between font-mono">
            <span>GATEWAY // ENCRYPTED</span>
            <span className="text-emerald-500/80">ONLINE</span>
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
