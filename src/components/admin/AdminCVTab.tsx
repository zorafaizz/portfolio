"use client";

import React from "react";
import { PortfolioData } from "@/lib/portfolio-data";
import { Save, Printer, Plus, Trash2 } from "lucide-react";

interface AdminCVTabProps {
  data: PortfolioData;
  setData: React.Dispatch<React.SetStateAction<PortfolioData>>;
  isSaving: boolean;
  onSave: () => void;
}

export function AdminCVTab({ data, setData, isSaving, onSave }: AdminCVTabProps) {
  const cv = data.cv;

  const updateCV = (nextCv: PortfolioData["cv"]) => {
    setData({ ...data, cv: nextCv });
  };

  return (
    <div className="space-y-6">
      {/* Header & Personal Info */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.06] gap-4">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">Live Curriculum Vitae Studio (Full Editor)</h3>
            <p className="text-zinc-500 text-[11px]">
              Edit biodata CV, sekolah & kelas, pengalaman, proyek, sertifikasi, dan skill di semua template CV.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => window.print()}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PRINT PDF A4</span>
            </button>

            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? "MENYIMPAN..." : "SIMPAN CV"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-zinc-500 text-[10px] block mb-1">NAMA DI CV</label>
            <input
              type="text"
              value={cv.personal.name}
              onChange={(e) =>
                updateCV({ ...cv, personal: { ...cv.personal, name: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>
          <div>
            <label className="text-zinc-500 text-[10px] block mb-1">JUDUL / TITLE DI CV</label>
            <input
              type="text"
              value={cv.personal.title}
              onChange={(e) =>
                updateCV({ ...cv, personal: { ...cv.personal, title: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>
          <div>
            <label className="text-zinc-500 text-[10px] block mb-1">LOKASI DI CV</label>
            <input
              type="text"
              value={cv.personal.location}
              onChange={(e) =>
                updateCV({ ...cv, personal: { ...cv.personal, location: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-zinc-500 text-[10px] block mb-1">EMAIL KONTAK</label>
            <input
              type="text"
              value={cv.personal.email}
              onChange={(e) =>
                updateCV({ ...cv, personal: { ...cv.personal, email: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200"
            />
          </div>
          <div>
            <label className="text-zinc-500 text-[10px] block mb-1">TELEPON / WA</label>
            <input
              type="text"
              value={cv.personal.phone}
              onChange={(e) =>
                updateCV({ ...cv, personal: { ...cv.personal, phone: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200"
            />
          </div>
          <div>
            <label className="text-zinc-500 text-[10px] block mb-1">URL GITHUB</label>
            <input
              type="text"
              value={cv.personal.github}
              onChange={(e) =>
                updateCV({ ...cv, personal: { ...cv.personal, github: e.target.value } })
              }
              className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2 text-zinc-200"
            />
          </div>
        </div>

        <div>
          <label className="text-zinc-400 block mb-1 text-[11px]">RINGKASAN CV (PROFESSIONAL SUMMARY)</label>
          <textarea
            rows={3}
            value={cv.personal.summary}
            onChange={(e) =>
              updateCV({ ...cv, personal: { ...cv.personal, summary: e.target.value } })
            }
            className="w-full bg-zinc-950 border border-white/[0.08] rounded p-2.5 text-zinc-100 text-xs leading-relaxed"
          />
        </div>
      </div>

      {/* Education CRUD (Nama Sekolah, Kelas, Jurusan) */}
      <div className="rounded-xl border border-emerald-500/20 bg-[#0d0d10] p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
          <div>
            <h4 className="text-sm font-semibold text-emerald-400">Pendidikan di CV (Nama Sekolah, Jurusan & Kelas)</h4>
            <p className="text-zinc-500 text-[11px]">Ditampilkan pada template ATS Clean & TKJ Spec-Sheet.</p>
          </div>
          <button
            onClick={() =>
              updateCV({
                ...cv,
                education: [
                  ...cv.education,
                  {
                    institution: "Nama Sekolah Baru",
                    degree: "Jurusan / Program",
                    period: "2023 — Sekarang (Kelas 12)",
                    status: "Aktif",
                    details: ["Pencapaian atau fokus pembelajaran."],
                  },
                ],
              })
            }
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
          >
            <Plus className="w-3 h-3 text-emerald-400" />
            <span>TAMBAH PENDIDIKAN</span>
          </button>
        </div>

        <div className="space-y-4">
          {cv.education.map((edu, idx) => (
            <div key={idx} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-[11px] font-semibold">PENDIDIKAN #{idx + 1}</span>
                <button
                  onClick={() => {
                    if (cv.education.length <= 1) return;
                    updateCV({ ...cv, education: cv.education.filter((_, i) => i !== idx) });
                  }}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">NAMA SEKOLAH / KAMPUS</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        education: cv.education.map((item, i) =>
                          i === idx ? { ...item, institution: e.target.value } : item
                        ),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">JURUSAN / GELAR</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        education: cv.education.map((item, i) =>
                          i === idx ? { ...item, degree: e.target.value } : item
                        ),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">PERIODE / KELAS</label>
                  <input
                    type="text"
                    value={edu.period}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        education: cv.education.map((item, i) =>
                          i === idx ? { ...item, period: e.target.value } : item
                        ),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-200"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] block mb-1">STATUS</label>
                  <input
                    type="text"
                    value={edu.status}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        education: cv.education.map((item, i) =>
                          i === idx ? { ...item, status: e.target.value } : item
                        ),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-200"
                  />
                </div>
              </div>
              <div>
                <label className="text-zinc-500 text-[10px] block mb-1">POIN DETAIL (1 BARIS = 1 POIN)</label>
                <textarea
                  rows={3}
                  value={edu.details.join("\n")}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      education: cv.education.map((item, i) =>
                        i === idx
                          ? { ...item, details: e.target.value.split("\n").filter((l) => l.trim() !== "") }
                          : item
                      ),
                    })
                  }
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience CRUD */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
          <h4 className="text-sm font-semibold text-zinc-100">Pengalaman Teknis & Organisasi</h4>
          <button
            onClick={() =>
              updateCV({
                ...cv,
                experience: [
                  ...cv.experience,
                  {
                    role: "Role Baru",
                    organization: "Organisasi / Cluster",
                    period: "2024 — Sekarang",
                    location: "Remote",
                    highlights: ["Pencapaian utama."],
                  },
                ],
              })
            }
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
          >
            <Plus className="w-3 h-3 text-emerald-400" />
            <span>TAMBAH PENGALAMAN</span>
          </button>
        </div>

        <div className="space-y-4">
          {cv.experience.map((exp, idx) => (
            <div key={idx} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-emerald-400 text-[11px] font-semibold">PENGALAMAN #{idx + 1}</span>
                <button
                  onClick={() => {
                    if (cv.experience.length <= 1) return;
                    updateCV({ ...cv, experience: cv.experience.filter((_, i) => i !== idx) });
                  }}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      experience: cv.experience.map((item, i) =>
                        i === idx ? { ...item, role: e.target.value } : item
                      ),
                    })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100"
                />
                <input
                  type="text"
                  placeholder="Organisasi"
                  value={exp.organization}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      experience: cv.experience.map((item, i) =>
                        i === idx ? { ...item, organization: e.target.value } : item
                      ),
                    })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-200"
                />
                <input
                  type="text"
                  placeholder="Periode"
                  value={exp.period}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      experience: cv.experience.map((item, i) =>
                        i === idx ? { ...item, period: e.target.value } : item
                      ),
                    })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300"
                />
                <input
                  type="text"
                  placeholder="Lokasi"
                  value={exp.location}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      experience: cv.experience.map((item, i) =>
                        i === idx ? { ...item, location: e.target.value } : item
                      ),
                    })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300"
                />
              </div>
              <div>
                <label className="text-zinc-500 text-[10px] block mb-1">HIGHLIGHTS (1 BARIS = 1 POIN)</label>
                <textarea
                  rows={3}
                  value={exp.highlights.join("\n")}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      experience: cv.experience.map((item, i) =>
                        i === idx
                          ? { ...item, highlights: e.target.value.split("\n").filter((l) => l.trim() !== "") }
                          : item
                      ),
                    })
                  }
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-2 text-zinc-300 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects CRUD */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
          <h4 className="text-sm font-semibold text-zinc-100">Proyek Production di CV</h4>
          <button
            onClick={() =>
              updateCV({
                ...cv,
                projects: [
                  ...cv.projects,
                  {
                    title: "Proyek Baru",
                    role: "Lead Builder",
                    period: "2025",
                    stack: ["Next.js", "TypeScript"],
                    summary: "Deskripsi singkat proyek.",
                    metrics: "99.9% uptime",
                  },
                ],
              })
            }
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
          >
            <Plus className="w-3 h-3 text-emerald-400" />
            <span>TAMBAH PROYEK</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cv.projects.map((proj, idx) => (
            <div key={idx} className="p-4 rounded-lg border border-white/[0.06] bg-zinc-950 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-emerald-400 text-[11px] font-semibold">PROYEK #{idx + 1}</span>
                <button
                  onClick={() => {
                    if (cv.projects.length <= 1) return;
                    updateCV({ ...cv, projects: cv.projects.filter((_, i) => i !== idx) });
                  }}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <input
                type="text"
                placeholder="Judul Proyek"
                value={proj.title}
                onChange={(e) =>
                  updateCV({
                    ...cv,
                    projects: cv.projects.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p)),
                  })
                }
                className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100 font-medium"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Role"
                  value={proj.role}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      projects: cv.projects.map((p, i) => (i === idx ? { ...p, role: e.target.value } : p)),
                    })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300"
                />
                <input
                  type="text"
                  placeholder="Periode"
                  value={proj.period}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      projects: cv.projects.map((p, i) => (i === idx ? { ...p, period: e.target.value } : p)),
                    })
                  }
                  className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Ringkasan"
                value={proj.summary}
                onChange={(e) =>
                  updateCV({
                    ...cv,
                    projects: cv.projects.map((p, i) => (i === idx ? { ...p, summary: e.target.value } : p)),
                  })
                }
                className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300 text-xs"
              />
              <input
                type="text"
                placeholder="Stack (pisah koma)"
                value={proj.stack.join(", ")}
                onChange={(e) =>
                  updateCV({
                    ...cv,
                    projects: cv.projects.map((p, i) =>
                      i === idx
                        ? { ...p, stack: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) }
                        : p
                    ),
                  })
                }
                className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-[11px]"
              />
              <input
                type="text"
                placeholder="Metrik hasil"
                value={proj.metrics}
                onChange={(e) =>
                  updateCV({
                    ...cv,
                    projects: cv.projects.map((p, i) => (i === idx ? { ...p, metrics: e.target.value } : p)),
                  })
                }
                className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-emerald-400 text-[11px]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Skills CRUD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
            <h4 className="text-sm font-semibold text-zinc-100">Sertifikasi</h4>
            <button
              onClick={() =>
                updateCV({
                  ...cv,
                  certifications: [
                    ...cv.certifications,
                    { name: "Sertifikasi Baru", issuer: "Lembaga", year: "2025", status: "Verified" },
                  ],
                })
              }
              className="flex items-center space-x-1 px-2.5 py-1 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
            >
              <Plus className="w-3 h-3 text-emerald-400" />
              <span>TAMBAH</span>
            </button>
          </div>

          <div className="space-y-3">
            {cv.certifications.map((cert, idx) => (
              <div key={idx} className="p-3 rounded border border-white/[0.06] bg-zinc-950 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        certifications: cv.certifications.map((c, i) =>
                          i === idx ? { ...c, name: e.target.value } : c
                        ),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-100"
                  />
                  <button
                    onClick={() => {
                      if (cv.certifications.length <= 1) return;
                      updateCV({
                        ...cv,
                        certifications: cv.certifications.filter((_, i) => i !== idx),
                      });
                    }}
                    className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        certifications: cv.certifications.map((c, i) =>
                          i === idx ? { ...c, issuer: e.target.value } : c
                        ),
                      })
                    }
                    className="col-span-2 bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300 text-[11px]"
                  />
                  <input
                    type="text"
                    value={cert.year}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        certifications: cv.certifications.map((c, i) =>
                          i === idx ? { ...c, year: e.target.value } : c
                        ),
                      })
                    }
                    className="bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-400 text-[11px]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
            <h4 className="text-sm font-semibold text-zinc-100">Kategori Skill CV</h4>
            <button
              onClick={() =>
                updateCV({
                  ...cv,
                  skills: [...cv.skills, { category: "Kategori Baru", skills: ["Skill 1", "Skill 2"] }],
                })
              }
              className="flex items-center space-x-1 px-2.5 py-1 rounded border border-white/[0.08] bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
            >
              <Plus className="w-3 h-3 text-emerald-400" />
              <span>TAMBAH</span>
            </button>
          </div>

          <div className="space-y-3">
            {cv.skills.map((sg, idx) => (
              <div key={idx} className="p-3 rounded border border-white/[0.06] bg-zinc-950 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={sg.category}
                    onChange={(e) =>
                      updateCV({
                        ...cv,
                        skills: cv.skills.map((s, i) =>
                          i === idx ? { ...s, category: e.target.value } : s
                        ),
                      })
                    }
                    className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-emerald-400 font-semibold"
                  />
                  <button
                    onClick={() => {
                      if (cv.skills.length <= 1) return;
                      updateCV({ ...cv, skills: cv.skills.filter((_, i) => i !== idx) });
                    }}
                    className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Pisahkan skill dengan koma"
                  value={sg.skills.join(", ")}
                  onChange={(e) =>
                    updateCV({
                      ...cv,
                      skills: cv.skills.map((s, i) =>
                        i === idx
                          ? { ...s, skills: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) }
                          : s
                      ),
                    })
                  }
                  className="w-full bg-zinc-900 border border-white/[0.06] rounded p-1.5 text-zinc-300 text-[11px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Save */}
      <div className="flex justify-end">
        <button
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center space-x-1.5 px-5 py-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? "MENYIMPAN..." : "SIMPAN SELURUH CV"}</span>
        </button>
      </div>
    </div>
  );
}
