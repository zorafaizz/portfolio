"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PortfolioData, PORTFOLIO_DATA } from "@/lib/portfolio-data";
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
  Sparkles,
} from "lucide-react";

type AdminTab = "profile" | "assets" | "cv" | "security";

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("profile");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Store data
  const [data, setData] = useState<PortfolioData>(PORTFOLIO_DATA);
  const [assets, setAssets] = useState({
    heroBg: "/bg.jpg",
    xRayPortrait: "/tp.png",
    cvPhoto: "/tp.png",
    accentColor: "#10b981",
  });

  // Security tab state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("faiz");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    // Check authentication
    const checkAuth = async () => {
      try {
        const authRes = await fetch("/api/auth");
        if (!authRes.ok) {
          router.push("/login");
          return;
        }

        // Fetch CMS data
        const cmsRes = await fetch("/api/cms");
        if (cmsRes.ok) {
          const cmsData = await cmsRes.json();
          if (cmsData.data) setData(cmsData.data);
          if (cmsData.assets) setAssets(cmsData.assets);
        }
      } catch {
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleSavePortfolioData = async () => {
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "data", data }),
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal menyimpan perubahan." });
      } else {
        setNotice({ type: "success", text: "Data profil dan portofolio berhasil disimpan." });
      }
    } catch {
      setNotice({ type: "error", text: "Koneksi gateway terputus." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAssets = async () => {
    setIsSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "assets", assets }),
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal menyimpan aset." });
      } else {
        setNotice({ type: "success", text: "Konfigurasi aset berhasil diperbarui." });
      }
    } catch {
      setNotice({ type: "error", text: "Koneksi gateway terputus." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: "bg" | "tp") => {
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
        body: formData,
      });
      const resData = await res.json();
      if (!res.ok) {
        setNotice({ type: "error", text: resData.error || "Gagal mengunggah file." });
      } else {
        setNotice({ type: "success", text: `File ${resData.fileName} berhasil diunggah.` });
        if (target === "bg") {
          setAssets((prev) => ({ ...prev, heroBg: resData.url }));
        } else {
          setAssets((prev) => ({ ...prev, xRayPortrait: resData.url }));
        }
      }
    } catch {
      setNotice({ type: "error", text: "Gagal memproses unggahan file." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdateSecurity = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setNotice(null);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
        setNotice({ type: "success", text: "Kredensial root berhasil diperbarui. Silakan login kembali." });
        setCurrentPassword("");
        setNewPassword("");
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      }
    } catch {
      setNotice({ type: "error", text: "Gagal menghubungi server autentikasi." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
    } finally {
      router.push("/");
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
      {/* Top Admin Navbar */}
      <header className="border-b border-white/[0.08] bg-zinc-950/80 px-6 py-4 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Terminal className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
            <span className="font-semibold text-sm text-zinc-100 tracking-tight">FAIZ.SYS // ADMIN CMS</span>
            <span className="text-zinc-600">/</span>
            <span className="text-[11px] text-zinc-400">LIVE CONTENT MANAGEMENT SYSTEM</span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
            >
              <span>LIHAT SITUS PUBLIK</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            </a>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>LOGOUT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto p-6 flex-grow space-y-6">
        {/* Notice Banner */}
        {notice && (
          <div
            className={`p-4 rounded-lg border text-xs flex items-center space-x-2 ${
              notice.type === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-rose-500/30 bg-rose-500/10 text-rose-400"
            }`}
          >
            {notice.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
            ) : (
              <AlertCircle className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex border-b border-white/[0.08] bg-zinc-950/40 px-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab("profile")}
            className={`py-3 px-5 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "profile"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>TAB 1 // PROFILE & NARRATIVE</span>
          </button>

          <button
            onClick={() => setActiveTab("assets")}
            className={`py-3 px-5 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "assets"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>TAB 2 // ASSET MANAGER</span>
          </button>

          <button
            onClick={() => setActiveTab("cv")}
            className={`py-3 px-5 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "cv"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>TAB 3 // ADVANCED CV STUDIO</span>
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`py-3 px-5 border-b-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "security"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>TAB 4 // SECURITY & ROOT CREDENTIALS</span>
          </button>
        </div>

        {/* ==================================================== */}
        {/* TAB 1: PROFILE & NARRATIVE EDITOR */}
        {/* ==================================================== */}
        {activeTab === "profile" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0e] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">Live Identity & Positioning Editor</h3>
                <p className="text-zinc-500 text-[11px]">Edit data identitas, status SMK TKJ, dan narasi manifesto scrollytelling.</p>
              </div>

              <button
                onClick={handleSavePortfolioData}
                disabled={isSaving}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{isSaving ? "MENYIMPAN..." : "SIMPAN PROFIL"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-zinc-400 block mb-1">NAMA LENGKAP</label>
                <input
                  type="text"
                  value={data.identity.name}
                  onChange={(e) =>
                    setData({
                      ...data,
                      identity: { ...data.identity, name: e.target.value },
                    })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">ROLE / POSITIONING TITLE</label>
                <input
                  type="text"
                  value={data.identity.role}
                  onChange={(e) =>
                    setData({
                      ...data,
                      identity: { ...data.identity, role: e.target.value },
                    })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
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
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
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
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-400 block mb-1">POSITIONING STATEMENT</label>
              <textarea
                rows={3}
                value={data.identity.positioningStatement}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, positioningStatement: e.target.value },
                  })
                }
                className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="text-zinc-400 block mb-1">PARAGRAF MANIFESTO KINETIK (1 PER BARIS)</label>
              <textarea
                rows={6}
                value={data.manifestoParagraphs.join("\n\n")}
                onChange={(e) =>
                  setData({
                    ...data,
                    manifestoParagraphs: e.target.value.split("\n\n").filter(Boolean),
                  })
                }
                className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 font-mono text-xs focus:outline-none focus:border-zinc-500 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 2: ASSET MANAGER */}
        {/* ==================================================== */}
        {activeTab === "assets" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0e] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">Live Asset & Media Manager</h3>
                <p className="text-zinc-500 text-[11px]">Unggah atau atur URL gambar Hero background dan X-Ray cutout portrait.</p>
              </div>

              <button
                onClick={handleSaveAssets}
                disabled={isSaving}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{isSaving ? "MENYIMPAN..." : "SIMPAN ASET"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Hero Background */}
              <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-4">
                <span className="font-semibold text-zinc-200 block">HERO BACKGROUND (bg.jpg)</span>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">CURRENT URL PATH:</label>
                  <input
                    type="text"
                    value={assets.heroBg}
                    onChange={(e) => setAssets({ ...assets, heroBg: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/[0.08] rounded p-2 text-zinc-100 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">UNGGAH FILE BARU:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "bg")}
                    className="text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-white/[0.08] file:bg-zinc-800 file:text-zinc-200"
                  />
                </div>
              </div>

              {/* X-Ray Portrait Cutout */}
              <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-4">
                <span className="font-semibold text-zinc-200 block">X-RAY PORTRAIT CUTOUT (tp.png)</span>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">CURRENT URL PATH:</label>
                  <input
                    type="text"
                    value={assets.xRayPortrait}
                    onChange={(e) => setAssets({ ...assets, xRayPortrait: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/[0.08] rounded p-2 text-zinc-100 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">UNGGAH FILE BARU:</label>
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
        {/* TAB 3: ADVANCED CV STUDIO */}
        {/* ==================================================== */}
        {activeTab === "cv" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0e] p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">Live Curriculum Vitae Studio</h3>
                <p className="text-zinc-500 text-[11px]">Edit resume resmi, riwayat pekerjaan, dan proyek produksi.</p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => window.print()}
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-lg border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-semibold transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>PRINT A4 PDF</span>
                </button>

                <button
                  onClick={handleSavePortfolioData}
                  disabled={isSaving}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{isSaving ? "MENYIMPAN..." : "SIMPAN CV"}</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-zinc-400 block mb-1">RINGKASAN PROFESIONAL (CV SUMMARY)</label>
                <textarea
                  rows={4}
                  value={data.cv.personal.summary}
                  onChange={(e) =>
                    setData({
                      ...data,
                      cv: {
                        ...data.cv,
                        personal: { ...data.cv.personal, summary: e.target.value },
                      },
                    })
                  }
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500 leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-zinc-400 block mb-1">EMAIL KONTAK</label>
                  <input
                    type="text"
                    value={data.cv.personal.email}
                    onChange={(e) =>
                      setData({
                        ...data,
                        cv: {
                          ...data.cv,
                          personal: { ...data.cv.personal, email: e.target.value },
                        },
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">NOMOR TELEPON</label>
                  <input
                    type="text"
                    value={data.cv.personal.phone}
                    onChange={(e) =>
                      setData({
                        ...data,
                        cv: {
                          ...data.cv,
                          personal: { ...data.cv.personal, phone: e.target.value },
                        },
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">URL GITHUB</label>
                  <input
                    type="text"
                    value={data.cv.personal.github}
                    onChange={(e) =>
                      setData({
                        ...data,
                        cv: {
                          ...data.cv,
                          personal: { ...data.cv.personal, github: e.target.value },
                        },
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 4: SECURITY & CREDENTIALS SETTINGS */}
        {/* ==================================================== */}
        {activeTab === "security" && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0e] p-6 max-w-xl space-y-6">
            <div className="border-b border-white/[0.06] pb-4">
              <h3 className="text-base font-semibold text-zinc-100">Root Authentication Settings</h3>
              <p className="text-zinc-500 text-[11px]">Ubah username dan password otentikasi terminal /login kapan saja.</p>
            </div>

            <form onSubmit={handleUpdateSecurity} className="space-y-4">
              <div>
                <label className="text-zinc-400 block mb-1">PASSWORD SAAT INI</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">USERNAME BARU</label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">PASSWORD BARU</label>
                <input
                  type="password"
                  required
                  placeholder="Password baru yang kuat"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-2.5 px-4 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-semibold transition-colors disabled:opacity-50"
              >
                {isSaving ? "MEMPROSES..." : "PERBARUI KREDENSIAL ROOT"}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] p-4 text-center text-[10px] text-zinc-600">
        FAIZ.SYS ENTERPRISE CMS // SECURE LOCAL DATASET STORE
      </footer>
    </main>
  );
}
