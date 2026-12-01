export interface TechItem {
  id: string;
  name: string;
  category: "Language" | "Runtime" | "System" | "Specialty";
  proficiency: number; // 0 - 100
  spec: string;
  details: string[];
  metrics: { label: string; value: string }[];
  color: string;
}

export interface DomainItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  overview: string;
  subfields: {
    title: string;
    description: string;
    features: string[];
    specs: { label: string; value: string }[];
  }[];
  architecture: {
    layer: string;
    technology: string;
    role: string;
  }[];
}

export interface TimelineMilestone {
  id: string;
  year: string;
  period: string;
  epoch: string;
  title: string;
  subtitle: string;
  category: "Networking & Kernel" | "Game Server Architecture" | "AI & Autonomous Systems" | "Quant Finance & Mesh";
  description: string;
  achievements: string[];
  stack: string[];
  telemetry: { label: string; value: string }[];
}

export interface ChapterDividerData {
  number: string;
  tag: string;
  titleLeft: string;
  titleRight: string;
  subtitle: string;
  kanji: string;
}

export interface CVExperience {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CVEducation {
  institution: string;
  degree: string;
  period: string;
  status: string;
  details: string[];
}

export interface CVProject {
  title: string;
  role: string;
  period: string;
  stack: string[];
  summary: string;
  metrics: string;
}

export interface CVCertification {
  name: string;
  issuer: string;
  year: string;
  status: string;
}

export interface CVData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    github: string;
    summary: string;
  };
  education: CVEducation[];
  experience: CVExperience[];
  projects: CVProject[];
  certifications: CVCertification[];
  skills: {
    category: string;
    skills: string[];
  }[];
}

