"use client";

import React from "react";
import { PortfolioData, TimelineMilestone } from "@/lib/portfolio-data";
import { Save, Plus, Trash2 } from "lucide-react";

interface AdminTimelineTabProps {
  data: PortfolioData;
  setData: React.Dispatch<React.SetStateAction<PortfolioData>>;
  isSaving: boolean;
  onSave: () => void;
}

export function AdminTimelineTab({ data, setData, isSaving, onSave }: AdminTimelineTabProps) {
  const updateMilestone = (idx: number, patch: Partial<TimelineMilestone>) => {
    setData({
      ...data,
      timeline: data.timeline.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    });
  };

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Engineering Chronology & Lab Milestones</h3>
          <p className="text-zinc-500 text-[11px]">
            Edit tahun, epoch, kategori, pencapaian lab, stack badges, dan telemetri di setiap milestone.
          </p>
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
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-emerald-400" />
            <span>TAMBAH EPOCH</span>
          </button>

          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "MENYIMPAN..." : "SIMPAN TIMELINE"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {data.timeline.map((item, idx) => (
          <div key={item.id} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={item.year}
                  onChange={(e) => updateMilestone(idx, { year: e.target.value })}
                  className="w-24 bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-emerald-400 font-bold"
                />
                <input
                  type="text"
                  value={item.epoch}
                  onChange={(e) => updateMilestone(idx, { epoch: e.target.value })}
                  className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-zinc-300 font-mono text-[11px]"
                />
                <select
                  value={item.category}
                  onChange={(e) =>
                    updateMilestone(idx, { category: e.target.value as TimelineMilestone["category"] })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded px-2 py-1 text-zinc-400 text-[11px]"
                >
                  <option value="Networking & Kernel">Networking & Kernel</option>
                  <option value="Game Server Architecture">Game Server Architecture</option>
                  <option value="AI & Autonomous Systems">AI & Autonomous Systems</option>
                  <option value="Quant Finance & Mesh">Quant Finance & Mesh</option>
                </select>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Judul Milestone"
                value={item.title}
                onChange={(e) => updateMilestone(idx, { title: e.target.value })}
                className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100 font-semibold"
              />
              <input
                type="text"
                placeholder="Subtitle"
                value={item.subtitle}
                onChange={(e) => updateMilestone(idx, { subtitle: e.target.value })}
                className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-400"
              />
            </div>

            <textarea
              rows={2}
              value={item.description}
              onChange={(e) => updateMilestone(idx, { description: e.target.value })}
              className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-zinc-500 text-[10px] block mb-1">
                  TEMUAN / PENCAPAIAN (1 BARIS = 1 POIN)
                </label>
                <textarea
                  rows={3}
                  value={item.achievements.join("\n")}
                  onChange={(e) =>
                    updateMilestone(idx, {
                      achievements: e.target.value.split("\n").filter((l) => l.trim() !== ""),
                    })
                  }
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
                />
              </div>

              <div className="space-y-2">
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">STACK (PISAH KOMA)</label>
                  <input
                    type="text"
                    value={item.stack.join(", ")}
                    onChange={(e) =>
                      updateMilestone(idx, {
                        stack: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">TELEMETRI SINGKAT</label>
                  <div className="space-y-1.5">
                    {item.telemetry.map((tel, mIdx) => (
                      <div key={mIdx} className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={tel.label}
                          onChange={(e) =>
                            updateMilestone(idx, {
                              telemetry: item.telemetry.map((t, j) =>
                                j === mIdx ? { ...t, label: e.target.value } : t
                              ),
                            })
                          }
                          className="bg-zinc-900 border border-white/[0.06] rounded p-1 text-zinc-400 text-[11px]"
                        />
                        <input
                          type="text"
                          value={tel.value}
                          onChange={(e) =>
                            updateMilestone(idx, {
                              telemetry: item.telemetry.map((t, j) =>
                                j === mIdx ? { ...t, value: e.target.value } : t
                              ),
                            })
                          }
                          className="bg-zinc-900 border border-white/[0.06] rounded p-1 text-zinc-200 text-[11px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
