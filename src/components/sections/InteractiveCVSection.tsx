"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, CVData } from "@/lib/portfolio-data";
import { useLanguage } from "@/lib/i18n";
import {
  PrinterGlyphIcon,
  VerifiedMarkIcon,
  StackPlanesIcon,
  CodeBracketIcon,
} from "@/components/icons/CustomIcons";

type CVTemplate = "ats" | "silicon" | "tkj";

interface InteractiveCVSectionProps {
  customCv?: CVData;
}

export function InteractiveCVSection({ customCv }: InteractiveCVSectionProps) {
  const { t } = useLanguage();
  const cv: CVData = customCv || PORTFOLIO_DATA.cv;
  const [template, setTemplate] = useState<CVTemplate>("ats");

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const docSheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const sheet = docSheetRef.current;
    if (!section || !sheet) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sheet,
        {
          y: 28,
          opacity: 0.75,
        },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 35%",
            scrub: 0.45,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <section
      id="cv"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto text-[#DEDDD5]"
    >
      {/* Editorial Section Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-[rgba(166,175,185,0.16)] mb-10 gap-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E04D55] block mb-2.5">
            04 // {t.cv.eyebrow}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#DEDDD5] leading-[1.05]">
            {t.cv.title}
          </h2>
          <p className="text-[#A6AFB9] text-sm sm:text-base max-w-md mt-3 leading-relaxed font-sans">
            {t.cv.description}
          </p>
        </div>

        {/* Live Controls: Template Switcher & Print CTA */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center border border-[rgba(166,175,185,0.22)] bg-[#181A1F] p-1 font-mono text-[11px]">
            <button
              onClick={() => setTemplate("ats")}
              className={`min-h-[38px] px-3 py-1.5 transition-colors cursor-pointer ${
                template === "ats"
                  ? "bg-[#C72E36] text-[#DEDDD5] font-bold"
                  : "text-[#A6AFB9] hover:text-[#DEDDD5]"
              }`}
            >
              {t.cv.templates.ats}
            </button>
            <button
              onClick={() => setTemplate("silicon")}
              className={`min-h-[38px] px-3 py-1.5 transition-colors cursor-pointer ${
                template === "silicon"
                  ? "bg-[#C72E36] text-[#DEDDD5] font-bold"
                  : "text-[#A6AFB9] hover:text-[#DEDDD5]"
              }`}
            >
              {t.cv.templates.silicon}
            </button>
            <button
              onClick={() => setTemplate("tkj")}
              className={`min-h-[38px] px-3 py-1.5 transition-colors cursor-pointer ${
                template === "tkj"
                  ? "bg-[#C72E36] text-[#DEDDD5] font-bold"
                  : "text-[#A6AFB9] hover:text-[#DEDDD5]"
              }`}
            >
              {t.cv.templates.tkj}
            </button>
          </div>

          <button
            onClick={handlePrintPDF}
            className="flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#DEDDD5] hover:bg-[#C72E36] text-[#101114] hover:text-[#DEDDD5] font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <PrinterGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.cv.printBtn}</span>
          </button>
        </div>
      </div>

      {/* Flat Editorial CV Sheet Container */}
      <div className="flex justify-center">
        <div
          ref={docSheetRef}
          id="cv-printable-document"
          className={`w-full max-w-4xl transition-colors duration-300 shadow-2xl overflow-hidden ${
            template === "ats"
              ? "bg-[#DEDDD5] text-[#101114] border border-[rgba(16,17,20,0.22)]"
              : template === "silicon"
              ? "bg-[#16181D] text-[#DEDDD5] border border-[rgba(166,175,185,0.22)]"
              : "bg-[#101114] text-[#DEDDD5] border border-[#C72E36]/45 font-mono"
          }`}
        >
          {/* ==================================================== */}
          {/* TEMPLATE 1: ATS EXECUTIVE CLEAN (White / High-Contrast) */}
          {/* ==================================================== */}
          {template === "ats" && (
            <div className="p-8 sm:p-12 space-y-8 font-sans text-sm leading-relaxed">
              {/* Header */}
              <div className="border-b-2 border-zinc-900 pb-6 text-center space-y-2">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 uppercase">
                  {cv.personal.name}
                </h1>
                <p className="text-base font-semibold text-zinc-700 tracking-wide uppercase">
                  {cv.personal.title}
                </p>
                <div className="flex flex-wrap justify-center items-center gap-3 text-xs text-zinc-600 font-mono pt-1">
                  <span>{cv.personal.location}</span>
                  <span>|</span>
                  <span>{cv.personal.email}</span>
                  <span>|</span>
                  <span>{cv.personal.phone}</span>
                  <span>|</span>
                  <span>{cv.personal.github}</span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-950 uppercase border-b border-zinc-300 pb-1 mb-2.5">
                  {t.cv.atsSummary}
                </h2>
                <p className="text-zinc-700 text-xs sm:text-sm text-justify leading-relaxed">
                  {cv.personal.summary}
                </p>
              </div>

              {/* Work Experience */}
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-950 uppercase border-b border-zinc-300 pb-1 mb-4">
                  {t.cv.atsExperience}
                </h2>
                <div className="space-y-5">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <span className="font-bold text-zinc-900 text-sm">{exp.role}</span>
                        <span className="text-xs font-mono text-zinc-600">{exp.period}</span>
                      </div>
                      <div className="flex justify-between text-xs text-zinc-700 font-medium">
                        <span>{exp.organization}</span>
                        <span>{exp.location}</span>
                      </div>
                      <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-zinc-700">
                        {exp.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Projects */}
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-950 uppercase border-b border-zinc-300 pb-1 mb-4">
                  {t.cv.atsProjects}
                </h2>
                <div className="space-y-4">
                  {cv.projects.map((proj, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <span className="font-bold text-zinc-900 text-xs sm:text-sm">
                          {proj.title} // <span className="font-normal text-zinc-600">{proj.role}</span>
                        </span>
                        <span className="text-xs font-mono text-zinc-600">{proj.period}</span>
                      </div>
                      <p className="text-xs text-zinc-700">{proj.summary}</p>
                      <div className="text-[11px] font-mono text-zinc-600 flex flex-wrap gap-2 pt-0.5">
                        <span className="font-semibold text-zinc-900">STACK:</span>
                        <span>{proj.stack.join(", ")}</span>
                        <span>|</span>
                        <span className="font-semibold text-zinc-900">METRICS:</span>
                        <span>{proj.metrics}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-950 uppercase border-b border-zinc-300 pb-1 mb-3">
                  {t.cv.atsEducation}
                </h2>
                {cv.education.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs sm:text-sm">
                      <span className="font-bold text-zinc-900">{edu.institution}</span>
                      <span className="font-mono text-xs text-zinc-600">{edu.period}</span>
                    </div>
                    <p className="text-xs font-medium text-zinc-800">{edu.degree} — {edu.status}</p>
                    <ul className="list-disc list-outside pl-4 space-y-0.5 text-xs text-zinc-700 pt-1">
                      {edu.details.map((d, dIdx) => (
                        <li key={dIdx}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-950 uppercase border-b border-zinc-300 pb-1 mb-3">
                  {t.cv.atsSkills}
                </h2>
                <div className="space-y-1.5 text-xs text-zinc-800">
                  {cv.skills.map((skillGroup, idx) => (
                    <div key={idx}>
                      <strong className="font-bold text-zinc-950">{skillGroup.category}:</strong>{" "}
                      <span>{skillGroup.skills.join(", ")}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h2 className="text-xs font-bold tracking-widest text-zinc-950 uppercase border-b border-zinc-300 pb-1 mb-2">
                  {t.cv.atsCerts}
                </h2>
                <div className="space-y-1 text-xs text-zinc-700">
                  {cv.certifications.map((cert, idx) => (
                    <div key={idx} className="flex justify-between items-baseline">
                      <span><strong>{cert.name}</strong> — {cert.issuer}</span>
                      <span className="font-mono text-zinc-600">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TEMPLATE 2: SILICON VALLEY DARK (Linear / Vercel Dark) */}
          {/* ==================================================== */}
          {template === "silicon" && (
            <div className="p-8 sm:p-12 space-y-8 font-sans text-sm">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/[0.08] gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 block mb-2">
                    SYSTEMS ARCHITECT & NETWORK ENGINEER
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
                    {cv.personal.name}
                  </h1>
                  <p className="text-zinc-400 text-xs sm:text-sm mt-1">{cv.personal.title}</p>
                </div>

                <div className="font-mono text-xs text-zinc-400 space-y-1 sm:text-right">
                  <p className="text-zinc-200">{cv.personal.email}</p>
                  <p>{cv.personal.phone}</p>
                  <p>{cv.personal.location}</p>
                  <p className="text-[#E04D55]">{cv.personal.github}</p>
                </div>
              </div>

              {/* Summary */}
              <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#101114]/70 text-xs sm:text-sm text-[#DEDDD5]/90 leading-relaxed">
                {cv.personal.summary}
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 font-mono text-xs text-[#A6AFB9] pb-2 border-b border-[rgba(166,175,185,0.14)]">
                  <StackPlanesIcon className="w-3.5 h-3.5 text-[#E04D55]" strokeWidth={1.5} />
                  <span className="uppercase font-semibold text-[#DEDDD5]">{t.cv.siliconExperience}</span>
                </div>
                <div className="space-y-6">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx} className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#101114]/50 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <span className="font-semibold text-[#DEDDD5] text-sm">{exp.role}</span>
                        <span className="font-mono text-xs text-[#A6AFB9]">{exp.period}</span>
                      </div>
                      <div className="font-mono text-xs text-[#E04D55]">{exp.organization}</div>
                      <div className="space-y-1.5 pt-1 text-xs text-[#A6AFB9]">
                        {exp.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="flex items-start space-x-2">
                            <VerifiedMarkIcon className="w-3.5 h-3.5 text-[#E04D55] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects Grid */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 font-mono text-xs text-[#A6AFB9] pb-2 border-b border-[rgba(166,175,185,0.14)]">
                  <CodeBracketIcon className="w-3.5 h-3.5 text-[#E04D55]" strokeWidth={1.5} />
                  <span className="uppercase font-semibold text-[#DEDDD5]">{t.cv.siliconProjects}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cv.projects.map((proj, idx) => (
                    <div key={idx} className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#181A1F] flex flex-col justify-between">
                      <div>
                        <span className="font-semibold text-[#DEDDD5] text-xs sm:text-sm block">{proj.title}</span>
                        <span className="font-mono text-[11px] text-[#A6AFB9] block mb-2">{proj.role} // {proj.period}</span>
                        <p className="text-xs text-[#A6AFB9] leading-relaxed">{proj.summary}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[rgba(166,175,185,0.12)] font-mono text-[10px] text-[#E04D55]">
                        METRICS: {proj.metrics}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Badges */}
              <div className="space-y-3">
                <span className="font-mono text-xs text-zinc-400 block uppercase font-semibold">{t.cv.siliconSkills}</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {cv.skills.map((sg, idx) => (
                    <div key={idx} className="p-3 rounded border border-white/[0.04] bg-zinc-950/60 font-mono">
                      <span className="text-zinc-500 block text-[10px] uppercase mb-1">{sg.category}</span>
                      <div className="flex flex-wrap gap-1">
                        {sg.skills.map((s, sIdx) => (
                          <span key={sIdx} className="px-1.5 py-0.5 rounded bg-zinc-900 border border-white/[0.06] text-zinc-300 text-[10px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TEMPLATE 3: TKJ & SYSTEMS SPEC-SHEET (Technical Spec) */}
          {/* ==================================================== */}
          {template === "tkj" && (
            <div className="p-8 sm:p-12 space-y-6 font-mono text-xs text-[#DEDDD5] leading-relaxed">
              {/* Telemetry Header */}
              <div className="p-4 border border-[#C72E36]/45 bg-[#181A1F] space-y-2">
                <div className="flex items-center justify-between text-[#E04D55] text-sm font-semibold">
                  <span>SPEC-SHEET // TKJ-SYS-012</span>
                  <span>STATUS: ROOT_VERIFIED</span>
                </div>
                <div className="text-[#DEDDD5] text-lg font-bold">
                  {cv.personal.name} // {cv.personal.title}
                </div>
                <div className="text-[11px] text-[#A6AFB9] flex flex-wrap gap-4">
                  <span>HOST: LINUX 6.8.0-GENERIC</span>
                  <span>IP_STACK: DUAL_STACK_V4_V6</span>
                  <span>LOCATION: JAKARTA_ID</span>
                </div>
              </div>

              {/* Summary Spec */}
              <div className="border border-[rgba(166,175,185,0.18)] p-4 bg-[#16181D]">
                <span className="text-[#A6AFB9] block text-[10px] mb-1">{t.cv.tkjAbstract}</span>
                <p className="text-[#DEDDD5] text-xs">{cv.personal.summary}</p>
              </div>

              {/* Operational Experience Table */}
              <div className="border border-[rgba(166,175,185,0.18)] overflow-hidden">
                <div className="bg-[#26282D] px-4 py-2 border-b border-[rgba(166,175,185,0.18)] text-[#DEDDD5] font-semibold text-[11px]">
                  {t.cv.tkjExperience}
                </div>
                <div className="divide-y divide-[rgba(166,175,185,0.12)]">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx} className="p-4 space-y-1.5">
                      <div className="flex justify-between items-baseline text-[#DEDDD5] font-bold">
                        <span>{exp.role}</span>
                        <span className="text-[#A6AFB9] text-[10px]">{exp.period}</span>
                      </div>
                      <span className="text-[#E04D55] text-[11px] block">{exp.organization}</span>
                      <div className="space-y-1 text-[#A6AFB9] text-[11px] pt-1">
                        {exp.highlights.map((h, hIdx) => (
                          <p key={hIdx}>&gt; {h}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Network & Infrastructure Protocols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-[rgba(166,175,185,0.18)] bg-[#16181D]">
                  <span className="text-[#E04D55] font-semibold block mb-2">{t.cv.tkjNetwork}</span>
                  <p>• WireGuard kernel-accelerated VPN mesh</p>
                  <p>• Unbound recursive DNS-over-HTTPS</p>
                  <p>• MikroTik RouterOS & Cisco VLAN switching</p>
                  <p>• Stateful firewalling: iptables + UFW</p>
                </div>
                <div className="p-4 border border-[rgba(166,175,185,0.18)] bg-[#16181D]">
                  <span className="text-[#DEDDD5] font-semibold block mb-2">{t.cv.tkjGame}</span>
                  <p>• Purpur / Folia 20.00 TPS constant</p>
                  <p>• JVM Aikar G1GC garbage collection flags</p>
                  <p>• MariaDB async connection pooling</p>
                  <p>• Redis real-time state synchronization</p>
                </div>
              </div>

              {/* Education & Certifications */}
              <div className="p-4 border border-white/[0.08] rounded bg-zinc-950 space-y-2">
                <span className="text-zinc-500 block text-[10px]">{t.cv.tkjAcademic}</span>
                {cv.education.map((edu, idx) => (
                  <p key={idx}>
                    <strong className="text-zinc-200">{edu.institution}:</strong> {edu.degree} ({edu.period})
                  </p>
                ))}
                <p>
                  <strong className="text-zinc-200">Certifications:</strong>{" "}
                  {cv.certifications.map((c) => `${c.name} (${c.year})`).join(", ")}.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