export interface PortfolioData {
  identity: {
    name: string;
    shortName: string;
    handle: string;
    role: string;
    education: {
      status: string;
      major: string;
      fieldCode: string;
      institution: string;
      track: string;
    };
    location: string;
    positioningStatement: string;
    telemetry: {
      status: string;
      uptime: string;
      currentTPS: string;
      kernel: string;
      securityClearance: string;
    };
  };
  technologies: TechItem[];
  domains: DomainItem[];
  timeline: TimelineMilestone[];
  chapters: Record<string, ChapterDividerData>;
  cv: CVData;
  highlightKeywords: string[];
  manifestoParagraphs: string[];
  marqueeItems: string[];
  systemSpecs: {
    category: string;
    items: { key: string; value: string; badge?: string }[];
  }[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  identity: {
    name: "Sultan Faiz Ar Rasyid",
    shortName: "Faiz",
    handle: "Faizz",
    role: "Systems Builder & Network Engineer",
    education: {
      status: "Kelas 12 SMK",
      major: "Teknik Komputer dan Jaringan (TKJ)",
      fieldCode: "TKJ-SYS-012",
      institution: "SMK Al-Hadiid 01 Cileungsi",
      track: "Network Architecture, Linux Hardening & Full-Stack Engineering",
    },
    location: "Jakarta, Indonesia (UTC+7)",
    positioningStatement:
      "Nge-bridge low-level networking anak TKJ, full-stack systems yang sat-set, autonomous LLM router, Minecraft 20.0 TPS, sampe quant market telemetry.",
    telemetry: {
      status: "ONLINE",
      uptime: "99.98%",
      currentTPS: "20.0 / 20.0",
      kernel: "Linux 6.8.0-generic (x86_64)",
      securityClearance: "ROOT",
    },
  },

  highlightKeywords: [
    "Teknik Komputer dan Jaringan (TKJ)",
    "TKJ",
    "WireGuard",
    "DNS resolver",
    "JavaScript",
    "Node.js",
    "Rust",
    "Java",
    "Python",
    "Minecraft",
    "20.0 TPS",
    "Aikar flags",
    "math",
    "Smart Money Concepts (SMC)",
    "zero latency",
    "anti-lemot",
    "sat-set",
  ],

  chapters: {
    arsenal: {
      number: "01",
      tag: "CORE_ARSENAL",
      titleLeft: "SYSTEM",
      titleRight: "RUNTIMES",
      subtitle: "Senjata utama ngoding: dari sistem low-level sampe runtime JVM anti-lemot",
      kanji: "基盤兵装 // 実行系",
    },
    domains: {
      number: "02",
      tag: "SPECIALIZED_DOMAINS",
      titleLeft: "ENGINEERING",
      titleRight: "PILLARS",
      subtitle: "Empat pilar utama yang literally udah jalan di environment production",
      kanji: "四柱領域 // 実装解析",
    },
    timeline: {
      number: "03",
      tag: "CHRONOLOGY_LAB",
      titleLeft: "ARCHITECTURAL",
      titleRight: "TIMELINE",
      subtitle: "Track record ngoprek dari kabel LAN lab TKJ sampe server & quant research",
      kanji: "開発履歴 // 実験室",
    },
    cv: {
      number: "04",
      tag: "CURRICULUM_VITAE",
      titleLeft: "VERIFIED",
      titleRight: "CREDENTIALS",
      subtitle: "CV interaktif siap print A4—tinggal pilih vibe template lo",
      kanji: "経歴証明 // 公式履歴",
    },
    specs: {
      number: "05",
      tag: "TELEMETRY_SHEET",
      titleLeft: "CURRICULUM",
      titleRight: "TELEMETRY",
      subtitle: "Spec sheet lengkap: stack, protokol routing & security baseline",
      kanji: "仕様諸元 // 遠隔計測",
    },
  },

  cv: {
    personal: {
      name: "Sultan Faiz Ar Rasyid",
      title: "Systems Builder & Network Engineer (SMK TKJ)",
      email: "zorafaiz12@gmail.com",
      phone: "+62 851-7960-2432",
      location: "Jakarta, Indonesia",
      github: "https://github.com/zorafaizz",
      summary:
        "Anak SMK kelas 12 jurusan Teknik Komputer dan Jaringan (TKJ) yang daily-nya ngoprek infrastruktur server high-concurrency, Linux kernel tuning, bikin server Minecraft stay di 20.0 TPS tanpa drama lag, ngerakit autonomous LLM router, plus analisis market finansial berbasis data & risk management ketat.",
    },
    education: [
      {
        institution: "SMK Al-Hadiid 01 Cileungsi",
        degree: "SMK — Jurusan TKJ (Network & Systems)",
        period: "2024 — Sekarang (Kelas 12)",
        status: "Aktif / Pejuang Uji Level",
        details: [
          "Fokus utama: Administrasi infrastruktur jaringan, static/dynamic routing, dan server Linux.",
          "Hands-on lab: Ngulik MikroTik RouterOS, Cisco Switching, sampe hardening VPS Ubuntu/Debian.",
          "Track record kelas: Konsisten jadi top scorer di modul rancang bangun jaringan & pemrograman sistem.",
        ],
      },
    ],
    experience: [
      {
        role: "Lead Systems Architect & Server Engineer",
        organization: "Minecraft Scaled Production Clusters",
        period: "2024 — Sekarang",
        location: "Remote / VPS Infrastructure",
        highlights: [
          "Nge-build dan nge-maintain server Minecraft SMP, Vanilla, dan One-Block yang stay solid di 20.0 TPS anti-lag.",
          "Tuning JVM Aikar Flags (12GB G1GC), async chunk loading, dan pangkas lag redstone pakai Alternate Current.",
          "Integrasi MariaDB pool & Redis biar sinkronisasi inventory sama permission ribuan player jalan real-time.",
          "Setup security berlapis: GrimAC predictive anti-cheat & struktur permission LuckPerms yang clean.",
        ],
      },
      {
        role: "Autonomous AI & Backend Developer",
        organization: "Dual-Core Bot Infrastructure (ZoraMD & Luluu AI)",
        period: "2025 — Sekarang",
        location: "Production Linux Container",
        highlights: [
          "Bikin gateway router multi-provider LLM (OpenAI, Gemini, Groq, 9Router) lengkap dengan auto-rotation key & failover < 250ms.",
          "Ngebangun supervisor dual-bot (Telegram grammY & WhatsApp Baileys) dalam satu runtime dengan auto-restart anti-crash.",
          "Manajemen database SQLite WAL mode buat memory context & chat history yang super ngebut.",
        ],
      },
      {
        role: "Network & Security Administrator (Lab)",
        organization: "TKJ Network Systems Lab",
        period: "2025 — Sekarang",
        location: "Jakarta, Indonesia",
        highlights: [
          "Deploy VPN terenkripsi WireGuard langsung di kernel space plus mesh network Tailscale buat akses remote aman.",
          "Bikin recursive DNS resolver Unbound sendiri dengan DNS-over-HTTPS (DoH) biar query DNS zero-intip.",
          "Hardening firewall iptables/UFW, fail2ban, dan reverse proxy Nginx/Caddy buat production deployment.",
        ],
      },
    ],
    projects: [
      {
        title: "Production Minecraft 20.0 TPS Engine",
        role: "Lead Architect",
        period: "2023 - 2024",
        stack: ["Java 21", "Purpur / Folia", "Redis", "MariaDB", "Aikar Flags"],
        summary:
          "Cluster server Minecraft skala gede dengan tuning memori JVM yang dialed-in, pipeline One-Block 12 fase, dan sistem ekonomi anti-inflasi.",
        metrics: "20.00 TPS konstan, GC pause < 8.5ms, zero data loss",
      },
      {
        title: "Multi-Provider LLM Gateway & Autonomous Supervisor",
        role: "Backend Engineer",
        period: "2024",
        stack: ["Node.js 22", "TypeScript", "Python", "Docker", "SQLite WAL"],
        summary:
          "Router pintar yang nge-handle banyak model AI sekaligus dengan auto-failover, latency scoring, dan bot supervisor 24/7.",
        metrics: "< 250ms failover switch, 99.98% uptime",
      },
      {
        title: "Zero-Trust WireGuard Mesh & DoH Privacy Shield",
        role: "Network Engineer",
        period: "2024 - 2025",
        stack: ["WireGuard Kernel", "Unbound DoH", "Pi-hole", "Linux Networking"],
        summary:
          "Infrastruktur jaringan privat terenkripsi yang nyambungin multi-node VPS & laptop dev tanpa buka port sembarangan.",
        metrics: "Enkripsi ChaCha20-Poly1305, 450,000+ domain tracker keblokir",
      },
      {
        title: "Quantitative SMC Financial Telemetry Engine",
        role: "Quantitative Researcher",
        period: "2025 - 2026",
        stack: ["Python", "TradingView Hooks", "SQLite Ledger", "Orderflow Delta"],
        summary:
          "Engine pembacaan likuiditas institusional berbasis Smart Money Concepts (SMC) buat XAUUSD & crypto dengan aturan risk ketat.",
        metrics: "Minimal 1:2.5 RR strictly enforced, max risk 0.5% per trade",
      },
    ],
    certifications: [
      {
        name: "MikroTik Certified Network Associate (MTCNA Curriculum)",
        issuer: "MikroTik Academy / Lab SMK TKJ",
        year: "2026",
        status: "Verified Lab Competency",
      },
      {
        name: "Linux Professional Server Administration (Ubuntu/Debian)",
        issuer: "TKJ Competency Framework",
        year: "2023",
        status: "Certified System Hardening",
      },
      {
        name: "Enterprise Game Server Infrastructure Tuning",
        issuer: "PaperMC / Purpur Community Benchmark",
        year: "2024",
        status: "High-Performance Verification",
      },
      {
        name: "Security Engineer Instructor",
        issuer: "RedHat Community",
        year: "2025",
        status: "Verified",
      },
    ],
    skills: [
      {
        category: "Programming & Systems",
        skills: ["JavaScript (ES6+)", "TypeScript", "Node.js 22 LTS", "Rust", "Java 21 LTS", "Python 3.12+", "Bash Scripting"],
      },
      {
        category: "Networking & Security (TKJ)",
        skills: ["WireGuard VPN", "Tailscale Mesh", "Unbound DoH Resolver", "Pi-hole / AdGuard", "iptables / UFW", "MikroTik RouterOS", "Cisco IOS"],
      },
      {
        category: "Server Engines & Infrastructure",
        skills: ["Purpur / Folia (20 TPS)", "JVM Aikar Flags Tuning", "Docker Rootless", "PM2 Supervisor", "Nginx Reverse Proxy", "Caddy Server"],
      },
      {
        category: "Databases & Storage",
        skills: ["PostgreSQL", "SQLite (WAL Mode)", "Redis Caching", "MariaDB Asynchronous Pool"],
      },
      {
        category: "Quantitative & AI",
        skills: ["Smart Money Concepts (SMC)", "Orderflow Footprint", "Multi-Provider LLM Router", "Autonomous Agents", "Prompt Engineering"],
      },
    ],
  },

  manifestoParagraphs: [
    "Gue ngebangun software dan infrastruktur jaringan sebagai satu kesatuan—dari Linux kernel, WireGuard VPN, sampe Unbound DoH resolver.",
    "Di application layer, gue nulis kode sat-set pakai JavaScript, Node.js, Rust, Java, dan Python buat API, AI agent, serta cluster Minecraft 20.0 TPS.",
    "Setiap baris kode, topologi jaringan, dan eksekusi market selalu diukur by math—rapi, cepat, dan reliable.",
  ],

  marqueeItems: [
    "TKJ NETWORK ARCHITECTURE",
    "LINUX KERNEL ROUTING",
    "WIREGUARD VPN MESH",
    "UNBOUND DOH RESOLVER",
    "MINECRAFT 20.0 TPS",
    "PURPUR / FOLIA",
    "JVM AIKAR TUNING",
    "RUST SYSTEMS",
    "NODE.JS ASYNC",
    "LLM ROUTER & AGENTS",
    "QUANT MARKET FLOW",
  ],

  timeline: [
    {
      id: "tkj-networking-genesis",
      year: "2022",
      period: "Q1 - Q4 2022",
      epoch: "EPOCH 01 // GENESIS",
      title: "Pondasi Jaringan TKJ & Linux Kernel",
      subtitle: "Ngoprek routing paket, topologi fisik lab & headless Linux servers",
      category: "Networking & Kernel",
      description:
        "Awal mula nyemplung serius di Teknik Komputer dan Jaringan (TKJ). Dari crimping kabel Cat6 sampe setting router MikroTik RouterOS, switch Cisco, dan setup bare-metal server Ubuntu/Debian tanpa GUI.",
      achievements: [
        "Ngerancang topologi VLAN multi-segmen dan routing OSPF di Cisco & MikroTik.",
        "Pasang stateful firewall iptables dengan default DROP policy biar server nggak gampang dijebol.",
        "Hardening SSH pakai key Ed25519 dan proteksi port biar anti-bruteforce.",
        "Bedah traffic TCP/IP, model OSI 7-layer, dan inspect paket langsung via Wireshark.",
      ],
      stack: ["MikroTik RouterOS", "Cisco IOS", "Ubuntu Server", "iptables", "Wireshark", "Bash"],
      telemetry: [
        { label: "Lab Uptime", value: "99.9%" },
        { label: "Packet Loss", value: "0.00%" },
        { label: "Routing Table", value: "OSPF Area 0" },
      ],
    },
    {
      id: "minecraft-server-architecture",
      year: "2023",
      period: "Q1 - Q4 2023",
      epoch: "EPOCH 02 // SCALE",
      title: "Arsitektur Game Server High-Concurrency (20 TPS)",
      subtitle: "JVM GC tuning, multi-threaded forks & database terdistribusi",
      category: "Game Server Architecture",
      description:
        "Fokus nge-solve masalah classic server Minecraft yang gampang lag pas rame. Pakai fork modern (Paper, Purpur, Folia), tuning JVM Aikar Flags, dan konekin ke MariaDB & Redis biar datanya aman dan ngebut.",
      achievements: [
        "Jaga stabilitas 20.0 TPS konstan dengan MSPT di bawah 15ms walau player lagi padet.",
        "Full-config puluhan plugin inti (LuckPerms, Vault, WorldGuard, GrimAC anti-cheat).",
        "Bikin progression pipeline 12 fase One-Block dan sistem ekonomi yang anti-inflasi.",
        "Otomatisasi off-site snapshot backup terjadwal pakai systemd units & rclone.",
      ],
      stack: ["Java 21 LTS", "Purpur / Folia", "Aikar Flags", "LuckPerms", "Redis", "MariaDB"],
      telemetry: [
        { label: "TPS Engine", value: "20.00 / 20.00" },
        { label: "GC Pause Max", value: "< 8.5ms" },
        { label: "Memory Pool", value: "12GB G1GC" },
      ],
    },
    {
      id: "ai-llm-orchestration",
      year: "2024",
      period: "Q1 - Q4 2024",
      epoch: "EPOCH 03 // AUTONOMY",
      title: "AI Multi-Model Router & Autonomous Bot Supervisor",
      subtitle: "API gateway super cepet, auto-failover & daemon multi-platform",
      category: "AI & Autonomous Systems",
      description:
        "Ngebangun infrastruktur AI router yang nge-gabungin banyak provider LLM (OpenAI, Gemini, Groq, 9Router) dengan auto-rotation kuota dan supervisor bot Telegram + WhatsApp yang jalan non-stop 24/7.",
      achievements: [
        "Rakit proxy router pintar dengan multi-tier failover di bawah 250ms pas satu API kena limit.",
        "Jalanin dual-bot worker (grammY Telegram & Baileys WhatsApp) dalam satu runtime terpadu.",
        "Mekanisme auto-restart backoff biar service nggak pernah mati total.",
        "Memory context terisolasi + pipeline tool-calling otonom yang clean.",
      ],
      stack: ["Node.js 22 LTS", "Python 3.12", "grammY", "Baileys", "SQLite WAL", "Docker"],
      telemetry: [
        { label: "Failover Speed", value: "< 250ms" },
        { label: "Provider Uptime", value: "99.98%" },
        { label: "Worker IPC", value: "Unix Socket" },
      ],
    },
    {
      id: "quant-finance-zero-trust-mesh",
      year: "2025 - 2026",
      period: "2025 - 2026+",
      epoch: "EPOCH 04 // CONVERGENCE",
      title: "Quantitative SMC Telemetry & Zero-Trust Mesh",
      subtitle: "Mapping likuiditas market, tunnel kriptografi & full-stack synthesis",
      category: "Quant Finance & Mesh",
      description:
        "Gabungin skill telemetri market kuantitatif dengan jaringan zero-trust. Pakai framework Smart Money Concepts (SMC) buat XAUUSD & crypto, sambil jalanin mesh VPN WireGuard dan Unbound DoH resolver pribadi.",
      achievements: [
        "Mapping likuiditas sesi London & New York dengan disiplin Risk-to-Reward minimal 1:2.5.",
        "Tracking siklus market crypto lewat data on-chain, exchange netflow, dan funding rate.",
        "Deploy WireGuard mesh di level kernel buat koneksi antar-node VPS kecepatan gigabit.",
        "Bikin DNS resolver recursive Unbound dengan enkripsi DNS-over-HTTPS (DoH).",
      ],
      stack: ["WireGuard Kernel", "Unbound DoH", "Python SMC Engine", "Rust CLI", "TradingView Hooks"],
      telemetry: [
        { label: "Min RR Ratio", value: "1 : 2.5" },
        { label: "Tunnel Crypto", value: "ChaCha20" },
        { label: "DNS Resolver", value: "Root Recursive" },
      ],
    },
  ],

  technologies: [
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "Language",
      proficiency: 95,
      spec: "ECMA-262 / Reactive UI & WebGL Shaders",
      color: "#f59e0b",
      details: [
        "Ngulik Canvas 2D dan WebGL buat bikin partikel interaktif & animasi inverse kinematics.",
        "Arsitektur state yang rapi, event-driven pattern, dan tuning render biar anti-jank.",
        "Micro-interactions mulus pakai GSAP Timeline + Lenis smooth scroll.",
      ],
      metrics: [
        { label: "Standard", value: "ES2024" },
        { label: "Paradigm", value: "Event-Driven / FP" },
        { label: "Throughput", value: "Sub-16ms Frame Time" },
      ],
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "Runtime",
      proficiency: 92,
      spec: "V8 Engine / Async I/O Microservices",
      color: "#10b981",
      details: [
        "Bikin backend service non-blocking buat API gateway yang super responsif.",
        "Pipeline WebSocket dua arah untuk live telemetry dan sinkronisasi bot multi-platform.",
        "Connection pooling rapi ke PostgreSQL, SQLite WAL, dan Redis cache.",
      ],
      metrics: [
        { label: "Runtime", value: "Node 22 LTS" },
        { label: "Event Loop", value: "libuv" },
        { label: "Concurrency", value: "Worker Threads" },
      ],
    },
    {
      id: "rust",
      name: "Rust",
      category: "Language",
      proficiency: 84,
      spec: "Zero-Cost Abstractions / Memory-Safe Systems",
      color: "#e4e4e7",
      details: [
        "Nulis CLI tools super kenceng tanpa beban garbage collector sama sekali.",
        "Data processing konkuren yang aman dari race condition berkat borrow checker.",
        "Eksplorasi network tooling low-level dan parsing biner berkecepatan tinggi.",
      ],
      metrics: [
        { label: "Edition", value: "2021" },
        { label: "Memory Safety", value: "Borrow Checker" },
        { label: "Overhead", value: "Zero Runtime GC" },
      ],
    },
    {
      id: "java",
      name: "Java",
      category: "Language",
      proficiency: 88,
      spec: "JVM Ecosystem / High-Concurrency Server Engines",
      color: "#f59e0b",
      details: [
        "Bikin & custom plugin Minecraft di atas Spigot / Paper / Purpur API.",
        "Bedah bottleneck memori pakai Spark profiler dan analisis heap dump.",
        "Tuning garbage collector level lanjut (G1GC, ZGC, GraalVM CE, Aikar Flags).",
      ],
      metrics: [
        { label: "Target JDK", value: "OpenJDK 21 LTS" },
        { label: "GC Engine", value: "G1 / ZGC Optimized" },
        { label: "Profiling", value: "Async-Profiler / Spark" },
      ],
    },
    {
      id: "python",
      name: "Python",
      category: "Language",
      proficiency: 90,
      spec: "Data Orchestration / LLM Pipelines & Automation",
      color: "#10b981",
      details: [
        "Orkestrasi multi-model AI (OpenRouter, Gemini, Groq) lengkap dengan auto-failover.",
        "Otomasi scraping data dinamis, dataset cleaning, dan ETL pipeline.",
        "Backtesting strategi market kuantitatif berbasis orderflow & SMC logic.",
      ],
      metrics: [
        { label: "Interpreter", value: "Python 3.12+" },
        { label: "Async Engine", value: "asyncio / aiohttp" },
        { label: "AI SDKs", value: "LiteLLM / Custom Proxy" },
      ],
    },
  ],

