"use client";

import React from "react";
import { DomainItem, PortfolioData } from "@/lib/portfolio-data";
import { Save, Plus, Trash2 } from "lucide-react";

interface AdminDomainsTabProps {
  data: PortfolioData;
  setData: React.Dispatch<React.SetStateAction<PortfolioData>>;
  isSaving: boolean;
  onSave: () => void;
}

export function AdminDomainsTab({ data, setData, isSaving, onSave }: AdminDomainsTabProps) {
  const updateDomain = (dIdx: number, patch: Partial<DomainItem>) => {
    setData({
      ...data,
      domains: data.domains.map((dom, i) => (i === dIdx ? { ...dom, ...patch } : dom)),
    });
  };

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Specialized Domains Inspector (Full Editor)</h3>
          <p className="text-zinc-500 text-[11px]">
            Edit detail 4 pilar rekayasa termasuk sub-bidang, fitur teknis, spec cards, dan stack layer topologi.
          </p>
        </div>

        <button
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "MENYIMPAN..." : "SIMPAN DOMAINS"}</span>
        </button>
      </div>

      <div className="space-y-8">
        {data.domains.map((dom, dIdx) => (
          <div key={dom.id} className="p-5 rounded-lg border border-white/[0.08] bg-zinc-950 space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <span className="text-emerald-400 font-bold">
                DOMAIN {dom.number} // {dom.id}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-500 text-[10px] block mb-1">DOMAIN TITLE</label>
                <input
                  type="text"
                  value={dom.title}
                  onChange={(e) => updateDomain(dIdx, { title: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100 font-medium"
                />
              </div>
              <div>
                <label className="text-zinc-500 text-[10px] block mb-1">SUBTITLE</label>
                <input
                  type="text"
                  value={dom.subtitle}
                  onChange={(e) => updateDomain(dIdx, { subtitle: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300"
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-500 text-[10px] block mb-1">OVERVIEW</label>
              <textarea
                rows={2}
                value={dom.overview}
                onChange={(e) => updateDomain(dIdx, { overview: e.target.value })}
                className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
              />
            </div>

            {/* Architecture Layer Stack */}
            <div className="space-y-2 p-3.5 rounded border border-white/[0.06] bg-zinc-900/40">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-[11px] font-semibold">SYSTEM LAYER TOPOLOGY</span>
                <button
                  onClick={() =>
                    updateDomain(dIdx, {
                      architecture: [
                        ...dom.architecture,
                        { layer: "Layer", technology: "Tech", role: "Role" },
                      ],
                    })
                  }
                  className="text-[10px] text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Tambah Layer</span>
                </button>
              </div>
              {dom.architecture.map((arch, aIdx) => (
                <div key={aIdx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={arch.layer}
                    onChange={(e) =>
                      updateDomain(dIdx, {
                        architecture: dom.architecture.map((a, j) =>
                          j === aIdx ? { ...a, layer: e.target.value } : a
                        ),
                      })
                    }
                    className="col-span-3 bg-zinc-950 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-[11px]"
                  />
                  <input
                    type="text"
                    value={arch.technology}
                    onChange={(e) =>
                      updateDomain(dIdx, {
                        architecture: dom.architecture.map((a, j) =>
                          j === aIdx ? { ...a, technology: e.target.value } : a
                        ),
                      })
                    }
                    className="col-span-4 bg-zinc-950 border border-white/[0.06] rounded p-1.5 text-zinc-200 text-[11px]"
                  />
                  <input
                    type="text"
                    value={arch.role}
                    onChange={(e) =>
                      updateDomain(dIdx, {
                        architecture: dom.architecture.map((a, j) =>
                          j === aIdx ? { ...a, role: e.target.value } : a
                        ),
                      })
                    }
                    className="col-span-4 bg-zinc-950 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-[11px]"
                  />
                  <button
                    onClick={() => {
                      if (dom.architecture.length <= 1) return;
                      updateDomain(dIdx, {
                        architecture: dom.architecture.filter((_, j) => j !== aIdx),
                      });
                    }}
                    className="col-span-1 text-zinc-500 hover:text-rose-400 cursor-pointer flex justify-center"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            {/* Subfields */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-[11px] font-semibold">SUBFIELDS / MODUL</span>
                <button
                  onClick={() =>
                    updateDomain(dIdx, {
                      subfields: [
                        ...dom.subfields,
                        {
                          title: "Subfield Baru",
                          description: "Deskripsi modul.",
                          features: ["Fitur 1"],
                          specs: [{ label: "Spec", value: "Value" }],
                        },
                      ],
                    })
                  }
                  className="text-[10px] text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Tambah Subfield</span>
                </button>
              </div>

              {dom.subfields.map((sub, sIdx) => (
                <div key={sIdx} className="p-3.5 rounded border border-white/[0.06] bg-zinc-900/30 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={sub.title}
                      onChange={(e) =>
                        updateDomain(dIdx, {
                          subfields: dom.subfields.map((sf, j) =>
                            j === sIdx ? { ...sf, title: e.target.value } : sf
                          ),
                        })
                      }
                      className="w-full bg-zinc-950 border border-white/[0.06] rounded p-1.5 text-zinc-100 font-medium"
                    />
                    <button
                      onClick={() => {
                        if (dom.subfields.length <= 1) return;
                        updateDomain(dIdx, {
                          subfields: dom.subfields.filter((_, j) => j !== sIdx),
                        });
                      }}
                      className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={sub.description}
                    onChange={(e) =>
                      updateDomain(dIdx, {
                        subfields: dom.subfields.map((sf, j) =>
                          j === sIdx ? { ...sf, description: e.target.value } : sf
                        ),
                      })
                    }
                    className="w-full bg-zinc-950 border border-white/[0.06] rounded p-1.5 text-zinc-300 text-xs"
                  />
                  <div>
                    <label className="text-zinc-500 text-[10px] block mb-1">FITUR (1 BARIS = 1 POIN)</label>
                    <textarea
                      rows={3}
                      value={sub.features.join("\n")}
                      onChange={(e) =>
                        updateDomain(dIdx, {
                          subfields: dom.subfields.map((sf, j) =>
                            j === sIdx
                              ? { ...sf, features: e.target.value.split("\n").filter((l) => l.trim() !== "") }
                              : sf
                          ),
                        })
                      }
                      className="w-full bg-zinc-950 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-[11px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
