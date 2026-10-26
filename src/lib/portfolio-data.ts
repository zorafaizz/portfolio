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
    handle: "zorafaiz",
    role: "Multidisciplinary Systems Builder & Network Engineer",
    education: {
      status: "Grade 12 Senior Vocational High School (SMK)",
      major: "Computer and Network Engineering (Teknik Komputer dan Jaringan)",
      fieldCode: "TKJ-SYS-012",
      institution: "SMK Negeri",
      track: "Network Architecture, System Administration & Software Engineering",
    },
    location: "Jakarta, Indonesia (UTC+7)",
    positioningStatement:
      "Bridging low-level network topology (TKJ), modern reactive software engineering, production-grade LLM orchestration, high-concurrency game server architecture, and quantitative financial telemetry.",
    telemetry: {
      status: "SYSTEMS_NOMINAL",
      uptime: "99.98%",
      currentTPS: "20.0 / 20.0",
      kernel: "Linux 6.8.0-generic (x86_64)",
      securityClearance: "LEVEL_4_ROOT",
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
    "presisi matematika",
    "Smart Money Concepts (SMC)",
    "zero latency",
    "toleransi nol",
  ],

  chapters: {
    arsenal: {
      number: "01",
      tag: "CORE_ARSENAL",
      titleLeft: "SYSTEM",
      titleRight: "RUNTIMES",
      subtitle: "Low-level system runtimes, reactive frontends & JVM engineering",
      kanji: "基盤兵装 // 実行系",
    },
    domains: {
      number: "02",
      tag: "SPECIALIZED_DOMAINS",
      titleLeft: "ENGINEERING",
      titleRight: "PILLARS",
      subtitle: "Four operational domains deployed in production environments",
      kanji: "四柱領域 // 実装解析",
    },
    timeline: {
      number: "03",
      tag: "CHRONOLOGY_LAB",
      titleLeft: "ARCHITECTURAL",
      titleRight: "TIMELINE",
      subtitle: "Evolution of network topology, server clusters & quantitative research",
      kanji: "開発履歴 // 実験室",
    },
    cv: {
      number: "04",
      tag: "CURRICULUM_VITAE",
      titleLeft: "VERIFIED",
      titleRight: "CREDENTIALS",
      subtitle: "Scrollytelling interactive resume & multi-template generator",
      kanji: "経歴証明 // 公式履歴",
    },
    specs: {
      number: "05",
      tag: "TELEMETRY_SHEET",
      titleLeft: "CURRICULUM",
      titleRight: "TELEMETRY",
      subtitle: "Hardware specs, routing protocols & cryptographic integrity",
      kanji: "仕様諸元 // 遠隔計測",
    },
  },

  cv: {
    personal: {
      name: "Sultan Faiz Ar Rasyid",
      title: "Systems Builder & Network Engineer (SMK TKJ)",
      email: "contact@zorafaiz.dev",
      phone: "+62 851-7960-2432",
      location: "Jakarta, Indonesia",
      github: "https://github.com/zorafaiz",
      summary:
        "Siswa Kelas 12 SMK Jurusan Teknik Komputer dan Jaringan (TKJ) yang memiliki rekam jejak mendalam dalam arsitektur server berkapasitas tinggi, optimasi Linux kernel, rekayasa game server Minecraft 20.0 TPS konstan, pembuatan autonomous LLM router, serta analisis telemetri kuantitatif pasar finansial.",
    },
    education: [
      {
        institution: "SMK Negeri (Teknik Komputer dan Jaringan)",
        degree: "Sekolah Menengah Kejuruan — Jurusan TKJ",
        period: "2023 — Sekarang (Kelas 12)",
        status: "Aktif / Semester Akhir",
        details: [
          "Fokus Kejuruan: Administrasi Infrastruktur Jaringan, Routing Statis & Dinamis, Server Linux.",
          "Praktikum Intensif: Konfigurasi MikroTik RouterOS, Cisco Switching, Hardening VPS Ubuntu/Debian.",
          "Prestasi Akademik: Konsisten mempertahankan nilai tertinggi di modul rancang bangun jaringan dan pemrograman sistem.",
        ],
      },
    ],
    experience: [
      {
        role: "Lead Systems Architect & Server Engineer",
        organization: "Minecraft Scaled Production Clusters",
        period: "2023 — Sekarang",
        location: "Remote / VPS Infrastructure",
        highlights: [
          "Merancang dan memelihara server Minecraft SMP, Vanilla, dan One-Block dengan stabilitas 20.0 TPS konstan tanpa MSPT drop.",
          "Mengonfigurasi penalaan JVM Aikar Flags (RAM 12GB G1GC), asynchronous chunk loading, dan mitigasi lag redstone via Alternate Current.",
          "Mengintegrasikan database pool MariaDB dan Redis untuk sinkronisasi inventori dan izin ribuan pemain secara real-time.",
          "Menerapkan sistem proteksi ketat: GrimAC heuristic packet predictive engine dan LuckPerms inheritance hierarchy.",
        ],
      },
      {
        role: "Autonomous AI & Backend Developer",
        organization: "Dual-Core Bot Infrastructure (ZoraMD & Luluu AI)",
        period: "2024 — Sekarang",
        location: "Production Linux Container",
        highlights: [
          "Membangun gateway router multi-provider LLM (OpenAI, Gemini, Groq, 9Router) dengan rotasi API key dan failover otomatis < 250ms.",
          "Mengembangkan supervisi bot ganda (Telegram grammY worker & WhatsApp Baileys socket) dalam satu runtime terpadu dengan fail-safe autorestart.",
          "Mengelola SQLite enterprise storage dalam WAL mode untuk context memory dan percakapan pengguna.",
        ],
      },
      {
        role: "Network & Security Administrator (Lab)",
        organization: "TKJ Network Systems Lab",
        period: "2022 — Sekarang",
        location: "Jakarta, Indonesia",
        highlights: [
          "Mendeploy jaringan privat terenkripsi WireGuard kernel module dan mesh overlay network Tailscale.",
          "Membangun Unbound root recursive DNS resolver dengan protokol DNS-over-HTTPS (DoH) untuk privasi maksimal.",
          "Mengonfigurasi stateful packet firewall iptables/UFW, fail2ban, dan reverse proxy Nginx/Caddy.",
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
          "Kluster game server skala besar dengan tuning memori JVM teroptimasi, pipeline One-Block 12 epoch, dan ekonomi terpusat Vault.",
        metrics: "20.00 TPS konstan, GC pause < 8.5ms, zero data corruption",
      },
      {
        title: "Multi-Provider LLM Gateway & Autonomous Supervisor",
        role: "Backend Engineer",
        period: "2024",
        stack: ["Node.js 22", "TypeScript", "Python", "Docker", "SQLite WAL"],
        summary:
          "Sistem router cerdas yang mengabstraksi berbagai model AI dengan failover otomatis, streaming latency scoring, dan daemon supervisor.",
        metrics: "< 250ms failover switch, 99.98% availability",
      },
      {
        title: "Zero-Trust WireGuard Mesh & DoH Privacy Shield",
        role: "Network Engineer",
        period: "2024 - 2025",
        stack: ["WireGuard Kernel", "Unbound DoH", "Pi-hole", "Linux Networking"],
        summary:
          "Infrastruktur jaringan privat terenkripsi menghubungkan multi-node VPS dan workstation pengembang tanpa port publik terbuka.",
        metrics: "ChaCha20-Poly1305 encryption, 450,000+ domain sinkholed",
      },
      {
        title: "Quantitative SMC Financial Telemetry Engine",
        role: "Quantitative Researcher",
        period: "2025 - 2026",
        stack: ["Python", "TradingView Hooks", "SQLite Ledger", "Orderflow Delta"],
        summary:
          "Mesin analisis likuiditas pasar institusional berbasis Smart Money Concepts (SMC) untuk XAUUSD dan aset kripto dengan risk engine terintegrasi.",
        metrics: "Minimum 1:2.5 RR strictly enforced, 0.5% max risk per trade",
      },
    ],
    certifications: [
      {
        name: "MikroTik Certified Network Associate (MTCNA Curriculum)",
        issuer: "MikroTik Academy / Lab SMK TKJ",
        year: "2023",
        status: "Verified Laboratory Competency",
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
    "Saya adalah pembangun sistem multidisiplin yang memandang rekayasa perangkat lunak dan infrastruktur jaringan sebagai satu kesatuan arsitektur yang tidak dapat dipisahkan.",
    "Berasal dari fondasi Teknik Komputer dan Jaringan (TKJ), saya menguasai routing paket tingkat kernel, konfigurasi tunnel terenkripsi WireGuard, isolasi DNS resolver, dan hardening Linux server.",
    "Di ranah komputasi aplikasi, saya menulis kode berkecepatan tinggi dengan JavaScript, Node.js, Rust, Java, dan Python, merancang API asinkron serta agen otonom AI dengan pipeline terstruktur.",
    "Dalam ekosistem game server, saya mengoperasikan infrastruktur Minecraft skala produksi dengan penalaan JVM Aikar flags, arsitektur database terdistribusi, dan stabilitas 20.0 TPS konstan.",
    "Setiap baris kode, topologi jaringan, dan alokasi portofolio pasar finansial didasarkan pada presisi matematika, efisiensi eksekusi, dan toleransi nol terhadap kegagalan sistem.",
  ],

  marqueeItems: [
    "TKJ NETWORK ARCHITECTURE",
    "LINUX KERNEL ROUTING",
    "WIREGUARD VPN MESH",
    "UNBOUND DOH RESOLVER",
    "MINECRAFT 20.0 TPS ENGINE",
    "PURPUR / PAPER / FOLIA",
    "JVM AIKAR TUNING",
    "RUST CONCURRENT SYSTEMS",
    "NODE.JS ASYNC RUNTIMES",
    "AUTONOMOUS LLM AGENTS",
    "QUANTITATIVE MARKET FLOW",
    "ZERO LATENCY TOLERANCE",
  ],

  timeline: [
    {
      id: "tkj-networking-genesis",
      year: "2022",
      period: "Q1 - Q4 2022",
      epoch: "EPOCH 01 // GENESIS",
      title: "TKJ Network Infrastructure & Linux Kernel Foundation",
      subtitle: "Low-level packet routing, physical lab topologies & headless Linux servers",
      category: "Networking & Kernel",
      description:
        "Memulai eksplorasi intensif di jurusan Teknik Komputer dan Jaringan (TKJ). Menguasai penyusunan kabel terstruktur (Cat6 UTP/STP), konfigurasi router MikroTik RouterOS & switch Cisco, hingga instalasi server bare-metal Linux Ubuntu/Debian.",
      achievements: [
        "Merancang topologi VLAN multi-segmen dan static/dynamic routing OSPF pada switch Cisco & MikroTik.",
        "Implementasi stateful firewall iptables dengan kebijakan default DROP untuk keamanan server.",
        "Hardening protokol SSH dengan isolasi autentikasi kunci Ed25519 dan port knock mechanism.",
        "Memahami arsitektur protokol TCP/IP, model OSI 7-layer, dan penganalisis paket Wireshark.",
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
      title: "High-Concurrency Game Server Architecture (Minecraft 20 TPS)",
      subtitle: "JVM garbage collection tuning, multi-threaded forks & distributed persistence",
      category: "Game Server Architecture",
      description:
        "Melakukan rekayasa infrastruktur server Minecraft berkapasitas besar. Mengatasi bottleneck single-threaded game loop Java melalui fork modern (Paper, Purpur, Folia), tuning JVM Aikar Flags, dan integrasi database terdistribusi MariaDB & Redis.",
      achievements: [
        "Mempertahankan stabilitas 20.0 TPS konstan dengan MSPT di bawah 15ms pada server padat pemain.",
        "Konfigurasi penuh puluhan plugin inti (LuckPerms permission matrix, Vault, WorldGuard, GrimAC).",
        "Penyusunan alur progresi 12 fase One-Block dan arsitektur ekonomi anti-inflasi terpusat.",
        "Otomatisasi snapshot backup off-site terjadwal menggunakan custom systemd units dan rclone.",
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
      title: "Distributed AI Multi-Model Routers & Autonomous Bot Supervisors",
      subtitle: "Low-latency API gateways, key rotation failovers & multi-platform daemons",
      category: "AI & Autonomous Systems",
      description:
        "Membangun infrastruktur asisten AI otonom dan router multi-provider terintegrasi. Menghubungkan berbagai penyedia LLM (OpenAI, Gemini, Groq, 9Router) dengan rotasi kuota otomatis serta mengawasi siklus hidup bot perpesanan multi-platform.",
      achievements: [
        "Merancang router proksi cerdas dengan failover berjenjang otomatis berlatensi di bawah 250ms.",
        "Mengembangkan bot supervisor ganda (grammY Telegram worker & Baileys WhatsApp worker) dalam satu runtime terpadu.",
        "Implementasi restart backoff independen untuk menjaga ketersediaan layanan 24/7.",
        "Isolasi konteks memori terenkripsi dan pipeline eksekusi tool-calling otonom.",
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
      title: "Quantitative SMC Market Telemetry & Zero-Trust Mesh Networking",
      subtitle: "Institutional liquidity mapping, cryptographic tunnels & full-stack synthesis",
      category: "Quant Finance & Mesh",
      description:
        "Sintesis menyeluruh antara telemetri finansial kuantitatif dan jaringan privat zero-trust. Menerapkan model Smart Money Concepts (SMC) untuk XAUUSD dan aset kripto, serta membangun infrastruktur VPN mesh WireGuard dan Unbound DoH resolver.",
      achievements: [
        "Peta likuiditas sesi pasar London & New York dengan aturan invalidasi risiko ketat (RR minimal 1:2.5).",
        "Pemantauan siklus aset digital berbasis metrik on-chain, exchange netflow, dan funding rate delta.",
        "Deployment jaringan mesh WireGuard berbasis modul kernel untuk koneksi antar-node server privat berkecepatan gigabit.",
        "Pembangunan custom DNS resolver recursive Unbound dengan enkripsi DNS-over-HTTPS (DoH).",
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
      spec: "ECMA-262 / Modern Reactive UI & WebGL Shaders",
      color: "#f59e0b",
      details: [
        "Manipulasi Canvas 2D dan WebGL tingkat lanjut untuk rendering partikel serta inverse kinematics.",
        "Arsitektur state terdistribusi, event-driven pattern, dan optimasi siklus re-render.",
        "Implementasi micro-interactions presisi menggunakan GSAP Timeline dan Lenis inertial scroll.",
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
      spec: "V8 Engine / Asynchronous I/O Microservices",
      color: "#10b981",
      details: [
        "Pengembangan service backend non-blocking untuk API gateway berlatensi rendah.",
        "Sistem pipeline WebSocket dua arah untuk telemetri live dan sinkronisasi bot multi-platform.",
        "Integrasi connection pooling untuk PostgreSQL, SQLite, dan Redis caching layer.",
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
      spec: "Zero-Cost Abstractions / Memory Safety Systems",
      color: "#e4e4e7",
      details: [
        "Pembuatan utilitas CLI performa tinggi tanpa garbage collection overhead.",
        "Pemrosesan aliran data konkurensi tinggi dengan jaminan bebas race condition.",
        "Eksplorasi modul sistem jaringan tingkat rendah dan parsing biner kecepatan tinggi.",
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
        "Pengembangan dan kustomisasi plugin Minecraft berbasis Spigot/Paper/Purpur API.",
        "Analisis profiling memori menggunakan Spark profiler dan heap dump inspection.",
        "Penalaan garbage collection tingkat lanjut (G1GC, ZGC, GraalVM CE, Aikar Flags).",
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
        "Orkestrasi multi-model AI (OpenRouter, Gemini, Groq) dengan failover otomatis.",
        "Sistem otomasi scraping data dinamis, pembersihan dataset, dan ETL pipelines.",
        "Backtesting strategi kuantitatif pasar finansial berbasis orderflow dan SMC logic.",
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
      subtitle: "Production Minecraft Full-Config & 20.0 TPS Optimization",
      overview:
        "Merancang, mengonfigurasi penuh, dan memelihara server Minecraft berkapasitas tinggi dengan stabilitas 20.0 TPS konstan, proteksi komprehensif, dan ekosistem ekonomi seimbang.",
      subfields: [
        {
          title: "SMP (Survival Multiplayer) High-End",
          description:
            "Sistem server survival modern dengan proteksi wilayah multi-layer, jobs/skills progression, pasar pemain dinamis, dan jembatan chat Discord dua arah.",
          features: [
            "Integrasi Towny / Lands untuk klaim territory bebas konflik.",
            "Dynamic balanced economy dengan sistem bank terpusat dan pajak inflasi terkontrol.",
            "DiscordSRV synchronizer dengan role verification dan audit log komando console.",
            "Grim AntiCheat dengan verifikasi prediksi paket pergerakan client-side.",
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
            "Arsitektur server vanilla tanpa mod yang dituning khusus untuk menampung pemain padat tanpa menurunkan tick-rate gameplay mekanis redstone.",
          features: [
            "Penalaan Entity Activation Range dan despawn radius dinamis.",
            "Asynchronous chunk loading dan off-thread saving pipeline.",
            "Optimasi Aikar JVM garbage collection flags untuk memangkas stop-the-world pause.",
            "Spark telemetry audit berkala untuk melacak per-tick millisecond latency.",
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
            "Mode permainan progresif dengan blok bertahap yang berevolusi berdasarkan fase penambangan, generator pulau otomatis, minion mekanis, dan custom crates.",
          features: [
            "Fase progresi blok presisi (10+ level generasi material unik).",
            "Sistem DeluxeMenus interaktif dengan validasi permission dan currency.",
            "Custom crate animations dengan probabilitas loot berbasis pseudorandom.",
            "Sinkronisasi ranking pulau real-time ke database terdistribusi.",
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
        "Membangun infrastruktur asisten cerdas, router multi-model dengan sistem failover otomatis, dan pipeline otomasi terdistribusi untuk operasional tanpa jeda.",
      subfields: [
        {
          title: "Multi-Provider LLM Router & Gateway",
          description:
            "Arsitektur router proksi yang menghubungkan OpenAI, Google Gemini, Groq, OpenRouter, dan 9Router dengan rotasi API key dinamis dan penanganan quota error.",
          features: [
            "Health-check otomatis per endpoint dengan latency scoring.",
            "Fallback berjenjang: saat provider utama rate-limited, request otomatis dialihkan dalam < 200ms.",
            "Token usage analytics dan streaming token parser untuk respons real-time.",
            "Enkripsi credential lokal menggunakan environment isolation.",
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
            "Agen otonom dan bot pengawas yang mengotomasi tugas-tugas administratif, pemantauan log server, dan interaksi pengguna via platform pesan instan.",
          features: [
            "Supervisi bot ganda (Telegram grammY worker & WhatsApp Baileys worker) dalam satu runtime terpadu.",
            "Independent backoff restart mechanism untuk menjaga uptime 24/7.",
            "Structured tool-calling pipeline dengan eksekusi aman dan verifikasi hasil.",
            "Vault terenkripsi untuk media dan token otentikasi.",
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
      subtitle: "TKJ Core: WireGuard VPN, DoH DNS & Linux Server Hardening",
      overview:
        "Keahlian inti dari kejuruan Teknik Komputer dan Jaringan (TKJ) dalam mengonfigurasi jaringan privat terenkripsi, resolusi DNS independen, dan hardening server Linux produksi.",
      subfields: [
        {
          title: "VPN Mesh & Zero-Trust Tunneling",
          description:
            "Implementasi jaringan privat terisolasi untuk menghubungkan node server, mesin pengembang, dan infrastruktur remote tanpa mengekspos port publik secara sembarangan.",
          features: [
            "Deploy WireGuard VPN berbasis kernel space untuk performa throughput mendekati gigabit.",
            "Konfigurasi Tailscale / ZeroTier mesh overlay network untuk akses remote peer-to-peer terenkripsi.",
            "Routing split-tunneling untuk memisahkan lalu lintas kontrol dan data berkapasitas besar.",
            "Rotasi kunci kriptografi publik-privat secara berkala.",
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
            "Pengelolaan sistem resolusi domain tingkat tinggi dengan perlindungan privasi, enkripsi query, dan eliminasi pelacak berbahaya di tingkat gateway.",
          features: [
            "Deployment Unbound root recursive resolver untuk bypass total dari DNS ISP.",
            "Implementasi DNS-over-HTTPS (DoH) dan DNS-over-TLS (DoT) dengan sertifikat TLS valid.",
            "Sinkhole terpusat berbasis Pi-hole dan AdGuard Home untuk memblokir domain telemetri berbahaya.",
            "Cloudflare edge proxy integration dengan custom cache rules dan firewalls.",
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
            "Konfigurasi lingkungan VPS Ubuntu/Debian produksi dengan kebijakan keamanan ketat, minim surface area serangan, dan pemantauan metrik sistem konstan.",
          features: [
            "Konfigurasi UFW dan iptables stateful packet inspection dengan drop default.",
            "Reverse proxy Caddy dan Nginx dengan HTTP/2 & HTTP/3 (QUIC) serta otomatisasi Let's Encrypt TLS.",
            "Isolasi container via Docker rootless dan monitoring performa proses.",
            "Audit fail2ban untuk mitigasi brute force attack pada SSH port kustom.",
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
        "Pendekatan kuantitatif dan berbasis aturan disiplin dalam membedah pergerakan harga pasar finansial global dengan fokus pada likuiditas kelembagaan dan manajemen risiko asimetris.",
      subfields: [
        {
          title: "Forex & Commodity (XAUUSD / Gold)",
          description:
            "Analisis struktur pasar mata uang utama (EURUSD, GBPUSD) dan komoditas emas (XAUUSD) dengan membedah rotasi likuiditas sesi London dan New York.",
          features: [
            "Peta likuiditas sesi London Open (07:00-10:00 UTC) dan New York Open (12:00-15:00 UTC).",
            "Identifikasi institutional liquidity sweep pada Asian Session highs & lows.",
            "Analisis dampak data makroekonomi AS (CPI, Non-Farm Payrolls, suku bunga Federal Reserve).",
            "Manajemen risiko asimetris dengan rasio Risk-to-Reward minimal 1:2.5 hingga 1:4.",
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
            "Pemantauan siklus pasar aset digital melalui metrik on-chain, pergerakan cadangan bursa, dan orderbook footprint untuk mengidentifikasi akumulasi institusional.",
          features: [
            "Analisis siklus 4 tahunan Bitcoin (Halving epochs, Stock-to-Flow dynamics).",
            "Pelacakan arus masuk/keluar stablecoin (USDT/USDC) di bursa spot dan derivatif.",
            "Orderflow delta dan funding rate telemetry untuk mengukur sentimen pasar overleveraged.",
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
            "Protokol disiplin matematis yang mengatur setiap keputusan pasar untuk melindungi modal dan memastikan pertumbuhan kurva ekuitas yang stabil.",
          features: [
            "Batas risiko per transaksi maksimal 0.5% - 1.0% dari total ekuitas portofolio.",
            "Penetapan titik invalidasi struktur sebelum membuka posisi.",
            "Pencatatan jurnal berbasis data dengan parameter win-rate, profit factor, dan max drawdown.",
            "Webhook alert otomatis terhubung ke Telegram untuk notifikasi level krusial.",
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
      category: "Academic & Professional Track",
      items: [
        { key: "Student Status", value: "Class of 2025 / Grade 12" },
        { key: "Specialization", value: "Teknik Komputer dan Jaringan (TKJ)" },
        { key: "Focus Areas", value: "Routing, System Hardening, Backend Architecture, AI" },
        { key: "Engineering Ethos", value: "Reliability over novelty, zero latency tolerance" },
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