  domains: [
    {
      id: "minecraft-architecture",
      number: "01",
      title: "Game Server Architecture",
      subtitle: "Production Minecraft Full-Config & 20.0 TPS Tuning",
      overview:
        "Ngerancang, full-config, dan nge-handle server Minecraft skala gede biar stay solid di 20.0 TPS tanpa drop, proteksi rapih, plus sistem ekonomi yang balance.",
      subfields: [
        {
          title: "SMP (Survival Multiplayer) High-End",
          description:
            "Server survival modern dengan klaim territory aman, sistem jobs/skills, player market yang hidup, dan sinkronisasi chat dua arah ke Discord.",
          features: [
            "Integrasi Towny / Lands biar klaim wilayah player bebas drama griefing.",
            "Ekonomi dinamis yang balance dengan bank terpusat dan kontrol inflasi.",
            "DiscordSRV sync real-time lengkap dengan role verification & audit log console.",
            "Grim AntiCheat berbasis packet prediction biar cheater auto ke-detect tanpa false-positive.",
          ],
          specs: [
            { label: "Target TPS", value: "20.0 / 20.0 Constant" },
            { label: "Max View Distance", value: "12 Chunks (No Tick-Drop)" },
            { label: "Economy Engine", value: "Vault + SQLite/MariaDB Pool" },
          ],
        },
        {
          title: "Vanilla High-Performance (Paper/Purpur/Folia)",
          description:
            "Server rasa vanilla tanpa mod yang di-tune maksimal buat nampung banyak player bareng tanpa ngerusak mekanik redstone.",
          features: [
            "Tuning Entity Activation Range dan despawn radius yang presisi.",
            "Async chunk loading dan off-thread world saving biar main thread nggak nge-freeze.",
            "JVM Aikar Flags biar jeda Garbage Collection tetep di bawah 8.5ms.",
            "Audit Spark telemetry rutin buat mantau MSPT per tick secara akurat.",
          ],
          specs: [
            { label: "Server Fork", value: "Purpur / Folia Multi-Threaded" },
            { label: "GC Pause Time", value: "< 8.5ms Max" },
            { label: "Redstone Engine", value: "Alternate Current / Eigencraft" },
          ],
        },
        {
          title: "One-Block Skyblock Custom Pipeline",
          description:
            "Gameplay progresif di mana satu blok berevolusi per fase mining, lengkap dengan auto island generator, minion, dan custom crates.",
          features: [
            "12 fase progresi blok yang terstruktur dengan loot & mob unik tiap tier.",
            "GUI interaktif DeluxeMenus dengan cek permission & saldo secara real-time.",
            "Animasi crate custom dengan kalkulasi drop-rate yang adil.",
            "Sync leaderboard & level island langsung ke database terdistribusi.",
          ],
          specs: [
            { label: "Progression Phases", value: "12 Tiered Epochs" },
            { label: "Menu Pipeline", value: "DeluxeMenus Reactive GUI" },
            { label: "Data Persistence", value: "Redis + MariaDB Async" },
          ],
        },
      ],
      architecture: [
        { layer: "Edge Proxy", technology: "Velocity Proxy", role: "DDoS Mitigation & Player Load Balancing" },
        { layer: "Game Logic", technology: "Purpur / Folia", role: "Optimized Tick Processing & Redstone" },
        { layer: "Permissions", technology: "LuckPerms", role: "Strict Inheritance & Contextual Grants" },
        { layer: "Persistence", technology: "MariaDB + Redis", role: "Asynchronous Player State Sync" },
        { layer: "Backup Engine", technology: "Systemd + rclone", role: "Automated Off-Site Snapshots" },
      ],
    },
    {
      id: "ai-llm-automation",
      number: "02",
      title: "AI, LLM & Workflow Automation",
      subtitle: "Multi-Model Orchestration & Autonomous Agents",
      overview:
        "Ngerakit infrastruktur AI assistant, router multi-model dengan auto-failover sat-set, dan workflow otomasi yang kerja non-stop di background.",
      subfields: [
        {
          title: "Multi-Provider LLM Router & Gateway",
          description:
            "Proxy router yang nyambungin OpenAI, Gemini, Groq, OpenRouter, dan 9Router lengkap dengan rotasi API key otomatis pas kena rate-limit.",
          features: [
            "Health-check & latency scoring otomatis buat tiap endpoint model AI.",
            "Fallback berjenjang: kalau provider utama limit, trafik pindah otomatis < 250ms.",
            "Tracking pemakaian token & streaming parser SSE untuk respons super cepat.",
            "Isolasi kredensial API key lewat environment security yang aman.",
          ],
          specs: [
            { label: "Supported Providers", value: "OpenAI, Gemini, Groq, 9Router" },
            { label: "Failover Latency", value: "< 250ms Fallback Time" },
            { label: "Streaming Engine", value: "SSE (Server-Sent Events)" },
          ],
        },
        {
          title: "Autonomous Developer Agents & Bot Workers",
          description:
            "AI agent & bot worker yang otomatis handle tugas admin, monitoring log server, dan interaksi user langsung dari Telegram & WhatsApp.",
          features: [
            "Dual-bot supervisor (Telegram grammY & WhatsApp Baileys) jalan bareng dalam satu runtime.",
            "Auto-restart backoff independen biar bot tetep hidup 24/7 anti-down.",
            "Tool-calling pipeline terstruktur dengan eksekusi command yang terverifikasi.",
            "Penyimpanan context & token terenkripsi rapi di SQLite WAL mode.",
          ],
          specs: [
            { label: "Telegram Worker", value: "grammY Framework" },
            { label: "WhatsApp Worker", value: "Baileys Multi-Device Socket" },
            { label: "Persistence", value: "SQLite High-Performance WAL Mode" },
          ],
        },
      ],
      architecture: [
        { layer: "Ingress", technology: "Webhook & Gateway API", role: "Traffic Ingestion & Rate Limiting" },
        { layer: "Router", technology: "Custom Node/Python Router", role: "Model Scoring & Key Rotation" },
        { layer: "Worker Engine", technology: "Docker / PM2 Supervisor", role: "Autonomous Bot Process Lifecycle" },
        { layer: "Storage", technology: "SQLite WAL + Vector DB", role: "Context Memory & Conversation Store" },
      ],
    },
    {
      id: "network-infrastructure-tkj",
      number: "03",
      title: "Network Infrastructure & Security",
      subtitle: "TKJ Core: WireGuard VPN, DoH DNS & Linux Hardening",
      overview:
        "Skill core anak Teknik Komputer dan Jaringan (TKJ): bangun jaringan privat terenkripsi, DNS resolver bebas intip, dan server Linux yang susah ditembus.",
      subfields: [
        {
          title: "VPN Mesh & Zero-Trust Tunneling",
          description:
            "Bikin jaringan privat antar-server & laptop dev tanpa buka port admin sembarangan ke internet publik.",
          features: [
            "Deploy WireGuard VPN di level kernel buat kecepatan hampir setara gigabit native.",
            "Setup Tailscale / ZeroTier mesh overlay biar akses remote antar-node super praktis.",
            "Split-tunneling routing buat pisahin trafik kontrol dan data berat.",
            "Rotasi keypair kriptografi secara berkala biar tetep aman.",
          ],
          specs: [
            { label: "Protocol", value: "WireGuard (ChaCha20-Poly1305)" },
            { label: "Kernel Overhead", value: "In-Kernel Module Acceleration" },
            { label: "Topology", value: "Mesh & Star Hybrid" },
          ],
        },
        {
          title: "DNS Filtering & Privacy Infrastructure",
          description:
            "Resolusi DNS pribadi yang terenkripsi penuh dan ngeblokir domain tracker/malware langsung di level gateway.",
          features: [
            "Jalankan Unbound root recursive resolver buat lepas total dari DNS bawaan ISP.",
            "Enkripsi query via DNS-over-HTTPS (DoH) & DNS-over-TLS (DoT) pakai SSL valid.",
            "Blokir iklan & domain berbahaya lewat Pi-hole / AdGuard Home.",
            "Integrasi Cloudflare proxy, tunnel, dan custom firewall rules.",
          ],
          specs: [
            { label: "Resolver", value: "Unbound Root Recursive" },
            { label: "Encryption", value: "DoH (RFC 8484) / DoT (RFC 7858)" },
            { label: "Blocklist Scale", value: "450,000+ Malicious Domains" },
          ],
        },
        {
          title: "Production Linux Hardening",
          description:
            "Setup VPS Ubuntu/Debian siap production dengan attack surface seminim mungkin dan monitoring resource yang rapih.",
          features: [
            "Firewall iptables / UFW ketat dengan default policy DROP untuk trafik tak dikenal.",
            "Reverse proxy Nginx & Caddy dengan TLS otomatis dan HTTP/2 + HTTP/3.",
            "Isolasi workload via Docker rootless dan manajemen proses PM2/systemd.",
            "Proteksi fail2ban & Ed25519 key auth buat cegah serangan brute-force SSH.",
          ],
          specs: [
            { label: "Operating System", value: "Ubuntu Server LTS / Debian Hardened" },
            { label: "Web Server", value: "Caddy Server / Nginx Reverse Proxy" },
            { label: "Security Policy", value: "Strict Stateful Packet Dropping" },
          ],
        },
      ],
      architecture: [
        { layer: "Edge Security", technology: "Cloudflare & Stateful UFW", role: "DDoS Absorber & Port Filtering" },
        { layer: "Resolution", technology: "Unbound + DoH", role: "Encrypted Privacy-First DNS Querying" },
        { layer: "Tunneling", technology: "WireGuard Kernel Module", role: "Zero-Trust Intra-Node Connectivity" },
        { layer: "Container Host", technology: "Docker Engine", role: "Isolated Application Sandboxing" },
      ],
    },
    {
      id: "financial-markets-telemetry",
      number: "04",
      title: "Financial Quantitative Telemetry",
      subtitle: "Forex Major/Gold, Crypto Cycles & Institutional SMC Logic",
      overview:
        "Pendekatan kuantitatif dan rule-based buat baca pergerakan market global—fokus di liquidity sweep institusional dan risk management ketat, no FOMO.",
      subfields: [
        {
          title: "Forex & Commodity (XAUUSD / Gold)",
          description:
            "Analisis struktur market pair major (EURUSD, GBPUSD) dan XAUUSD (Gold) dengan mantau rotasi likuiditas sesi London & New York.",
          features: [
            "Mapping likuiditas London Open (07:00-10:00 UTC) dan New York Open (12:00-15:00 UTC).",
            "Deteksi institutional liquidity sweep di atas Asian High atau di bawah Asian Low.",
            "Membaca efek rilis makroekonomi AS (CPI, NFP, FOMC rate decision) terhadap volatilitas.",
            "Eksekusi strictly asimetris dengan Risk-to-Reward minimal 1:2.5 hingga 1:4.",
          ],
          specs: [
            { label: "Primary Assets", value: "XAUUSD, EURUSD, GBPUSD" },
            { label: "Framework", value: "Smart Money Concepts (SMC)" },
            { label: "Key Windows", value: "London & NY Overlap Sessions" },
          ],
        },
        {
          title: "Cryptocurrency Market Cycles & On-Chain Flow",
          description:
            "Mantau siklus market crypto lewat metrik on-chain, arus keluar-masuk exchange, dan orderbook footprint buat baca akumulasi big money.",
          features: [
            "Analisis siklus 4 tahunan Bitcoin (Halving epoch & rotasi likuiditas global).",
            "Tracking inflow/outflow stablecoin (USDT/USDC) di market spot & derivatif.",
            "Pantau orderflow delta & funding rate buat hindari market yang overleveraged.",
            "Identifikasi zona akumulasi jangka panjang berbasis volume profile.",
          ],
          specs: [
            { label: "Core Assets", value: "BTC, ETH, High-Cap Layer 1s" },
            { label: "Metrics", value: "Exchange Netflow & Open Interest" },
            { label: "Risk Model", value: "Strict Capital Allocation & Sizing" },
          ],
        },
        {
          title: "Systematic Risk Management & Rules",
          description:
            "Aturan main matematis yang ngunci risiko per posisi supaya equity curve tetep sehat dalam jangka panjang.",
          features: [
            "Maksimal risk per trade dibatasi 0.5% - 1.0% dari total modal—no all-in drama.",
            "Titik invalidasi / hard Stop Loss wajib jelas sebelum entry posisi.",
            "Jurnal trading berbasis data lengkap (win-rate, profit factor, max drawdown).",
            "Alert webhook TradingView otomatis nyambung ke Telegram untuk level krusial.",
          ],
          specs: [
            { label: "Risk Per Trade", value: "0.5% - 1.0% Fixed" },
            { label: "Min RR Ratio", value: "1 : 2.5 Risk-to-Reward" },
            { label: "Execution Style", value: "Rule-Based Discretionary" },
          ],
        },
      ],
      architecture: [
        { layer: "Data Ingestion", technology: "TradingView & Exchange Webhooks", role: "Real-Time Price & Level Alerts" },
        { layer: "Analysis Layer", technology: "Python Analytics & SMC Models", role: "Liquidity Zone Mapping" },
        { layer: "Risk Engine", technology: "Strict Sizing Matrix", role: "Capital Preservation & Drawdown Control" },
        { layer: "Journaling", technology: "Structured SQLite Ledger", role: "Performance & Win-Rate Telemetry" },
      ],
    },
  ],

