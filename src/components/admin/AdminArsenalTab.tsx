"use client";

import React from "react";
import { PortfolioData, TechItem } from "@/lib/portfolio-data";
import { Save, Plus, Trash2 } from "lucide-react";

interface AdminArsenalTabProps {
  data: PortfolioData;
  setData: React.Dispatch<React.SetStateAction<PortfolioData>>;
  isSaving: boolean;
  onSave: () => void;
}

export function AdminArsenalTab({ data, setData, isSaving, onSave }: AdminArsenalTabProps) {
  const updateTech = (index: number, patch: Partial<TechItem>) => {
    setData({
      ...data,
      technologies: data.technologies.map((item, idx) =>
        idx === index ? { ...item, ...patch } : item
      ),
    });
  };

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Tech Arsenal & Runtimes Manager (Detail)</h3>
          <p className="text-zinc-500 text-[11px]">
            Edit kartu 3D WebGL, warna cahaya aksen, daftar poin teknis, dan 3 kotak metrik per kartu.
          </p>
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
                metrics: [
                  { label: "Standard", value: "Verified" },
                  { label: "Mode", value: "Production" },
                  { label: "Latency", value: "< 5ms" },
                ],
              };
              setData({ ...data, technologies: [...data.technologies, newTech] });
            }}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-emerald-400" />
            <span>TAMBAH KARTU 3D</span>
          </button>

          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "MENYIMPAN..." : "SIMPAN ARSENAL"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {data.technologies.map((tech, tIdx) => (
          <div key={tech.id} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={tech.name}
                  onChange={(e) => updateTech(tIdx, { name: e.target.value })}
                  className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-zinc-100 font-semibold"
                />
                <select
                  value={tech.category}
                  onChange={(e) =>
                    updateTech(tIdx, { category: e.target.value as TechItem["category"] })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-zinc-400 text-[11px]"
                >
                  <option value="Language">Language</option>
                  <option value="Runtime">Runtime</option>
                  <option value="System">System</option>
                  <option value="Specialty">Specialty</option>
                </select>
                <input
                  type="color"
                  value={tech.color || "#10b981"}
                  onChange={(e) => updateTech(tIdx, { color: e.target.value })}
                  title="Warna aksen 3D WebGL"
                  className="w-7 h-7 rounded bg-zinc-900 border border-white/[0.08] cursor-pointer"
                />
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
                onChange={(e) => updateTech(tIdx, { spec: e.target.value })}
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
                onChange={(e) => updateTech(tIdx, { proficiency: Number(e.target.value) })}
                className="w-full accent-emerald-500"
              />
            </div>

            <div>
              <label className="text-zinc-500 text-[10px] block mb-1">
                POIN DETAIL TEKNIS (1 BARIS = 1 POIN)
              </label>
              <textarea
                rows={3}
                value={tech.details.join("\n")}
                onChange={(e) =>
                  updateTech(tIdx, {
                    details: e.target.value.split("\n").filter((l) => l.trim() !== ""),
                  })
                }
                className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 text-[10px]">METRIK KARTU</span>
                <button
                  onClick={() =>
                    updateTech(tIdx, {
                      metrics: [...tech.metrics, { label: "Metric", value: "Value" }],
                    })
                  }
                  className="text-[10px] text-emerald-400 hover:underline cursor-pointer"
                >
                  + Tambah Metrik
                </button>
              </div>
              {tech.metrics.map((m, mIdx) => (
                <div key={mIdx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={m.label}
                    onChange={(e) =>
                      updateTech(tIdx, {
                        metrics: tech.metrics.map((mt, j) =>
                          j === mIdx ? { ...mt, label: e.target.value } : mt
                        ),
                      })
                    }
                    className="col-span-5 bg-zinc-900 border border-white/[0.06] rounded p-1 text-zinc-400 text-[11px]"
                  />
                  <input
                    type="text"
                    value={m.value}
                    onChange={(e) =>
                      updateTech(tIdx, {
                        metrics: tech.metrics.map((mt, j) =>
                          j === mIdx ? { ...mt, value: e.target.value } : mt
                        ),
                      })
                    }
                    className="col-span-6 bg-zinc-900 border border-white/[0.06] rounded p-1 text-zinc-200 text-[11px]"
                  />
                  <button
                    onClick={() => {
                      if (tech.metrics.length <= 1) return;
                      updateTech(tIdx, {
                        metrics: tech.metrics.filter((_, j) => j !== mIdx),
                      });
                    }}
                    className="col-span-1 text-zinc-500 hover:text-rose-400 cursor-pointer flex justify-center"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
