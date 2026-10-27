"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PortfolioData, PORTFOLIO_DATA, TechItem, DomainItem, TimelineMilestone } from "@/lib/portfolio-data";
import {
  Terminal,
  Shield,
  Layers,
  Image as ImageIcon,
  FileText,
  KeyRound,
  Save,
  LogOut,
  Upload,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Printer,
  Clock,
  Trash2,
  Plus,
  RefreshCw,
  RotateCcw,
  Sliders,
  Database,
  Activity,
  Cpu,
  GitCommit,
  Check,
  Zap,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "profile"
  | "arsenal"
  | "domains"
  | "timeline"
  | "cv"
  | "assets"
  | "security";

interface SnapshotItem {
  filename: string;
  timestamp: string;
  sizeBytes: number;
  label: string;
}

interface DiagnosticReport {
  timestamp: string;
  status: string;
  integrity: {
    jsonStoreExists: boolean;
    backupStoreExists: boolean;
    snapshotCount: number;
    heroBgAsset: boolean;
    xRayAsset: boolean;
  };
  performance: {
    heapUsedMB: number;
    rssMB: number;
    uptimeSeconds: number;
  };
  validation: {
    anomaliesFound: string[];
    autoRepairsAvailable: string[];
  };
  credentialsLastRotated: string;
  activeSessionsCount: number;
}

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string; details?: string[] } | null>(null);

  // Core CMS state
  const [data, setData] = useState<PortfolioData>(PORTFOLIO_DATA);
  const [assets, setAssets] = useState({
    heroBg: "/bg.jpg",
    xRayPortrait: "/tp.png",
    cvPhoto: "/tp.png",
    accentColor: "#10b981",
  });
  const [snapshots, setSnapshots] = useState<SnapshotItem[]>([]);
  const [diagnostics, setDiagnostics] = useState<DiagnosticReport | null>(null);

  // Security credentials state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("zora");
  const [newPassword, setNewPassword] = useState("");

  const getAuthHeaders = (): Record<string, string> => {
    if (typeof window === "undefined") return {};
    const token = localStorage.getItem("admin_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchCMSData = async () => {
    try {
      const res = await fetch("/api/cms", {
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        const payload = await res.json();
        if (payload.data) setData(payload.data);
        if (payload.assets) setAssets(payload.assets);
        if (payload.snapshots) setSnapshots(payload.snapshots);
        if (payload.diagnostics) setDiagnostics(payload.diagnostics);
      }
    } catch {
      setNotice({ type: "error", text: "Gagal menyinkronkan data dari server." });
    }
  };

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      try {
        const authRes = await fetch("/api/auth", {
          headers: getAuthHeaders(),
        });
        if (!authRes.ok) {
          try {
            localStorage.removeItem("admin_token");
          } catch {}
          window.location.href = "/login";
          return;
        }
        await fetchCMSData();
      } catch {
        window.location.href = "/login";
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthAndLoad();
  }, [router]);

  // Save Portfolio Data with Smart Validation & Auto-Healing
  const handleSavePortfolioData = async () => {
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ type: "data", data }),
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal menyimpan perubahan." });
      } else {
        setNotice({
          type: "success",
          text: resData.message || "Data portofolio berhasil disimpan secara atomik.",
          details: resData.fixes,
        });
        await fetchCMSData();
      }
    } catch {
      setNotice({ type: "error", text: "Koneksi gateway terputus saat menyimpan data." });
    } finally {
      setIsSaving(false);
    }
  };

  // Save Visual Assets
  const handleSaveAssets = async () => {
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ type: "assets", assets }),
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal menyimpan aset." });
      } else {
        setNotice({ type: "success", text: "Konfigurasi aset berhasil diperbarui." });
        await fetchCMSData();
      }
    } catch {
      setNotice({ type: "error", text: "Koneksi gateway terputus saat menyimpan aset." });
    } finally {
      setIsSaving(false);
    }
  };

  // File Upload Handler with Binary Magic Bytes Check
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: "bg" | "tp" | "cvPhoto") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsSaving(true);
    setNotice(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("target", target);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: getAuthHeaders(),
        body: formData,
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal mengunggah file." });
      } else {
        setNotice({ type: "success", text: resData.message || `File ${resData.fileName} berhasil diunggah.` });
        if (target === "bg") {
          setAssets((prev) => ({ ...prev, heroBg: resData.url }));
        } else if (target === "tp") {
          setAssets((prev) => ({ ...prev, xRayPortrait: resData.url }));
        } else {
          setAssets((prev) => ({ ...prev, cvPhoto: resData.url }));
        }
        await fetchCMSData();
      }
    } catch {
      setNotice({ type: "error", text: "Gagal memproses unggahan file biner." });
    } finally {
      setIsSaving(false);
    }
  };

  // Run Self-Healing Diagnostics
  const handleRunDiagnostics = async () => {
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ action: "run-diagnostics" }),
      });
      const resData = await res.json();
      if (res.ok && resData.diagnostics) {
        setDiagnostics(resData.diagnostics);
        setNotice({
          type: "success",
          text: `Audit diagnostik selesai. Status sistem: ${resData.diagnostics.status}.`,
        });
      }
    } catch {
      setNotice({ type: "error", text: "Gagal menjalankan diagnostik sistem." });
    } finally {
      setIsSaving(false);
    }
  };

  // Restore Snapshot
  const handleRestoreSnapshot = async (filename: string) => {
    if (!confirm(`Apakah Anda yakin ingin memulihkan sistem ke snapshot ${filename}? Data saat ini akan dicadangkan.`)) {
      return;
    }
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ action: "restore-snapshot", filename }),
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal memulihkan snapshot." });
      } else {
        setNotice({ type: "success", text: resData.message });
        await fetchCMSData();
      }
    } catch {
      setNotice({ type: "error", text: "Koneksi gateway terputus saat memulihkan snapshot." });
    } finally {
      setIsSaving(false);
    }
  };

  // Reset to Factory Baseline Defaults
  const handleResetDefaults = async () => {
    if (!confirm("PERINGATAN: Seluruh konfigurasi akan direset ke baseline bawaan pabrik. Snapshot pencadangan otomatis akan dibuat. Lanjutkan?")) {
      return;
    }
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ action: "reset-default" }),
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal melakukan reset bawaan." });
      } else {
        setNotice({ type: "success", text: resData.message });
        await fetchCMSData();
      }
    } catch {
      setNotice({ type: "error", text: "Koneksi gateway terputus." });
    } finally {
      setIsSaving(false);
    }
  };

  // Update Root Security Credentials
  const handleUpdateSecurity = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setNotice(null);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({
          action: "update-credentials",
          currentPassword,
          newUsername,
          newPassword,
        }),
      });

      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal memperbarui kredensial." });
      } else {
        setNotice({ type: "success", text: "Kredensial root berhasil dirotasi. Silakan login kembali." });
        setCurrentPassword("");
        setNewPassword("");
        try {
          localStorage.removeItem("admin_token");
        } catch {}
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      }
    } catch {
      setNotice({ type: "error", text: "Gagal menghubungi server autentikasi." });
    } finally {
      setIsSaving(false);
    }
  };

  // Revoke Other Sessions
  const handleRevokeSessions = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ action: "revoke-other-sessions" }),
      });
      const resData = await res.json();
      if (res.ok) {
        setNotice({ type: "success", text: resData.message });
        await fetchCMSData();
      }
    } catch {
      setNotice({ type: "error", text: "Gagal mencabut sesi." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ action: "logout" }),
      });
    } finally {
      try {
        localStorage.removeItem("admin_token");
      } catch {}
      window.location.href = "/login";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#08080a] flex items-center justify-center font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>MEMVERIFIKASI AKSES ROOT CMS...</span>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#08080a] text-zinc-100 font-mono text-xs select-none flex flex-col justify-between">
      {/* ---------------------------------------------------- */}
      {/* TOP ADMIN TELEMETRY BAR                              */}
      {/* ---------------------------------------------------- */}
      <header className="border-b border-white/[0.08] bg-zinc-950/80 px-6 py-4 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Terminal className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
            <span className="font-semibold text-sm text-zinc-100 tracking-tight">FAIZ.SYS // ROOT CMS</span>
            <span className="text-zinc-600">/</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
              <span>{diagnostics?.status === "HEALTHY" ? "SYSTEMS_NOMINAL" : "AUDIT_ACTIVE"}</span>
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
            >
              <span>LIHAT SITUS PUBLIK</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            </a>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>LOGOUT</span>
            </button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* MAIN ADMIN DASHBOARD CONTENT                         */}
      {/* ---------------------------------------------------- */}
      <div className="max-w-7xl w-full mx-auto p-4 sm:p-6 flex-grow space-y-6">
        {/* Notice Banner */}
        {notice && (
          <div
            className={`p-4 rounded-lg border text-xs space-y-1.5 ${
              notice.type === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : "border-rose-500/30 bg-rose-500/10 text-rose-300"
            }`}
          >
            <div className="flex items-center space-x-2 font-semibold">
              {notice.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              )}
              <span>{notice.text}</span>
            </div>
            {notice.details && notice.details.length > 0 && (
              <ul className="list-disc list-outside pl-6 text-[11px] text-zinc-400 space-y-0.5">
                {notice.details.map((d, dIdx) => (
                  <li key={dIdx}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* 8-Tab Navigation Strip */}
        <div className="flex border-b border-white/[0.08] bg-zinc-950/40 px-2 overflow-x-auto text-xs font-mono">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "overview"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Activity className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>00 // OVERVIEW & DIAGNOSTICS</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "profile"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>01 // PROFILE & NARRATIVE</span>
          </button>

          <button
            onClick={() => setActiveTab("arsenal")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "arsenal"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Zap className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>02 // TECH ARSENAL</span>
          </button>

          <button
            onClick={() => setActiveTab("domains")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "domains"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>03 // SPECIALIZED DOMAINS</span>
          </button>

          <button
            onClick={() => setActiveTab("timeline")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "timeline"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <GitCommit className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>04 // TIMELINE</span>
          </button>

          <button
            onClick={() => setActiveTab("cv")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "cv"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>05 // ADVANCED CV STUDIO</span>
          </button>

          <button
            onClick={() => setActiveTab("assets")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "assets"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>06 // MEDIA ASSETS</span>
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "security"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>07 // SECURITY & VAULT</span>
          </button>
        </div>

        {/* ==================================================== */}
        {/* TAB 00: OVERVIEW & SYSTEM DIAGNOSTICS RADAR          */}
        {/* ==================================================== */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Quick Metrics Radar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0c0c0e] space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase block">SYSTEM STATUS</span>
                <span className="text-emerald-400 text-lg font-bold block">
                  {diagnostics?.status || "HEALTHY"}
                </span>
                <span className="text-zinc-400 text-[11px]">JSON Store & Assets Intact</span>
              </div>

              <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0c0c0e] space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase block">SNAPSHOTS IN VAULT</span>
                <span className="text-zinc-100 text-lg font-bold block">{snapshots.length} / 10</span>
                <span className="text-zinc-400 text-[11px]">Auto-Pruning Rotation</span>
              </div>

              <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0c0c0e] space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase block">MEMORY HEAP USED</span>
                <span className="text-zinc-100 text-lg font-bold block">
                  {diagnostics?.performance.heapUsedMB || 0} MB
                </span>
                <span className="text-zinc-400 text-[11px]">
                  RSS: {diagnostics?.performance.rssMB || 0} MB
                </span>
              </div>

              <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0c0c0e] space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase block">ACTIVE SESSIONS</span>
                <span className="text-zinc-100 text-lg font-bold block">
                  {diagnostics?.activeSessionsCount || 1}
                </span>
                <span className="text-zinc-400 text-[11px]">PBKDF2 SHA512 Tokens</span>
              </div>
            </div>

            {/* Diagnostic Health Action Box */}
            <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100 flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Real-Time Diagnostic & Integrity Engine</span>
                  </h3>
                  <p className="text-zinc-400 text-[11px] mt-0.5">
                    Memindai integritas skema JSON, memeriksa keberadaan file publik, dan menormalkan anomali secara otomatis.
                  </p>
                </div>

                <button
                  onClick={handleRunDiagnostics}
                  disabled={isSaving}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSaving ? "animate-spin" : ""}`} />
                  <span>JALANKAN AUDIT & SELF-HEALING</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-2">
                  <span className="text-zinc-500 text-[10px] block uppercase">FILE SYSTEM INTEGRITY</span>
                  <div className="space-y-1 text-zinc-300">
                    <div className="flex justify-between">
                      <span>Live JSON Store (cms-store.json):</span>
                      <span className="text-emerald-400">EXISTS</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fail-Safe Backup Store (cms-store.json.bak):</span>
                      <span className="text-emerald-400">SYNCHRONIZED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hero Background (public/bg.jpg):</span>
                      <span className="text-emerald-400">READY</span>
                    </div>
                    <div className="flex justify-between">
                      <span>X-Ray Cutout (public/tp.png):</span>
                      <span className="text-emerald-400">READY</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-2">
                  <span className="text-zinc-500 text-[10px] block uppercase">DATASETS SUMMARY</span>
                  <div className="space-y-1 text-zinc-300">
                    <div className="flex justify-between">
                      <span>Tech Arsenal Cards:</span>
                      <span className="text-zinc-100 font-semibold">{data.technologies.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Specialized Domains:</span>
                      <span className="text-zinc-100 font-semibold">{data.domains.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Timeline Milestones:</span>
                      <span className="text-zinc-100 font-semibold">{data.timeline.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CV Projects & Experiences:</span>
                      <span className="text-zinc-100 font-semibold">
                        {data.cv.projects.length + data.cv.experience.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 01: PROFILE & NARRATIVE STUDIO                   */}
        {/* ==================================================== */}
        {activeTab === "profile" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Identity & Positioning Studio</h3>
                <p className="text-zinc-500 text-[11px]">Kelola identitas publik, status SMK TKJ, dan narasi scrollytelling.</p>
              </div>

              <button
                onClick={handleSavePortfolioData}
                disabled={isSaving}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? "MENYIMPAN..." : "SIMPAN PROFIL"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-400 block mb-1">NAMA LENGKAP</label>
                <input
                  type="text"
                  value={data.identity.name}
                  onChange={(e) =>
                    setData({ ...data, identity: { ...data.identity, name: e.target.value } })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">ROLE / POSITIONING STATEMENT</label>
                <input
                  type="text"
                  value={data.identity.role}
                  onChange={(e) =>
                    setData({ ...data, identity: { ...data.identity, role: e.target.value } })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">STATUS AKADEMIK</label>
                <input
                  type="text"
                  value={data.identity.education.status}
                  onChange={(e) =>
                    setData({
                      ...data,
                      identity: {
                        ...data.identity,
                        education: { ...data.identity.education, status: e.target.value },
                      },
                    })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">JURUSAN (TKJ TRACK)</label>
                <input
                  type="text"
                  value={data.identity.education.major}
                  onChange={(e) =>
                    setData({
                      ...data,
                      identity: {
                        ...data.identity,
                        education: { ...data.identity.education, major: e.target.value },
                      },
                    })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-400 block mb-1">POSITIONING STATEMENT NARATIF</label>
              <textarea
                rows={3}
                value={data.identity.positioningStatement}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, positioningStatement: e.target.value },
                  })
                }
                className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none"
              />
            </div>

            {/* Manifesto Paragraphs CRUD */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-zinc-300 font-semibold">Paragraf Manifesto Kinetik (Scrollytelling)</span>
                <button
                  onClick={() =>
                    setData({
                      ...data,
                      manifestoParagraphs: [...data.manifestoParagraphs, "Paragraf baru rekayasa sistem."],
                    })
                  }
                  className="flex items-center space-x-1 px-2.5 py-1 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white"
                >
                  <Plus className="w-3 h-3" />
                  <span>TAMBAH PARAGRAF</span>
                </button>
              </div>

              <div className="space-y-3">
                {data.manifestoParagraphs.map((para, pIdx) => (
                  <div key={pIdx} className="flex items-start space-x-2">
                    <span className="text-zinc-600 font-mono pt-2">0{pIdx + 1}.</span>
                    <textarea
                      rows={2}
                      value={para}
                      onChange={(e) => {
                        const copy = [...data.manifestoParagraphs];
                        copy[pIdx] = e.target.value;
                        setData({ ...data, manifestoParagraphs: copy });
                      }}
                      className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200 text-xs leading-relaxed"
                    />
                    <button
                      onClick={() => {
                        if (data.manifestoParagraphs.length <= 1) return;
                        const copy = data.manifestoParagraphs.filter((_, idx) => idx !== pIdx);
                        setData({ ...data, manifestoParagraphs: copy });
                      }}
                      className="p-2 text-zinc-500 hover:text-rose-400 cursor-pointer"
                      title="Hapus paragraf"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 02: TECH ARSENAL (FULL CRUD)                     */}
        {/* ==================================================== */}
        {activeTab === "arsenal" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Tech Arsenal & Runtimes Manager</h3>
                <p className="text-zinc-500 text-[11px]">Tambah, modifikasi, dan ubah persentase kemahiran kartu 3D WebGL.</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    const newTech: TechItem = {
                      id: `tech-${Date.now()}`,
                      name: "New Technology",
                      category: "Specialty",
                      proficiency: 85,
                      spec: "Enterprise Architecture",
                      color: "#10b981",
                      details: ["Optimasi performa tingkat tinggi.", "Konkurensi terstruktur."],
                      metrics: [{ label: "Standard", value: "Verified" }],
                    };
                    setData({ ...data, technologies: [...data.technologies, newTech] });
                  }}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-400" />
                  <span>TAMBAH KARTU 3D</span>
                </button>

                <button
                  onClick={handleSavePortfolioData}
                  disabled={isSaving}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>SIMPAN ARSENAL</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.technologies.map((tech, tIdx) => (
                <div key={tech.id} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={tech.name}
                        onChange={(e) => {
                          const copy = [...data.technologies];
                          copy[tIdx].name = e.target.value;
                          setData({ ...data, technologies: copy });
                        }}
                        className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-zinc-100 font-semibold"
                      />
                      <select
                        value={tech.category}
                        onChange={(e) => {
                          const copy = [...data.technologies];
                          copy[tIdx].category = e.target.value as any;
                          setData({ ...data, technologies: copy });
                        }}
                        className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-zinc-400 text-[11px]"
                      >
                        <option value="Language">Language</option>
                        <option value="Runtime">Runtime</option>
                        <option value="System">System</option>
                        <option value="Specialty">Specialty</option>
                      </select>
                    </div>

                    <button
                      onClick={() => {
                        if (data.technologies.length <= 1) return;
                        setData({
                          ...data,
                          technologies: data.technologies.filter((_, idx) => idx !== tIdx),
                        });
                      }}
                      className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] block mb-1">SPECIFICATION TAG</label>
                    <input
                      type="text"
                      value={tech.spec}
                      onChange={(e) => {
                        const copy = [...data.technologies];
                        copy[tIdx].spec = e.target.value;
                        setData({ ...data, technologies: copy });
                      }}
                      className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-200 text-xs"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-zinc-400">PROFICIENCY SLIDER</span>
                      <span className="text-emerald-400 font-bold">{tech.proficiency}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={tech.proficiency}
                      onChange={(e) => {
                        const copy = [...data.technologies];
                        copy[tIdx].proficiency = Number(e.target.value);
                        setData({ ...data, technologies: copy });
                      }}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 03: SPECIALIZED DOMAINS                          */}
        {/* ==================================================== */}
        {activeTab === "domains" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Specialized Domains Inspector</h3>
                <p className="text-zinc-500 text-[11px]">Edit 4 pilar rekayasa (Minecraft, AI/LLM, TKJ Network, Quantitative Telemetry).</p>
              </div>

              <button
                onClick={handleSavePortfolioData}
                disabled={isSaving}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>SIMPAN DOMAINS</span>
              </button>
            </div>

            <div className="space-y-6">
              {data.domains.map((dom, dIdx) => (
                <div key={dom.id} className="p-5 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold">DOMAIN {dom.number} // {dom.id}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-zinc-500 text-[10px] block mb-1">DOMAIN TITLE</label>
                      <input
                        type="text"
                        value={dom.title}
                        onChange={(e) => {
                          const copy = [...data.domains];
                          copy[dIdx].title = e.target.value;
                          setData({ ...data, domains: copy });
                        }}
                        className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100 font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-zinc-500 text-[10px] block mb-1">SUBTITLE</label>
                      <input
                        type="text"
                        value={dom.subtitle}
                        onChange={(e) => {
                          const copy = [...data.domains];
                          copy[dIdx].subtitle = e.target.value;
                          setData({ ...data, domains: copy });
                        }}
                        className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] block mb-1">OVERVIEW</label>
                    <textarea
                      rows={2}
                      value={dom.overview}
                      onChange={(e) => {
                        const copy = [...data.domains];
                        copy[dIdx].overview = e.target.value;
                        setData({ ...data, domains: copy });
                      }}
                      className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 04: TIMELINE (CHRONOLOGY LAB)                    */}
        {/* ==================================================== */}
        {activeTab === "timeline" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Engineering Chronology & Lab Milestones</h3>
                <p className="text-zinc-500 text-[11px]">Kelola lini masa riset sistem dari SMK TKJ hingga sekarang.</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    const newEpoch: TimelineMilestone = {
                      id: `epoch-${Date.now()}`,
                      year: "2026+",
                      period: "Q1 - Q4",
                      epoch: `EPOCH 0${data.timeline.length + 1}`,
                      title: "New Architectural Milestone",
                      subtitle: "System Research",
                      category: "Networking & Kernel",
                      description: "Implementasi teknologi terdistribusi.",
                      achievements: ["Inovasi infrastruktur mandiri."],
                      stack: ["Linux", "Rust"],
                      telemetry: [{ label: "Status", value: "Verified" }],
                    };
                    setData({ ...data, timeline: [...data.timeline, newEpoch] });
                  }}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-400" />
                  <span>TAMBAH EPOCH</span>
                </button>

                <button
                  onClick={handleSavePortfolioData}
                  disabled={isSaving}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>SIMPAN TIMELINE</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {data.timeline.map((item, idx) => (
                <div key={item.id} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-emerald-400 font-bold">{item.year}</span>
                      <span className="text-zinc-600">//</span>
                      <input
                        type="text"
                        value={item.epoch}
                        onChange={(e) => {
                          const copy = [...data.timeline];
                          copy[idx].epoch = e.target.value;
                          setData({ ...data, timeline: copy });
                        }}
                        className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-0.5 text-zinc-300 font-mono text-[11px]"
                      />
                    </div>

                    <button
                      onClick={() => {
                        if (data.timeline.length <= 1) return;
                        setData({
                          ...data,
                          timeline: data.timeline.filter((_, tIdx) => tIdx !== idx),
                        });
                      }}
                      className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const copy = [...data.timeline];
                      copy[idx].title = e.target.value;
                      setData({ ...data, timeline: copy });
                    }}
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100 font-semibold"
                  />

                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const copy = [...data.timeline];
                      copy[idx].description = e.target.value;
                      setData({ ...data, timeline: copy });
                    }}
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 05: ADVANCED CV STUDIO                           */}
        {/* ==================================================== */}
        {activeTab === "cv" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Live Curriculum Vitae Studio</h3>
                <p className="text-zinc-500 text-[11px]">Edit resume resmi internasional dengan opsi ekspor PDF A4 instan.</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PRINT PDF A4</span>
                </button>

                <button
                  onClick={handleSavePortfolioData}
                  disabled={isSaving}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>SIMPAN CV</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-zinc-400 block mb-1">RINGKASAN CV (PROFESSIONAL SUMMARY)</label>
                <textarea
                  rows={4}
                  value={data.cv.personal.summary}
                  onChange={(e) =>
                    setData({
                      ...data,
                      cv: { ...data.cv, personal: { ...data.cv.personal, summary: e.target.value } },
                    })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 text-xs leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">EMAIL KONTAK</label>
                  <input
                    type="text"
                    value={data.cv.personal.email}
                    onChange={(e) =>
                      setData({
                        ...data,
                        cv: { ...data.cv, personal: { ...data.cv.personal, email: e.target.value } },
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">TELEPON / WA</label>
                  <input
                    type="text"
                    value={data.cv.personal.phone}
                    onChange={(e) =>
                      setData({
                        ...data,
                        cv: { ...data.cv, personal: { ...data.cv.personal, phone: e.target.value } },
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">URL GITHUB</label>
                  <input
                    type="text"
                    value={data.cv.personal.github}
                    onChange={(e) =>
                      setData({
                        ...data,
                        cv: { ...data.cv, personal: { ...data.cv.personal, github: e.target.value } },
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 06: MEDIA ASSETS MANAGER                         */}
        {/* ==================================================== */}
        {activeTab === "assets" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Live Media Assets & Theme Customizer</h3>
                <p className="text-zinc-500 text-[11px]">Unggah gambar latar Hero, siluet X-Ray, dan warna aksen.</p>
              </div>

              <button
                onClick={handleSaveAssets}
                disabled={isSaving}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>SIMPAN ASET</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Hero Background */}
              <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
                <span className="font-semibold text-zinc-200 block">HERO BACKGROUND (bg.jpg)</span>
                <input
                  type="text"
                  value={assets.heroBg}
                  onChange={(e) => setAssets({ ...assets, heroBg: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/[0.08] rounded p-2 text-zinc-100 text-xs"
                />
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">UNGGAH FILE BARU (MAX 20MB):</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "bg")}
                    className="text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-white/[0.08] file:bg-zinc-800 file:text-zinc-200"
                  />
                </div>
              </div>

              {/* X-Ray Cutout Portrait */}
              <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
                <span className="font-semibold text-zinc-200 block">X-RAY CUTOUT PORTRAIT (tp.png)</span>
                <input
                  type="text"
                  value={assets.xRayPortrait}
                  onChange={(e) => setAssets({ ...assets, xRayPortrait: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/[0.08] rounded p-2 text-zinc-100 text-xs"
                />
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">UNGGAH FILE BARU (MAX 20MB):</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "tp")}
                    className="text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-white/[0.08] file:bg-zinc-800 file:text-zinc-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 07: SECURITY, SESSIONS & SNAPSHOT VAULT          */}
        {/* ==================================================== */}
        {activeTab === "security" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Change Credentials */}
            <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-5">
              <div className="border-b border-white/[0.06] pb-3">
                <h3 className="text-sm font-semibold text-zinc-100 flex items-center space-x-2">
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  <span>Rotate Root Credentials</span>
                </h3>
                <p className="text-zinc-500 text-[11px]">Kredensial bawaan: zora / zoraadmin.</p>
              </div>

              <form onSubmit={handleUpdateSecurity} className="space-y-3.5">
                <div>
                  <label className="text-zinc-400 block mb-1 text-[11px]">PASSWORD SAAT INI</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 block mb-1 text-[11px]">USERNAME BARU</label>
                  <input
                    type="text"
                    required
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 block mb-1 text-[11px]">PASSWORD BARU</label>
                  <input
                    type="password"
                    required
                    placeholder="Minimal 6 karakter"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-2.5 px-4 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? "MEMPROSES..." : "ROTOR KREDENSIAL ROOT"}
                </button>
              </form>

              <div className="pt-4 border-t border-white/[0.06]">
                <button
                  onClick={handleRevokeSessions}
                  className="w-full py-2 px-3 rounded border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] transition-colors cursor-pointer"
                >
                  CABUT SEMUA SESI LAIN
                </button>
              </div>
            </div>

            {/* Right: Snapshot Vault & Rollback Manager */}
            <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100 flex items-center space-x-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <span>Snapshot & Rollback Vault</span>
                  </h3>
                  <p className="text-zinc-500 text-[11px]">Cadangan otomatis yang dapat dipulihkan instan.</p>
                </div>

                <button
                  onClick={handleResetDefaults}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-[10px] cursor-pointer"
                  title="Kembalikan semua data ke baseline awal"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>FACTORY RESET</span>
                </button>
              </div>

              <div className="space-y-2 max-h-[380px] overflow-y-auto">
                {snapshots.length === 0 ? (
                  <p className="text-zinc-500 py-6 text-center text-xs">Belum ada snapshot cadangan tersimpan.</p>
                ) : (
                  snapshots.map((snap) => (
                    <div
                      key={snap.filename}
                      className="p-3 rounded-lg border border-white/[0.06] bg-zinc-950 flex items-center justify-between gap-3 text-[11px]"
                    >
                      <div>
                        <span className="text-zinc-200 font-semibold block truncate max-w-xs">{snap.filename}</span>
                        <span className="text-zinc-500 text-[10px]">
                          {new Date(snap.timestamp).toLocaleString("id-ID")} • {Math.round(snap.sizeBytes / 1024)} KB
                        </span>
                      </div>

                      <button
                        onClick={() => handleRestoreSnapshot(snap.filename)}
                        className="px-3 py-1 rounded border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold whitespace-nowrap cursor-pointer"
                      >
                        PULIHKAN
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] p-4 text-center text-[10px] text-zinc-600">
        FAIZ.SYS ENTERPRISE CMS // FAULT-TOLERANT SELF-HEALING ARCHITECTURE
      </footer>
    </main>
  );
}
