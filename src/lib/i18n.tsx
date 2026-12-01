"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "id" | "en" | "de" | "es" | "ms";

export interface LocaleOption {
  code: Locale;
  short: string;
  label: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: "id", short: "ID", label: "Indonesia (Jaksel)" },
  { code: "en", short: "EN", label: "English (US)" },
  { code: "de", short: "DE", label: "Deutsch" },
  { code: "es", short: "ES", label: "Español" },
  { code: "ms", short: "MS", label: "Bahasa Melayu" },
];

export interface UIStrings {
  nav: {
    manifesto: string;
    arsenal: string;
    domains: string;
    timeline: string;
    cv: string;
    telemetry: string;
    replayIntro: string;
    replayIntroShort: string;
    language: string;
  };
  preloader: {
    badge: string;
    skip: string;
    architectTag: string;
  };
  hero: {
    clearance: string;
    xrayTitle: string;
    xrayHint: string;
    host: string;
    location: string;
  };
  manifesto: {
    headerTag: string;
    headerRightA: string;
    headerRightB: string;
    footerFocus: string;
    footerText: string;
  };
  arsenal: {
    eyebrow: string;
    title: string;
    description: string;
    primaryLabel: string;
    serverLabel: string;
    proficiencyLabel: string;
    orchestrationBadge: string;
    orchestrationTitle: string;
    orchestrationSub: string;
    orchestrationBullets: string[];
    interopLabel: string;
    interopValue: string;
  };
  domains: {
    eyebrow: string;
    title: string;
    description: string;
    activeFocus: string;
    domainCounter: string;
    topologyLabel: string;
    openMinecraftModal: string;
    openMinecraftModalMobile: string;
    progression: string;
    specTag: string;
    verifiedBadge: string;
  };
  minecraftModal: {
    title: string;
    tpsBadge: string;
    subtitle: string;
    tabs: {
      vanilla: string;
      smp: string;
      oneblock: string;
      jvm: string;
      plugins: string;
    };
    vanillaTuningTitle: string;
    smpTitle: string;
    oneblockTitle: string;
    jvmTitle: string;
    pluginsTitle: string;
    closeBtn: string;
    statusFooter: string;
  };
  financial: {
    title: string;
    badge: string;
    subtitle: string;
    tabs: {
      smc: string;
      calculator: string;
      crypto: string;
    };
    calcBalance: string;
    calcRiskPct: string;
    calcRiskHint: string;
    calcSl: string;
    calcTp: string;
    calcTelemetryTitle: string;
    calcApproved: string;
    calcRejected: string;
    calcRiskStake: string;
    calcReward: string;
    calcRR: string;
    calcLotSize: string;
    calcNote: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    description: string;
    pill: string;
    findingsLabel: string;
    stackLabel: string;
  };
  cv: {
    eyebrow: string;
    title: string;
    description: string;
    templates: {
      ats: string;
      silicon: string;
      tkj: string;
    };
    printBtn: string;
    atsSummary: string;
    atsExperience: string;
    atsProjects: string;
    atsEducation: string;
    atsSkills: string;
    atsCerts: string;
    siliconExperience: string;
    siliconProjects: string;
    siliconSkills: string;
    tkjAbstract: string;
    tkjExperience: string;
    tkjNetwork: string;
    tkjGame: string;
    tkjAcademic: string;
  };
  footer: {
    specTitle: string;
    copyBtn: string;
    copiedBtn: string;
    roleTag: string;
    integrity: string;
    producedFor: string;
  };
}

