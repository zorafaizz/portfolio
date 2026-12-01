import { PortfolioData, PORTFOLIO_DATA } from "./portfolio-data";

export interface ValidationReport {
  isValid: boolean;
  fixesApplied: string[];
  anomalies: string[];
  sanitizedData: PortfolioData;
}

// Helper to sanitize strings from script tags and normalize whitespaces
function sanitizeString(str: unknown, fallback = ""): string {
  if (typeof str !== "string") return fallback;
  return str
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .trim();
}

function sanitizeNumber(val: unknown, min: number, max: number, fallback: number): number {
  const num = Number(val);
  if (isNaN(num)) return fallback;
  return Math.min(Math.max(num, min), max);
}

export function validateAndRepairPortfolioData(input: unknown): ValidationReport {
  const fixes: string[] = [];
  const anomalies: string[] = [];

  if (!input || typeof input !== "object") {
    fixes.push("Input bukan objek yang valid, data direset ke standar PORTFOLIO_DATA.");
    return {
      isValid: false,
      fixesApplied: fixes,
      anomalies: ["Nilai root bukan objek JSON."],
      sanitizedData: JSON.parse(JSON.stringify(PORTFOLIO_DATA)),
    };
  }

  const raw = input as Record<string, any>;
  const base: PortfolioData = JSON.parse(JSON.stringify(PORTFOLIO_DATA));

  // 1. Sanitize Identity
  const identityRaw = raw.identity || {};
  const identity = {
    name: sanitizeString(identityRaw.name, base.identity.name),
    shortName: sanitizeString(identityRaw.shortName, base.identity.shortName),
    handle: sanitizeString(identityRaw.handle, base.identity.handle),
    role: sanitizeString(identityRaw.role, base.identity.role),
    education: {
      status: sanitizeString(identityRaw.education?.status, base.identity.education.status),
      major: sanitizeString(identityRaw.education?.major, base.identity.education.major),
      fieldCode: sanitizeString(identityRaw.education?.fieldCode, base.identity.education.fieldCode),
      institution: sanitizeString(identityRaw.education?.institution, base.identity.education.institution),
      track: sanitizeString(identityRaw.education?.track, base.identity.education.track),
    },
    location: sanitizeString(identityRaw.location, base.identity.location),
    positioningStatement: sanitizeString(
      identityRaw.positioningStatement,
      base.identity.positioningStatement
    ),
    telemetry: {
      status: sanitizeString(identityRaw.telemetry?.status, base.identity.telemetry.status),
      uptime: sanitizeString(identityRaw.telemetry?.uptime, base.identity.telemetry.uptime),
      currentTPS: sanitizeString(identityRaw.telemetry?.currentTPS, base.identity.telemetry.currentTPS),
      kernel: sanitizeString(identityRaw.telemetry?.kernel, base.identity.telemetry.kernel),
      securityClearance: sanitizeString(
        identityRaw.telemetry?.securityClearance,
        base.identity.telemetry.securityClearance
      ),
    },
  };

  if (!identityRaw.name) {
    fixes.push("Nama kosong diperbaiki menggunakan nilai bawaan.");
  }

  // 2. Sanitize Manifesto Paragraphs
  let manifestoParagraphs: string[] = [];
  if (Array.isArray(raw.manifestoParagraphs) && raw.manifestoParagraphs.length > 0) {
    manifestoParagraphs = raw.manifestoParagraphs
      .map((p: unknown) => sanitizeString(p))
      .filter((p: string) => p.length > 0);
  }
  if (manifestoParagraphs.length === 0) {
    manifestoParagraphs = [...base.manifestoParagraphs];
    fixes.push("Paragraf manifesto kosong, dipulihkan dari data default.");
  }

  // 3. Sanitize Marquee Items
  let marqueeItems: string[] = [];
  if (Array.isArray(raw.marqueeItems) && raw.marqueeItems.length > 0) {
    marqueeItems = raw.marqueeItems
      .map((m: unknown) => sanitizeString(m))
      .filter((m: string) => m.length > 0);
  }
  if (marqueeItems.length === 0) {
    marqueeItems = [...base.marqueeItems];
    fixes.push("Item pita marquee kosong, dipulihkan dari data default.");
  }

  // 4. Sanitize Technologies (TechItem[])
  let technologies = base.technologies;
  if (Array.isArray(raw.technologies) && raw.technologies.length > 0) {
    technologies = raw.technologies.map((t: any, idx: number) => {
      const id = sanitizeString(t.id, `tech-${idx + 1}`);
      const name = sanitizeString(t.name, `Technology ${idx + 1}`);
      const category = ["Language", "Runtime", "System", "Specialty"].includes(t.category)
        ? t.category
        : "Specialty";
      const proficiency = sanitizeNumber(t.proficiency, 0, 100, 80);
      const spec = sanitizeString(t.spec, "Production Optimized");
      const color = sanitizeString(t.color, "#10b981");

      const details = Array.isArray(t.details)
        ? t.details.map((d: unknown) => sanitizeString(d)).filter(Boolean)
        : ["Penerapan arsitektur berkinerja tinggi."];

      const metrics = Array.isArray(t.metrics)
        ? t.metrics.map((m: any) => ({
            label: sanitizeString(m?.label, "Metric"),
            value: sanitizeString(m?.value, "100%"),
          }))
        : [{ label: "Standard", value: "Verified" }];

      if (t.proficiency > 100 || t.proficiency < 0) {
        fixes.push(`Proficiency ${name} (${t.proficiency}) dibatasi ke rentang aman 0-100.`);
      }

      return { id, name, category, proficiency, spec, color, details, metrics };
    });
  }

  // 5. Sanitize Domains
  let domains = base.domains;
  if (Array.isArray(raw.domains) && raw.domains.length > 0) {
    domains = raw.domains.map((d: any, idx: number) => {
      const number = sanitizeString(d.number, `0${idx + 1}`);
      const id = sanitizeString(d.id, `domain-${idx + 1}`);
      const title = sanitizeString(d.title, `Specialized Domain ${idx + 1}`);
      const subtitle = sanitizeString(d.subtitle, "Production Engineering");
      const overview = sanitizeString(d.overview, "Arsitektur sistem skala produksi.");

      const subfields = Array.isArray(d.subfields)
        ? d.subfields.map((s: any) => ({
            title: sanitizeString(s?.title, "Subfield"),
            description: sanitizeString(s?.description, "Spesifikasi rekayasa."),
            features: Array.isArray(s?.features)
              ? s.features.map((f: unknown) => sanitizeString(f)).filter(Boolean)
              : [],
            specs: Array.isArray(s?.specs)
              ? s.specs.map((sp: any) => ({
                  label: sanitizeString(sp?.label, "Spec"),
                  value: sanitizeString(sp?.value, "OK"),
                }))
              : [],
          }))
        : [];

      const architecture = Array.isArray(d.architecture)
        ? d.architecture.map((a: any) => ({
            layer: sanitizeString(a?.layer, "Layer"),
            technology: sanitizeString(a?.technology, "Core"),
            role: sanitizeString(a?.role, "Processing"),
          }))
        : [];

      return { id, number, title, subtitle, overview, subfields, architecture };
    });
  }

  // 6. Sanitize Timeline
  let timeline = base.timeline;
  if (Array.isArray(raw.timeline) && raw.timeline.length > 0) {
    timeline = raw.timeline.map((tm: any, idx: number) => ({
      id: sanitizeString(tm.id, `timeline-${idx + 1}`),
      year: sanitizeString(tm.year, "2024"),
      period: sanitizeString(tm.period, "Q1 - Q4"),
      epoch: sanitizeString(tm.epoch, `EPOCH 0${idx + 1}`),
      title: sanitizeString(tm.title, "Engineering Milestone"),
      subtitle: sanitizeString(tm.subtitle, "Research & Development"),
      category: tm.category || "Networking & Kernel",
      description: sanitizeString(tm.description, "Implementasi rekayasa sistem."),
      achievements: Array.isArray(tm.achievements)
        ? tm.achievements.map((a: unknown) => sanitizeString(a)).filter(Boolean)
        : [],
      stack: Array.isArray(tm.stack)
        ? tm.stack.map((s: unknown) => sanitizeString(s)).filter(Boolean)
        : [],
      telemetry: Array.isArray(tm.telemetry)
        ? tm.telemetry.map((tel: any) => ({
            label: sanitizeString(tel?.label, "Metric"),
            value: sanitizeString(tel?.value, "Verified"),
          }))
        : [],
    }));
  }

  // 7. Sanitize CV Data
  const cvRaw = raw.cv || {};
  const cv = {
    personal: {
      name: sanitizeString(cvRaw.personal?.name, base.cv.personal.name),
      title: sanitizeString(cvRaw.personal?.title, base.cv.personal.title),
      email: sanitizeString(cvRaw.personal?.email, base.cv.personal.email),
      phone: sanitizeString(cvRaw.personal?.phone, base.cv.personal.phone),
      location: sanitizeString(cvRaw.personal?.location, base.cv.personal.location),
      github: sanitizeString(cvRaw.personal?.github, base.cv.personal.github),
      summary: sanitizeString(cvRaw.personal?.summary, base.cv.personal.summary),
    },
    education: Array.isArray(cvRaw.education) && cvRaw.education.length > 0
      ? cvRaw.education.map((edu: any) => ({
          institution: sanitizeString(edu?.institution, "Institusi"),
          degree: sanitizeString(edu?.degree, "Kejuruan"),
          period: sanitizeString(edu?.period, "2023 - Sekarang"),
          status: sanitizeString(edu?.status, "Aktif"),
          details: Array.isArray(edu?.details) ? edu.details.map((d: unknown) => sanitizeString(d)).filter(Boolean) : [],
        }))
      : base.cv.education,
    experience: Array.isArray(cvRaw.experience) && cvRaw.experience.length > 0
      ? cvRaw.experience.map((exp: any) => ({
          role: sanitizeString(exp?.role, "Systems Engineer"),
          organization: sanitizeString(exp?.organization, "Organization"),
          period: sanitizeString(exp?.period, "2023 - 2024"),
          location: sanitizeString(exp?.location, "Remote"),
          highlights: Array.isArray(exp?.highlights) ? exp.highlights.map((h: unknown) => sanitizeString(h)).filter(Boolean) : [],
        }))
      : base.cv.experience,
    projects: Array.isArray(cvRaw.projects) && cvRaw.projects.length > 0
      ? cvRaw.projects.map((proj: any) => ({
          title: sanitizeString(proj?.title, "Featured System"),
          role: sanitizeString(proj?.role, "Lead Architect"),
          period: sanitizeString(proj?.period, "2024"),
          stack: Array.isArray(proj?.stack) ? proj.stack.map((s: unknown) => sanitizeString(s)).filter(Boolean) : [],
          summary: sanitizeString(proj?.summary, "Ringkasan sistem."),
          metrics: sanitizeString(proj?.metrics, "20.0 TPS constant"),
        }))
      : base.cv.projects,
    certifications: Array.isArray(cvRaw.certifications) && cvRaw.certifications.length > 0
      ? cvRaw.certifications.map((c: any) => ({
          name: sanitizeString(c?.name, "Certification"),
          issuer: sanitizeString(c?.issuer, "Issuer"),
          year: sanitizeString(c?.year, "2024"),
          status: sanitizeString(c?.status, "Verified"),
        }))
      : base.cv.certifications,
    skills: Array.isArray(cvRaw.skills) && cvRaw.skills.length > 0
      ? cvRaw.skills.map((sk: any) => ({
          category: sanitizeString(sk?.category, "Core Skill"),
          skills: Array.isArray(sk?.skills) ? sk.skills.map((s: unknown) => sanitizeString(s)).filter(Boolean) : [],
        }))
      : base.cv.skills,
  };

  // 8. Sanitize Chapters
  const chapters: Record<string, PortfolioData["chapters"][string]> = { ...base.chapters };
  if (raw.chapters && typeof raw.chapters === "object") {
    for (const key of Object.keys(base.chapters)) {
      const ch = (raw.chapters as Record<string, any>)[key];
      if (ch && typeof ch === "object") {
        chapters[key] = {
          number: sanitizeString(ch.number, base.chapters[key].number),
          tag: sanitizeString(ch.tag, base.chapters[key].tag),
          titleLeft: sanitizeString(ch.titleLeft, base.chapters[key].titleLeft),
          titleRight: sanitizeString(ch.titleRight, base.chapters[key].titleRight),
          subtitle: sanitizeString(ch.subtitle, base.chapters[key].subtitle),
          kanji: sanitizeString(ch.kanji, base.chapters[key].kanji),
        };
      }
    }
  }

  // 9. Sanitize System Specs
  const systemSpecs =
    Array.isArray(raw.systemSpecs) && raw.systemSpecs.length > 0
      ? raw.systemSpecs.map((cat: any, idx: number) => ({
          category: sanitizeString(cat?.category, `System Category ${idx + 1}`),
          items: Array.isArray(cat?.items)
            ? cat.items.map((item: any) => ({
                key: sanitizeString(item?.key, "Parameter"),
                value: sanitizeString(item?.value, "Nominal"),
                ...(item?.badge ? { badge: sanitizeString(item.badge) } : {}),
              }))
            : [],
        }))
      : base.systemSpecs;

  const sanitizedData: PortfolioData = {
    identity,
    manifestoParagraphs,
    marqueeItems,
    technologies,
    domains,
    timeline,
    chapters,
    cv,
    highlightKeywords: Array.isArray(raw.highlightKeywords)
      ? raw.highlightKeywords.map((k: unknown) => sanitizeString(k)).filter(Boolean)
      : base.highlightKeywords,
    systemSpecs,
  };

  return {
    isValid: anomalies.length === 0,
    fixesApplied: fixes,
    anomalies,
    sanitizedData,
  };
}
