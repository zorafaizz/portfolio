"use client";

import React from "react";
import { PortfolioData } from "@/lib/portfolio-data";
import { Save, Plus, Trash2 } from "lucide-react";

interface AdminProfileTabProps {
  data: PortfolioData;
  setData: React.Dispatch<React.SetStateAction<PortfolioData>>;
  isSaving: boolean;
  onSave: () => void;
}

export function AdminProfileTab({ data, setData, isSaving, onSave }: AdminProfileTabProps) {
  return (
    <div className="space-y-6">
      {/* 1. Identity & Education */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-4">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">Identity, Sekolah & Positioning Studio</h3>
            <p className="text-zinc-500 text-[11px]">
              Edit nama, sekolah, kelas, jurusan, lokasi, telemetri Hero, dan teks manifesto utama.
            </p>
          </div>

          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "MENYIMPAN..." : "SIMPAN SEMUA PERUBAHAN"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-zinc-400 block mb-1 text-[11px]">NAMA LENGKAP (HERO & FOOTER)</label>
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
            <label className="text-zinc-400 block mb-1 text-[11px]">NAMA PENDEK (NAVBAR: *.SYS)</label>
            <input
              type="text"
              value={data.identity.shortName}
              onChange={(e) =>
                setData({ ...data, identity: { ...data.identity, shortName: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>

          <div>
            <label className="text-zinc-400 block mb-1 text-[11px]">USERNAME / HANDLE</label>
            <input
              type="text"
              value={data.identity.handle}
              onChange={(e) =>
                setData({ ...data, identity: { ...data.identity, handle: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-zinc-400 block mb-1 text-[11px]">ROLE / TITLE UTAMA</label>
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
            <label className="text-zinc-400 block mb-1 text-[11px]">LOKASI / ZONA WAKTU</label>
            <input
              type="text"
              value={data.identity.location}
              onChange={(e) =>
                setData({ ...data, identity: { ...data.identity, location: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>
        </div>

        {/* School & Class Section */}
        <div className="p-4 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.03] space-y-4">
          <span className="text-emerald-400 font-semibold text-[11px] uppercase tracking-wider block">
            PENDIDIKAN HERO (KELAS, NAMA SEKOLAH & JURUSAN)
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-zinc-400 block mb-1 text-[11px]">NAMA SEKOLAH / INSTITUSI</label>
              <input
                type="text"
                value={data.identity.education.institution}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: {
                      ...data.identity,
                      education: { ...data.identity.education, institution: e.target.value },
                    },
                  })
                }
                className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
              />
            </div>

            <div>
              <label className="text-zinc-400 block mb-1 text-[11px]">KELAS / STATUS AKADEMIK</label>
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
              <label className="text-zinc-400 block mb-1 text-[11px]">JURUSAN / KOMPETENSI</label>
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

            <div>
              <label className="text-zinc-400 block mb-1 text-[11px]">KODE BIDANG (NAVBAR & HERO)</label>
              <input
                type="text"
                value={data.identity.education.fieldCode}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: {
                      ...data.identity,
                      education: { ...data.identity.education, fieldCode: e.target.value },
                    },
                  })
                }
                className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="text-zinc-400 block mb-1 text-[11px]">TRACK KEAHLIAN</label>
            <input
              type="text"
              value={data.identity.education.track}
              onChange={(e) =>
                setData({
                  ...data,
                  identity: {
                    ...data.identity,
                    education: { ...data.identity.education, track: e.target.value },
                  },
                })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>
        </div>

        {/* Hero Telemetry Pill Bar */}
        <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
          <span className="text-zinc-300 font-semibold text-[11px] uppercase tracking-wider block">
            TELEMETRI BAR HERO & PRELOADER
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {(
              [
                ["status", "STATUS"],
                ["currentTPS", "TPS"],
                ["uptime", "UPTIME"],
                ["kernel", "HOST / KERNEL"],
                ["securityClearance", "CLEARANCE"],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="text-zinc-500 block mb-1 text-[10px]">{label}</label>
                <input
                  type="text"
                  value={data.identity.telemetry[key]}
                  onChange={(e) =>
                    setData({
                      ...data,
                      identity: {
                        ...data.identity,
                        telemetry: { ...data.identity.telemetry, [key]: e.target.value },
                      },
                    })
                  }
                  className="w-full bg-zinc-900 border border-white/[0.08] rounded p-1.5 text-zinc-200 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="text-zinc-400 block mb-1 text-[11px]">POSITIONING STATEMENT NARATIF (HERO & FOOTER)</label>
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
      </div>

      {/* 2. Manifesto & Highlight Keywords */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-zinc-200 font-semibold">Paragraf Manifesto Kinetik (Scrollytelling)</span>
          <button
            onClick={() =>
              setData({
                ...data,
                manifestoParagraphs: [...data.manifestoParagraphs, "Paragraf baru rekayasa sistem."],
              })
            }
            className="flex items-center space-x-1 px-2.5 py-1 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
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
                  setData({
                    ...data,
                    manifestoParagraphs: data.manifestoParagraphs.filter((_, idx) => idx !== pIdx),
                  });
                }}
                className="p-2 text-zinc-500 hover:text-rose-400 cursor-pointer"
                title="Hapus paragraf"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div>
          <label className="text-zinc-400 block mb-1 text-[11px]">
            HIGHLIGHT KEYWORDS MANIFESTO (PISAHKAN DENGAN KOMA)
          </label>
          <input
            type="text"
            value={data.highlightKeywords.join(", ")}
            onChange={(e) =>
              setData({
                ...data,
                highlightKeywords: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200 text-xs"
          />
        </div>
      </div>

      {/* 3. Marquee Ticker & Chapter Dividers */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-5">
        <div>
          <label className="text-zinc-200 font-semibold block mb-1.5">
            Running Marquee Items (Pisahkan dengan koma)
          </label>
          <textarea
            rows={2}
            value={data.marqueeItems.join(", ")}
            onChange={(e) =>
              setData({
                ...data,
                marqueeItems: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200 text-xs"
          />
        </div>

        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <span className="text-zinc-200 font-semibold block">Chapter Transition Dividers (01 - 05)</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(data.chapters).map(([key, ch]) => (
              <div key={key} className="p-3.5 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-2">
                <div className="flex justify-between text-[11px] text-emerald-400 font-semibold">
                  <span>CHAPTER {ch.number} // {key.toUpperCase()}</span>
                  <span className="text-zinc-500">{ch.tag}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Title Left"
                    value={ch.titleLeft}
                    onChange={(e) =>
                      setData({
                        ...data,
                        chapters: {
                          ...data.chapters,
                          [key]: { ...ch, titleLeft: e.target.value },
                        },
                      })
                    }
                    className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Title Right"
                    value={ch.titleRight}
                    onChange={(e) =>
                      setData({
                        ...data,
                        chapters: {
                          ...data.chapters,
                          [key]: { ...ch, titleRight: e.target.value },
                        },
                      })
                    }
                    className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300 text-xs"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subtitle"
                  value={ch.subtitle}
                  onChange={(e) =>
                    setData({
                      ...data,
                      chapters: {
                        ...data.chapters,
                        [key]: { ...ch, subtitle: e.target.value },
                      },
                    })
                  }
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Footer System Specs */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-zinc-200 font-semibold">Footer Spec Sheet (Hardware & Architecture)</h4>
            <p className="text-zinc-500 text-[11px]">Mengubah kotak spec sheet di bagian paling bawah website.</p>
          </div>
          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "MENYIMPAN..." : "SIMPAN PROFIL"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.systemSpecs.map((cat, cIdx) => (
            <div key={cIdx} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
              <input
                type="text"
                value={cat.category}
                onChange={(e) => {
                  const next = data.systemSpecs.map((c, idx) =>
                    idx === cIdx ? { ...c, category: e.target.value } : c
                  );
                  setData({ ...data, systemSpecs: next });
                }}
                className="w-full bg-zinc-900 border border-white/[0.08] rounded p-1.5 text-emerald-400 font-semibold text-xs"
              />
              <div className="space-y-2">
                {cat.items.map((item, iIdx) => (
                  <div key={iIdx} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={item.key}
                      onChange={(e) => {
                        const next = data.systemSpecs.map((c, idx) =>
                          idx === cIdx
                            ? {
                                ...c,
                                items: c.items.map((it, j) =>
                                  j === iIdx ? { ...it, key: e.target.value } : it
                                ),
                              }
                            : c
                        );
                        setData({ ...data, systemSpecs: next });
                      }}
                      className="col-span-5 bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-[11px]"
                    />
                    <input
                      type="text"
                      value={item.value}
                      onChange={(e) => {
                        const next = data.systemSpecs.map((c, idx) =>
                          idx === cIdx
                            ? {
                                ...c,
                                items: c.items.map((it, j) =>
                                  j === iIdx ? { ...it, value: e.target.value } : it
                                ),
                              }
                            : c
                        );
                        setData({ ...data, systemSpecs: next });
                      }}
                      className="col-span-6 bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-200 text-[11px]"
                    />
                    <button
                      onClick={() => {
                        const next = data.systemSpecs.map((c, idx) =>
                          idx === cIdx
                            ? { ...c, items: c.items.filter((_, j) => j !== iIdx) }
                            : c
                        );
                        setData({ ...data, systemSpecs: next });
                      }}
                      className="col-span-1 text-zinc-500 hover:text-rose-400 cursor-pointer flex justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const next = data.systemSpecs.map((c, idx) =>
                      idx === cIdx
                        ? { ...c, items: [...c.items, { key: "Parameter", value: "Value" }] }
                        : c
                    );
                    setData({ ...data, systemSpecs: next });
                  }}
                  className="text-[10px] text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Tambah Baris Spec</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