  systemSpecs: [
    {
      category: "Academic & Track",
      items: [
        { key: "Status", value: "Kelas 12 SMK" },
        { key: "Jurusan", value: "Teknik Komputer dan Jaringan (TKJ)" },
        { key: "Fokus", value: "Routing, Linux Hardening, Backend, AI" },
        { key: "Prinsip", value: "Reliable, low-latency, clean architecture" },
      ],
    },
    {
      category: "Core Technologies",
      items: [
        { key: "Systems & Scripting", value: "Rust, Python, Bash / Shell Scripting" },
        { key: "Web & Runtime", value: "TypeScript, JavaScript ES6+, Node.js 22 LTS" },
        { key: "JVM & Server", value: "Java 21 LTS, Purpur, Folia, Velocity" },
        { key: "Databases & Cache", value: "PostgreSQL, SQLite WAL, Redis, MariaDB" },
      ],
    },
    {
      category: "Networking & Security (TKJ)",
      items: [
        { key: "VPN Protocols", value: "WireGuard Kernel Module, Tailscale, ZeroTier" },
        { key: "DNS Resolvers", value: "Unbound Root Recursive, Pi-hole, AdGuard Home" },
        { key: "DNS Protocols", value: "DNS-over-HTTPS (DoH), DNS-over-TLS (DoT)" },
        { key: "Firewall & Proxy", value: "UFW, iptables, Caddy Server, Nginx" },
      ],
    },
    {
      category: "Infrastructure & Telemetry",
      items: [
        { key: "Containerization", value: "Docker, Docker Compose Rootless" },
        { key: "Process Supervisor", value: "PM2, Systemd Custom Units" },
        { key: "Performance Profiling", value: "Spark Profiler, Async-Profiler, htop/btop" },
        { key: "Off-Site Backup", value: "rclone automated S3 / remote snapshotting" },
      ],
    },
  ],
};