const UI_STRINGS: Record<Locale, UIStrings> = {
  id: {
    nav: {
      manifesto: "MANIFESTO",
      arsenal: "ARSENAL",
      domains: "DOMAINS",
      timeline: "TIMELINE",
      cv: "CV",
      telemetry: "TELEMETRY",
      replayIntro: "ULANG INTRO",
      replayIntroShort: "ULANG INTRO CINEMATIC",
      language: "BAHASA",
    },
    preloader: {
      badge: "SYSTEM BOOT",
      skip: "SKIP // ESC",
      architectTag: "SYSTEMS ARCHITECT",
    },
    hero: {
      clearance: "ACCESS",
      xrayTitle: "X-RAY",
      xrayHint: "Gerakkan kursor atau sentuh buat liat blueprint sistem",
      host: "HOST",
      location: "BASE",
    },
    manifesto: {
      headerTag: "00 // MANIFESTO",
      headerRightA: "TKJ NETWORKING",
      headerRightB: "FULL-STACK BUILDER",
      footerFocus: "FOCUS:",
      footerText: "Scroll ke bawah buat liat stack & arsitekturnya.",
    },
    arsenal: {
      eyebrow: "RUNTIMES & STACK",
      title: "Tech Arsenal",
      description:
        "Bahasa low-level, backend asinkron, dan JVM tuned yang gue pake sehari-hari.",
      primaryLabel: "PRIMARY",
      serverLabel: "SERVER",
      proficiencyLabel: "Proficiency",
      orchestrationBadge: "ORCHESTRATION",
      orchestrationTitle: "Cross-Platform Systems",
      orchestrationSub: "Multi-Runtime IPC",
      orchestrationBullets: [
        "• Binary CLI Rust nyambung ke worker Node.js lewat UNIX socket.",
        "• Script Python stream data JSON ke SQLite WAL.",
        "• Plugin Java 21 expose REST/gRPC buat monitoring dashboard.",
      ],
      interopLabel: "IPC:",
      interopValue: "Native Sockets",
    },
    domains: {
      eyebrow: "CORE DOMAINS",
      title: "Empat Pilar Utama",
      description:
        "Minecraft 20 TPS, LLM router otonom, jaringan TKJ (WireGuard & DoH), plus quant market telemetry.",
      activeFocus: "Active Domain",
      domainCounter: "Domain",
      topologyLabel: "Architecture Stack:",
      openMinecraftModal: "Buka Inspector Config Minecraft",
      openMinecraftModalMobile: "Cek Config Minecraft",
      progression: "Jump to:",
      specTag: "Overview",
      verifiedBadge: "Production",
    },
    minecraftModal: {
      title: "INSPEKTOR ARSITEKTUR SERVER MINECRAFT",
      tpsBadge: "20.00 TPS KONSTAN",
      subtitle: "Tuning konfigurasi kelas production by Sultan Faiz Ar Rasyid",
      tabs: {
        vanilla: "VANILLA 20.0 TPS (PURPUR/FOLIA)",
        smp: "SMP FULL-CONFIG",
        oneblock: "ONE-BLOCK PROGRESI",
        jvm: "JVM AIKAR FLAGS",
        plugins: "HIERARKI PLUGIN",
      },
      vanillaTuningTitle: "Tuning Parameter Kritis (purpur.yml & paper-world-defaults.yml):",
      smpTitle: "Arsitektur Modul SMP Skala Komunitas:",
      oneblockTitle: "Pipeline Progresi Blok Bertahap:",
      jvmTitle: "Command Launch Java 21 LTS Anti-Lag:",
      pluginsTitle: "Matriks Dependensi & Hierarki Plugin Inti:",
      closeBtn: "Tutup Inspektor",
      statusFooter: "STATUS: UDAH DIAUDIT PAKAI SPARK PROFILER",
    },
    financial: {
      title: "Quantitative Risk & SMC Engine",
      badge: "Rule-Based",
      subtitle: "Orderflow, Liquidity Sweeps & Position Sizing",
      tabs: {
        smc: "SMC Liquidity",
        calculator: "Risk Calculator",
        crypto: "Crypto On-Chain",
      },
      calcBalance: "MODAL AKUN (USD)",
      calcRiskPct: "RISK PER TRADE",
      calcRiskHint: "Batas aman maksimal: 1.0%",
      calcSl: "STOP LOSS (PIPS)",
      calcTp: "TAKE PROFIT (PIPS)",
      calcTelemetryTitle: "Hasil Kalkulasi Posisi",
      calcApproved: "RR Valid (>= 1:2.5)",
      calcRejected: "RR Terlalu Kecil",
      calcRiskStake: "Risk ($):",
      calcReward: "Target ($):",
      calcRR: "Risk : Reward",
      calcLotSize: "Lot Size:",
      calcNote: "Basis hitungan EURUSD ($10/pip per 1.0 lot).",
    },
    timeline: {
      eyebrow: "LAB CHRONOLOGY",
      title: "Engineering Timeline",
      description:
        "Perjalanan dari lab SMK TKJ sampe server 20 TPS, AI router, dan quant research.",
      pill: "4 Production Epochs",
      findingsLabel: "Key Implementations:",
      stackLabel: "Stack:",
    },
    cv: {
      eyebrow: "CURRICULUM VITAE",
      title: "CV & Kredensial",
      description:
        "Pilih template CV lalu export langsung ke PDF A4.",
      templates: {
        ats: "ATS CLEAN",
        silicon: "SILICON DARK",
        tkj: "TKJ SPEC-SHEET",
      },
      printBtn: "PRINT / PDF",
      atsSummary: "Ringkasan Profil",
      atsExperience: "Pengalaman Teknis",
      atsProjects: "Proyek Production",
      atsEducation: "Pendidikan",
      atsSkills: "Skill & Stack",
      atsCerts: "Sertifikasi",
      siliconExperience: "PENGALAMAN",
      siliconProjects: "PROYEK UTAMA",
      siliconSkills: "SKILL STACK",
      tkjAbstract: "01 // RINGKASAN",
      tkjExperience: "02 // PENGALAMAN PRODUKSI",
      tkjNetwork: "03 // TOPOLOGI JARINGAN",
      tkjGame: "04 // GAME SERVER TUNING",
      tkjAcademic: "05 // PENDIDIKAN & SERTIFIKASI",
    },
    footer: {
      specTitle: "System Spec Sheet",
      copyBtn: "Copy JSON",
      copiedBtn: "Copied",
      roleTag: "Systems & Network Engineering",
      integrity: "Status: Operational",
      producedFor: "Built by",
    },
  },

  en: {
    nav: {
      manifesto: "MANIFESTO",
      arsenal: "ARSENAL",
      domains: "DOMAINS",
      timeline: "TIMELINE",
      cv: "RESUME",
      telemetry: "TELEMETRY",
      replayIntro: "REPLAY INTRO",
      replayIntroShort: "REPLAY CINEMATIC INTRO",
      language: "LANG",
    },
    preloader: {
      badge: "3D_PARTICLE_CELESTIAL_DRAGON // ASCENDING",
      skip: "SKIP INTRO // ESC",
      architectTag: "SYSTEMS ARCHITECT",
    },
    hero: {
      clearance: "CLEARANCE",
      xrayTitle: "INTERACTIVE X-RAY TELEMETRY //",
      xrayHint: "MOVE YOUR CURSOR OR TOUCH TO REVEAL THE SYSTEM BLUEPRINT",
      host: "HOST",
      location: "BASE",
    },
    manifesto: {
      headerTag: "00 // OPERATING MANIFESTO",
      headerRightA: "TKJ NETWORK FOUNDATION",
      headerRightB: "FULL-STACK SYSTEMS",
      footerFocus: "DEPTH-OF-FIELD FOCUS:",
      footerText: "Keep scrolling to inspect the architecture and specs.",
    },
    arsenal: {
      eyebrow: "SYSTEM LANGUAGES & RUNTIMES",
      title: "Tech Arsenal & Core Runtimes",
      description:
        "A tight combo of bare-metal system languages, async Node backends, and dialed-in JVM environments—paired with real-time 3D WebGL geometry.",
      primaryLabel: "PRIMARY",
      serverLabel: "SERVER",
      proficiencyLabel: "PROFICIENCY // LEVEL",
      orchestrationBadge: "ORCHESTRATION",
      orchestrationTitle: "Cross-Platform Systems",
      orchestrationSub: "Multi-Runtime IPC & Bridges",
      orchestrationBullets: [
        "• Fast Rust CLI binaries talking to Node.js daemon workers over UNIX domain sockets.",
        "• Python analytics pipelines streaming JSON telemetry straight into SQLite WAL pools.",
        "• Java 21 plugin hooks exposing REST/gRPC endpoints for live web dashboards.",
      ],
      interopLabel: "INTEROPERABILITY:",
      interopValue: "100% NATIVE IPC",
    },
    domains: {
      eyebrow: "PINNED SCROLL ARCHITECTURE",
      title: "Four Pillars of Engineering",
      description:
        "Deep dive into four production domains: 20.0 TPS Minecraft server clusters, autonomous LLM routers, WireGuard/DoH networking, and quantitative market telemetry.",
      activeFocus: "ACTIVE TELEMETRY FOCUS",
      domainCounter: "DOMAIN",
      topologyLabel: "SYSTEM LAYER TOPOLOGY:",
      openMinecraftModal: "OPEN MINECRAFT CONFIG INSPECTOR",
      openMinecraftModalMobile: "INSPECT MINECRAFT CONFIG",
      progression: "PROGRESSION:",
      specTag: "DOMAIN SPEC",
      verifiedBadge: "BATTLE-TESTED IN PROD",
    },
    minecraftModal: {
      title: "MINECRAFT SERVER ARCHITECTURE INSPECTOR",
      tpsBadge: "20.00 TPS ROCK-SOLID",
      subtitle: "Production-grade configuration tuning by Sultan Faiz Ar Rasyid",
      tabs: {
        vanilla: "VANILLA 20.0 TPS (PURPUR/FOLIA)",
        smp: "SMP FULL-CONFIG",
        oneblock: "ONE-BLOCK PROGRESSION",
        jvm: "JVM AIKAR FLAGS",
        plugins: "PLUGIN HIERARCHY",
      },
      vanillaTuningTitle: "Critical Engine Tuning (purpur.yml & paper-world-defaults.yml):",
      smpTitle: "Community-Scale SMP Module Architecture:",
      oneblockTitle: "Tiered Block Progression Pipeline:",
      jvmTitle: "Java 21 LTS High-Performance Launch String:",
      pluginsTitle: "Core Plugin Dependency & Role Matrix:",
      closeBtn: "Close Inspector",
      statusFooter: "STATUS: AUDITED WITH SPARK PROFILER",
    },
    financial: {
      title: "QUANTITATIVE RISK & SMC ENGINE",
      badge: "DISCIPLINE_LOCKED",
      subtitle: "Institutional Orderflow, Liquidity Sweeps & Strict Position Sizing",
      tabs: {
        smc: "SMC LIQUIDITY MAPPING",
        calculator: "RISK SIZING CALCULATOR",
        crypto: "CRYPTO ON-CHAIN METRICS",
      },
      calcBalance: "ACCOUNT BALANCE (USD)",
      calcRiskPct: "RISK PERCENTAGE PER TRADE",
      calcRiskHint: "Strict discipline cap: 1.0% max",
      calcSl: "STOP LOSS (PIPS)",
      calcTp: "TAKE PROFIT (PIPS)",
      calcTelemetryTitle: "POSITION EXECUTION TELEMETRY",
      calcApproved: "VALID RR (>= 1:2.5)",
      calcRejected: "RR BELOW STANDARD",
      calcRiskStake: "CAPITAL AT RISK:",
      calcReward: "TARGET REWARD:",
      calcRR: "RISK-TO-REWARD RATIO:",
      calcLotSize: "RECOMMENDED LOT SIZE:",
      calcNote: "Standard EURUSD lot math ($10/pip per 1.0 lot). Prevents over-leveraging.",
    },
    timeline: {
      eyebrow: "ARCHITECTURAL CHRONOLOGY",
      title: "Engineering Milestones",
      description:
        "From crimping Cat6 cables and hardening Linux kernels in vocational network labs to 20 TPS JVM tuning, autonomous AI workers, and quant market research.",
      pill: "4 PRODUCTION EPOCHS SHIPPED",
      findingsLabel: "KEY LAB FINDINGS & IMPLEMENTATIONS:",
      stackLabel: "STACK:",
    },
    cv: {
      eyebrow: "VERIFIED CREDENTIALS",
      title: "Interactive Resume & Credentials",
      description:
        "Full engineering track record, production deployments, and TKJ certifications for Sultan Faiz Ar Rasyid—switch formats and print straight to A4 PDF.",
      templates: {
        ats: "ATS CLEAN",
        silicon: "SILICON DARK",
        tkj: "TKJ SPEC-SHEET",
      },
      printBtn: "DOWNLOAD / PRINT PDF",
      atsSummary: "Professional Summary",
      atsExperience: "Engineering & Technical Experience",
      atsProjects: "Production Systems & Projects",
      atsEducation: "Education",
      atsSkills: "Core Skills & Technical Stack",
      atsCerts: "Certifications & Lab Verifications",
      siliconExperience: "PRODUCTION EXPERIENCE",
      siliconProjects: "FEATURED SYSTEMS",
      siliconSkills: "SKILL ARSENAL",
      tkjAbstract: "01 // ABSTRACT_AND_SUMMARY:",
      tkjExperience: "02 // DEPLOYED_PRODUCTION_INFRASTRUCTURE",
      tkjNetwork: "03 // CORE_NETWORK_TOPOLOGY:",
      tkjGame: "04 // GAME_SERVER_TUNING:",
      tkjAcademic: "05 // ACADEMIC_TRACK_&_CERTS:",
    },
    footer: {
      specTitle: "HARDWARE & ARCHITECTURAL SPEC SHEET",
      copyBtn: "COPY FULL JSON SPEC",
      copiedBtn: "SPEC_COPIED_TO_CLIPBOARD",
      roleTag: "TKJ VOCATIONAL SYSTEMS",
      integrity: "TELEMETRY_INTEGRITY: 100% NOMINAL",
      producedFor: "BUILT BY",
    },
  },

  de: {
    nav: {
      manifesto: "MANIFEST",
      arsenal: "ARSENAL",
      domains: "DOMÄNEN",
      timeline: "CHRONIK",
      cv: "LEBENSLAUF",
      telemetry: "TELEMETRIE",
      replayIntro: "INTRO NEU",
      replayIntroShort: "INTRO ERNEUT ABSPIELEN",
      language: "SPRACHE",
    },
    preloader: {
      badge: "3D_PARTICLE_CELESTIAL_DRAGON // STARTSEQUENZ",
      skip: "ÜBERSPRINGEN // ESC",
      architectTag: "SYSTEMARCHITEKT",
    },
    hero: {
      clearance: "FREIGABE",
      xrayTitle: "INTERAKTIVE X-RAY TELEMETRIE //",
      xrayHint: "CURSOR BEWEGEN ODER BERÜHREN FÜR SYSTEM-BLAUPAUSE",
      host: "HOST",
      location: "STANDORT",
    },
    manifesto: {
      headerTag: "00 // SYSTEM-MANIFEST",
      headerRightA: "TKJ-NETZWERKTECHNIK",
      headerRightB: "FULL-STACK-SYSTEME",
      footerFocus: "TIEFENSCHÄRFE-FOKUS:",
      footerText: "Weiter scrollen für Architektur- und Systemdetails.",
    },
    arsenal: {
      eyebrow: "SYSTEMSPRACHEN & RUNTIMES",
      title: "Tech-Arsenal & System-Runtimes",
      description:
        "Kombination aus systemnahen Sprachen, asynchronen Backends und optimierten JVM-Umgebungen – jede Karte mit interaktiver 3D-WebGL-Geometrie.",
      primaryLabel: "PRIMÄR",
      serverLabel: "SERVER",
      proficiencyLabel: "KOMPETENZ // LEVEL",
      orchestrationBadge: "ORCHESTRIERUNG",
      orchestrationTitle: "Plattformübergreifende Systeme",
      orchestrationSub: "Multi-Runtime-IPC & Bridges",
      orchestrationBullets: [
        "• Schnelle Rust-CLI-Binaries kommunizieren via UNIX-Domain-Sockets mit Node.js-Workern.",
        "• Python-Analysepipelines schreiben JSON-Telemetrie direkt in SQLite-WAL-Pools.",
        "• Java-21-Plugin-Hooks stellen REST/gRPC-Endpunkte für Live-Dashboards bereit.",
      ],
      interopLabel: "INTEROPERABILITÄT:",
      interopValue: "100% NATIVES IPC",
    },
    domains: {
      eyebrow: "FIXIERTE SCROLL-ARCHITEKTUR",
      title: "Vier Säulen des Engineerings",
      description:
        "Detaillierter Einblick in vier Produktivbereiche: 20,0-TPS-Minecraft-Cluster, autonome LLM-Router, WireGuard/DoH-Netzwerke und quantitative Marktdaten.",
      activeFocus: "AKTIVER TELEMETRIE-FOKUS",
      domainCounter: "BEREICH",
      topologyLabel: "SYSTEM-LAYER-TOPOLOGIE:",
      openMinecraftModal: "MINECRAFT-KONFIGURATION PRÜFEN",
      openMinecraftModalMobile: "MINECRAFT-CONFIG ÖFFNEN",
      progression: "FORTSCHRITT:",
      specTag: "BEREICHSSPEZIFIKATION",
      verifiedBadge: "IM PRODUKTIVBETRIEB",
    },
    minecraftModal: {
      title: "MINECRAFT-SERVERARCHITEKTUR-INSPEKTOR",
      tpsBadge: "20,00 TPS KONSTANT",
      subtitle: "Produktionsreife Feineinstellung von Sultan Faiz Ar Rasyid",
      tabs: {
        vanilla: "VANILLA 20.0 TPS (PURPUR/FOLIA)",
        smp: "SMP VOLLKONFIGURATION",
        oneblock: "ONE-BLOCK-PROGRESSION",
        jvm: "JVM AIKAR FLAGS",
        plugins: "PLUGIN-HIERARCHIE",
      },
      vanillaTuningTitle: "Kritisches Engine-Tuning (purpur.yml & paper-world-defaults.yml):",
      smpTitle: "SMP-Modularchitektur für große Communities:",
      oneblockTitle: "Stufenweise Block-Progressions-Pipeline:",
      jvmTitle: "Java-21-LTS-Startbefehl für maximale Performance:",
      pluginsTitle: "Kern-Plugin-Abhängigkeiten & Rollenmatrix:",
      closeBtn: "Inspektor schließen",
      statusFooter: "STATUS: GEPRÜFT MIT SPARK PROFILER",
    },
    financial: {
      title: "QUANTITATIVE RISIKO- & SMC-ENGINE",
      badge: "DISZIPLIN_AKTIV",
      subtitle: "Institutioneller Orderflow, Liquidity Sweeps & striktes Positionsmanagement",
      tabs: {
        smc: "SMC-LIQUIDITÄTSANALYSE",
        calculator: "RISIKO-RECHNER",
        crypto: "KRYPTO-ON-CHAIN-DATEN",
      },
      calcBalance: "KONTOGUTHABEN (USD)",
      calcRiskPct: "RISIKO PRO TRADE",
      calcRiskHint: "Maximales Sicherheitslimit: 1,0 %",
      calcSl: "STOP-LOSS (PIPS)",
      calcTp: "TAKE-PROFIT (PIPS)",
      calcTelemetryTitle: "POSITIONS-AUSFÜHRUNGSTELEMETRIE",
      calcApproved: "CRV GÜLTIG (>= 1:2.5)",
      calcRejected: "CRV UNTER STANDARD",
      calcRiskStake: "EINGESETZTES RISIKO:",
      calcReward: "MÖGLICHER GEWINN:",
      calcRR: "CHANCE-RISIKO-VERHÄLTNIS:",
      calcLotSize: "EMPFOHLENE LOT-GRÖSSE:",
      calcNote: "Standard-EURUSD-Lotberechnung (10 USD/Pip pro 1,0 Lot) zur Vermeidung von Überhebelung.",
    },
    timeline: {
      eyebrow: "ARCHITEKTUR-CHRONIK",
      title: "Engineering-Meilensteine",
      description:
        "Vom Netzwerkkabel-Labor und Linux-Kernel-Hardening bis zu 20-TPS-Game-Servern, autonomen KI-Systemen und quantitativer Marktforschung.",
      pill: "4 PRODUKTIVE EPOCHEN DOKUMENTIERT",
      findingsLabel: "ZENTRALE LABORERGEBNISSE & UMSETZUNGEN:",
      stackLabel: "STACK:",
    },
    cv: {
      eyebrow: "VERIFIZIERTE NACHWEISE",
      title: "Lebenslauf & Qualifikationen",
      description:
        "Offizieller Überblick über Projekte, Infrastruktur-Erfahrung und TKJ-Zertifikate von Sultan Faiz Ar Rasyid – Vorlage wählen & als A4-PDF drucken.",
      templates: {
        ats: "ATS KLASSISCH",
        silicon: "SILICON DUNKEL",
        tkj: "TKJ DATENBLATT",
      },
      printBtn: "PDF HERUNTERLADEN / DRUCKEN",
      atsSummary: "Kurzprofil",
      atsExperience: "Technische Erfahrung",
      atsProjects: "Produktivsysteme & Projekte",
      atsEducation: "Schulbildung",
      atsSkills: "Kernkompetenzen & Tech-Stack",
      atsCerts: "Zertifikate & Labornachweise",
      siliconExperience: "PRODUKTIVERFAHRUNG",
      siliconProjects: "AUSGEWÄHLTE SYSTEME",
      siliconSkills: "KOMPETENZ-ARSENAL",
      tkjAbstract: "01 // KURZBESCHREIBUNG:",
      tkjExperience: "02 // PRODUKTIVE_INFRASTRUKTUR",
      tkjNetwork: "03 // NETZWERK_TOPOLOGIE:",
      tkjGame: "04 // GAME_SERVER_TUNING:",
      tkjAcademic: "05 // AUSBILDUNG_&_ZERTIFIKATE:",
    },
    footer: {
      specTitle: "HARDWARE- & ARCHITEKTUR-DATENBLATT",
      copyBtn: "JSON-SPEZIFIKATION KOPIEREN",
      copiedBtn: "IN_ZWISCHENABLAGE_KOPIERT",
      roleTag: "TKJ SYSTEMTECHNIK",
      integrity: "TELEMETRIE_INTEGRITÄT: 100% NOMINAL",
      producedFor: "ERSTELLT FÜR",
    },
  },

  es: {
    nav: {
      manifesto: "MANIFIESTO",
      arsenal: "ARSENAL",
      domains: "DOMINIOS",
      timeline: "HISTORIAL",
      cv: "CV",
      telemetry: "TELEMETRÍA",
      replayIntro: "VER INTRO",
      replayIntroShort: "REPETIR INTRO CINEMÁTICA",
      language: "IDIOMA",
    },
    preloader: {
      badge: "3D_PARTICLE_CELESTIAL_DRAGON // INICIANDO",
      skip: "SALTAR INTRO // ESC",
      architectTag: "ARQUITECTO DE SISTEMAS",
    },
    hero: {
      clearance: "NIVEL",
      xrayTitle: "TELEMETRÍA X-RAY INTERACTIVA //",
      xrayHint: "MUEVE EL CURSOR O TOCA LA PANTALLA PARA REVELAR EL PLANO DEL SISTEMA",
      host: "HOST",
      location: "SEDE",
    },
    manifesto: {
      headerTag: "00 // MANIFIESTO OPERATIVO",
      headerRightA: "BASE REDES TKJ",
      headerRightB: "SISTEMAS FULL-STACK",
      footerFocus: "ENFOQUE DE PROFUNDIDAD:",
      footerText: "Sigue bajando para explorar la arquitectura y especificaciones.",
    },
    arsenal: {
      eyebrow: "LENGUAJES Y RUNTIMES",
      title: "Arsenal Tecnológico y Runtimes",
      description:
        "Combinación de lenguajes de bajo nivel, backends asíncronos y entornos JVM optimizados, cada uno con geometría WebGL 3D interactiva.",
      primaryLabel: "PRINCIPAL",
      serverLabel: "SERVIDOR",
      proficiencyLabel: "DOMINIO // NIVEL",
      orchestrationBadge: "ORQUESTACIÓN",
      orchestrationTitle: "Sistemas Multiplataforma",
      orchestrationSub: "IPC Multi-Runtime y Puentes",
      orchestrationBullets: [
        "• Binarios CLI rápidos en Rust conectados a workers Node.js vía UNIX domain sockets.",
        "• Pipelines en Python enviando telemetría JSON directo a pools SQLite WAL.",
        "• Hooks en Java 21 exponiendo endpoints REST/gRPC para visualización en tiempo real.",
      ],
      interopLabel: "INTEROPERABILIDAD:",
      interopValue: "100% IPC NATIVO",
    },
    domains: {
      eyebrow: "ARQUITECTURA DE SCROLL FIJO",
      title: "Cuatro Pilares de Ingeniería",
      description:
        "Análisis profundo de cuatro áreas en producción: servidores Minecraft a 20.0 TPS, routers LLM autónomos, redes WireGuard/DoH y telemetría financiera.",
      activeFocus: "FOCO DE TELEMETRÍA ACTIVO",
      domainCounter: "DOMINIO",
      topologyLabel: "TOPOLOGÍA DE CAPAS:",
      openMinecraftModal: "ABRIR INSPECTOR DE CONFIG MINECRAFT",
      openMinecraftModalMobile: "VER CONFIG MINECRAFT",
      progression: "PROGRESO:",
      specTag: "ESPECIFICACIÓN",
      verifiedBadge: "VERIFICADO EN PRODUCCIÓN",
    },
    minecraftModal: {
      title: "INSPECTOR DE ARQUITECTURA MINECRAFT",
      tpsBadge: "20.00 TPS CONSTANTES",
      subtitle: "Ajuste fino de producción por Sultan Faiz Ar Rasyid",
      tabs: {
        vanilla: "VANILLA 20.0 TPS (PURPUR/FOLIA)",
        smp: "SMP FULL-CONFIG",
        oneblock: "PROGRESIÓN ONE-BLOCK",
        jvm: "FLAGS JVM AIKAR",
        plugins: "JERARQUÍA DE PLUGINS",
      },
      vanillaTuningTitle: "Ajustes Críticos del Motor (purpur.yml & paper-world-defaults.yml):",
      smpTitle: "Arquitectura de Módulos SMP a Escala:",
      oneblockTitle: "Pipeline de Progresión por Fases:",
      jvmTitle: "Comando de Arranque Java 21 LTS Optimizado:",
      pluginsTitle: "Matriz de Dependencias y Roles de Plugins:",
      closeBtn: "Cerrar Inspector",
      statusFooter: "ESTADO: AUDITADO CON SPARK PROFILER",
    },
    financial: {
      title: "MOTOR CUANTITATIVO DE RIESGO Y SMC",
      badge: "DISCIPLINA_ACTIVA",
      subtitle: "Orderflow Institucional, Barridos de Liquidez y Gestión de Tamaño",
      tabs: {
        smc: "MAPEO DE LIQUIDEZ SMC",
        calculator: "CALCULADORA DE RIESGO",
        crypto: "MÉTRICAS ON-CHAIN CRYPTO",
      },
      calcBalance: "BALANCE DE CUENTA (USD)",
      calcRiskPct: "PORCENTAJE DE RIESGO POR OPERACIÓN",
      calcRiskHint: "Límite estricto de disciplina: 1.0% máx.",
      calcSl: "STOP LOSS (PIPS)",
      calcTp: "TAKE PROFIT (PIPS)",
      calcTelemetryTitle: "TELEMETRÍA DE EJECUCIÓN",
      calcApproved: "RR VÁLIDO (>= 1:2.5)",
      calcRejected: "RR BAJO EL ESTÁNDAR",
      calcRiskStake: "CAPITAL EN RIESGO:",
      calcReward: "RECOMPENSA POTENCIAL:",
      calcRR: "RATIO RIESGO/BENEFICIO:",
      calcLotSize: "LOTAJE CALCULADO:",
      calcNote: "Cálculo estándar EURUSD ($10/pip por 1.0 lote) para evitar sobreapalancamiento.",
    },
    timeline: {
      eyebrow: "CRONOLOGÍA DE ARQUITECTURA",
      title: "Hitos de Ingeniería",
      description:
        "Desde cableado y kernel Linux en laboratorio TKJ hasta servidores de 20 TPS, agentes autónomos de IA y análisis cuantitativo de mercados.",
      pill: "4 ETAPAS DE PRODUCCIÓN DOCUMENTADAS",
      findingsLabel: "HALLAZGOS E IMPLEMENTACIONES CLAVE:",
      stackLabel: "STACK:",
    },
    cv: {
      eyebrow: "CREDENCIALES VERIFICADAS",
      title: "Currículum Vitae y Trayectoria",
      description:
        "Historial técnico completo, despliegues en producción y certificaciones TKJ de Sultan Faiz Ar Rasyid—elige plantilla y exporta a PDF A4.",
      templates: {
        ats: "ATS LIMPIO",
        silicon: "SILICON OSCURO",
        tkj: "FICHA TKJ",
      },
      printBtn: "DESCARGAR / IMPRIMIR PDF",
      atsSummary: "Resumen Profesional",
      atsExperience: "Experiencia Técnica",
      atsProjects: "Sistemas y Proyectos en Producción",
      atsEducation: "Educación Formal",
      atsSkills: "Habilidades y Stack Principal",
      atsCerts: "Certificaciones y Laboratorio",
      siliconExperience: "EXPERIENCIA EN PRODUCCIÓN",
      siliconProjects: "SISTEMAS DESTACADOS",
      siliconSkills: "ARSENAL DE HABILIDADES",
      tkjAbstract: "01 // RESUMEN_Y_PERFIL:",
      tkjExperience: "02 // INFRAESTRUCTURA_DESPLEGADA",
      tkjNetwork: "03 // TOPOLOGÍA_DE_RED:",
      tkjGame: "04 // AJUSTE_GAME_SERVER:",
      tkjAcademic: "05 // FORMACIÓN_Y_CERTIFICADOS:",
    },
    footer: {
      specTitle: "FICHA TÉCNICA DE HARDWARE Y ARQUITECTURA",
      copyBtn: "COPIAR JSON COMPLETO",
      copiedBtn: "ESPECIFICACIONES_COPIADAS",
      roleTag: "SISTEMAS VOCACIONALES TKJ",
      integrity: "INTEGRIDAD_TELEMETRÍA: 100% NOMINAL",
      producedFor: "DESARROLLADO POR",
    },
  },

  ms: {
    nav: {
      manifesto: "MANIFESTO",
      arsenal: "ARSENAL",
      domains: "DOMAIN",
      timeline: "GARIS MASA",
      cv: "CV",
      telemetry: "TELEMETRI",
      replayIntro: "ULANG INTRO",
      replayIntroShort: "ULANG INTRO SINEMATIK",
      language: "BAHASA",
    },
    preloader: {
      badge: "3D_PARTICLE_CELESTIAL_DRAGON // MEMULAKAN",
      skip: "LANGKAU INTRO // ESC",
      architectTag: "ARKITEK SISTEM",
    },
    hero: {
      clearance: "AKSES",
      xrayTitle: "TELEMETRI X-RAY INTERAKTIF //",
      xrayHint: "GERAKKAN KURSOR ATAU SENTUH SKRIN UNTUK DEDAH PELAN SISTEM",
      host: "HOS",
      location: "LOKASI",
    },
    manifesto: {
      headerTag: "00 // MANIFESTO OPERASI",
      headerRightA: "ASAS RANGKAIAN TKJ",
      headerRightB: "SISTEM FULL-STACK",
      footerFocus: "FOKUS KEDALAMAN:",
      footerText: "Terus tatal ke bawah untuk lihat seni bina & spesifikasi penuh.",
    },
    arsenal: {
      eyebrow: "BAHASA SISTEM & RUNTIME",
      title: "Arsenal Teknologi & Runtime Teras",
      description:
        "Gabungan bahasa sistem berprestasi tinggi, backend tak segerak, dan persekitaran JVM yang ditala rapi—lengkap dengan geometri WebGL 3D.",
      primaryLabel: "UTAMA",
      serverLabel: "PELAYAN",
      proficiencyLabel: "KECEKAPAN // TAHAP",
      orchestrationBadge: "ORKESTRASI",
      orchestrationTitle: "Sistem Merentas Platform",
      orchestrationSub: "IPC Multi-Runtime & Jambatan",
      orchestrationBullets: [
        "• Binari CLI Rust pantas berhubung terus dengan worker Node.js melalui UNIX domain sockets.",
        "• Skrip analitik Python menghantar telemetri JSON terus ke pool SQLite WAL.",
        "• Hook plugin Java 21 mendedahkan endpoint REST/gRPC untuk papan pemuka web.",
      ],
      interopLabel: "SALING OPERASI:",
      interopValue: "100% IPC NATIF",
    },
    domains: {
      eyebrow: "SENI BINA TATAL TETAP",
      title: "Empat Tonggak Kejuruteraan",
      description:
        "Penerokaan mendalam empat bidang utama: Pelayan Minecraft 20.0 TPS, penghala AI & ejen autonomi, rangkaian TKJ (WireGuard & DNS), dan telemetri pasaran kuantitatif.",
      activeFocus: "FOKUS TELEMETRI AKTIF",
      domainCounter: "DOMAIN",
      topologyLabel: "TOPOLOGI LAPISAN SISTEM:",
      openMinecraftModal: "BUKA PEMERIKSA KONFIG MINECRAFT",
      openMinecraftModalMobile: "SEMAK KONFIG MINECRAFT",
      progression: "KEMAJUAN:",
      specTag: "SPESIFIKASI DOMAIN",
      verifiedBadge: "TERBUKTI DI PRODUKSI",
    },
    minecraftModal: {
      title: "PEMERIKSA SENI BINA PELAYAN MINECRAFT",
      tpsBadge: "20.00 TPS KONSISTEN",
      subtitle: "Penalaan konfigurasi tahap produksi oleh Sultan Faiz Ar Rasyid",
      tabs: {
        vanilla: "VANILLA 20.0 TPS (PURPUR/FOLIA)",
        smp: "KONFIG PENUH SMP",
        oneblock: "PROGRESI ONE-BLOCK",
        jvm: "BENDERA JVM AIKAR",
        plugins: "HIERARKI PLUGIN",
      },
      vanillaTuningTitle: "Penalaan Parameter Kritikal (purpur.yml & paper-world-defaults.yml):",
      smpTitle: "Seni Bina Modul SMP Skala Komuniti:",
      oneblockTitle: "Aliran Fasa Progresi Blok:",
      jvmTitle: "Baris Pelancaran Java 21 LTS Berprestasi Tinggi:",
      pluginsTitle: "Matriks Kebergantungan & Peranan Plugin Teras:",
      closeBtn: "Tutup Pemeriksa",
      statusFooter: "STATUS: DIAUDIT DENGAN SPARK PROFILER",
    },
    financial: {
      title: "ENJIN RISIKO KUANTITATIF & SMC",
      badge: "DISIPLIN_TERKUNCI",
      subtitle: "Aliran Pesanan Institusi, Sapuan Kecairan & Pengiraan Saiz Posisi",
      tabs: {
        smc: "PEMETAAN KECAIRAN SMC",
        calculator: "KALKULATOR SAIZ RISIKO",
        crypto: "METRIK ON-CHAIN KRIPTO",
      },
      calcBalance: "BAKI AKAUN (USD)",
      calcRiskPct: "PERATUS RISIKO SETIAP DAGANGAN",
      calcRiskHint: "Had disiplin selamat maksimum: 1.0%",
      calcSl: "HENTI RUGI / SL (PIPS)",
      calcTp: "AMBIL UNTUNG / TP (PIPS)",
      calcTelemetryTitle: "TELEMETRI PELAKSANAAN POSISI",
      calcApproved: "RR SAH (>= 1:2.5)",
      calcRejected: "RR DI BAWAH PIAWAI",
      calcRiskStake: "MODAL BERISIKO:",
      calcReward: "POTENSI GANJARAN:",
      calcRR: "NISBAH RISIKO-GANJARAN:",
      calcLotSize: "SAIZ LOT DISYORKAN:",
      calcNote: "Kiraan lot piawai EURUSD ($10/pip bagi 1.0 lot) untuk elak terlebih leveraj.",
    },
    timeline: {
      eyebrow: "KRONOLOGI SENI BINA",
      title: "Pencapaian Kejuruteraan",
      description:
        "Dari makmal kabel rangkaian & kernel Linux di SMK TKJ, penalaan pelayan Minecraft 20 TPS, bot penyelia autonomi hingga analisis pasaran kuantitatif.",
      pill: "4 ERA PRODUKSI DIREKODKAN",
      findingsLabel: "PENEMUAN MAKMAL & PELAKSANAAN UTAMA:",
      stackLabel: "TEKNOLOGI:",
    },
    cv: {
      eyebrow: "KELAYAKAN DISAHKAN",
      title: "Curriculum Vitae & Rekod Kerja",
      description:
        "Rekod penuh kemahiran, pengalaman infrastruktur, projek produksi, dan sijil TKJ Sultan Faiz Ar Rasyid—pilih templat dan cetak terus ke PDF A4.",
      templates: {
        ats: "ATS KEMAS",
        silicon: "SILICON GELAP",
        tkj: "LEMBARAN SPES TKJ",
      },
      printBtn: "MUAT TURUN / CETAK PDF",
      atsSummary: "Ringkasan Profesional",
      atsExperience: "Pengalaman Kejuruteraan & Teknikal",
      atsProjects: "Sistem & Projek Produksi",
      atsEducation: "Pendidikan Formal",
      atsSkills: "Kemahiran & Teknologi Teras",
      atsCerts: "Pensijilan & Pengesahan Makmal",
      siliconExperience: "PENGALAMAN PRODUKSI",
      siliconProjects: "SISTEM UTAMA",
      siliconSkills: "HIMPUNAN KEMAHIRAN",
      tkjAbstract: "01 // RINGKASAN_PROFIL:",
      tkjExperience: "02 // INFRASTRUKTUR_PRODUKSI_AKTIF",
      tkjNetwork: "03 // TOPOLOGI_RANGKAIAN_TERAS:",
      tkjGame: "04 // PENALAAN_PELAYAN_PERMAINAN:",
      tkjAcademic: "05 // LALUAN_AKADEMIK_&_SIJIL:",
    },
    footer: {
      specTitle: "LEMBARAN SPESIFIKASI PERKAKASAN & SENI BINA",
      copyBtn: "SALIN JSON SPESIFIKASI",
      copiedBtn: "SPESIFIKASI_DISALIN",
      roleTag: "SISTEM VOKASIONAL TKJ",
      integrity: "INTEGRITI_TELEMETRI: 100% NOMINAL",
      producedFor: "DIBINA OLEH",
    },
  },
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: UIStrings;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  t: UI_STRINGS.id,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang") as Locale | null;
      if (saved && saved in UI_STRINGS) {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {}
  }, []);

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    try {
      localStorage.setItem("portfolio_lang", nextLocale);
      document.documentElement.lang = nextLocale;
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: UI_STRINGS[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
