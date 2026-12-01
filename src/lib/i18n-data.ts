import { PortfolioData } from "./portfolio-data";
import type { Locale } from "./i18n";
import { TRANSLATED_DOMAINS, TRANSLATED_TECHS } from "./i18n-domains";

type LocalizedPortfolioOverlay = Partial<Omit<PortfolioData, "identity" | "cv">> & {
  identity?: Partial<Omit<PortfolioData["identity"], "education">> & {
    education?: Partial<PortfolioData["identity"]["education"]>;
  };
  cv?: Partial<Omit<PortfolioData["cv"], "personal">> & {
    personal?: Partial<PortfolioData["cv"]["personal"]>;
  };
};

const TRANSLATED_DATA: Record<Exclude<Locale, "id">, LocalizedPortfolioOverlay> = {
  en: {
    identity: {
      role: "Multidisciplinary Systems Builder & Network Engineer",
      education: {
        status: "Grade 12 Senior Vocational High School (SMK)",
        major: "Computer & Network Engineering (TKJ)",
        track: "Network Architecture, Linux Hardening & Full-Stack Engineering",
      },
      location: "Jakarta, Indonesia (UTC+7)",
      positioningStatement:
        "Bridging low-level TKJ networking, fast full-stack engineering, autonomous LLM routing, rock-solid 20.0 TPS Minecraft server clusters, and math-driven quantitative market telemetry.",
    },
    highlightKeywords: [
      "Computer & Network Engineering (TKJ)",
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
      "zero latency",
      "zero tolerance",
    ],
    chapters: {
      arsenal: {
        number: "01",
        tag: "CORE_ARSENAL",
        titleLeft: "SYSTEM",
        titleRight: "RUNTIMES",
        subtitle: "Low-level system runtimes, reactive frontends & dialed-in JVM stacks",
        kanji: "基盤兵装 // 実行系",
      },
      domains: {
        number: "02",
        tag: "SPECIALIZED_DOMAINS",
        titleLeft: "ENGINEERING",
        titleRight: "PILLARS",
        subtitle: "Four battle-tested engineering pillars shipped in production",
        kanji: "四柱領域 // 実装解析",
      },
      timeline: {
        number: "03",
        tag: "CHRONOLOGY_LAB",
        titleLeft: "ARCHITECTURAL",
        titleRight: "TIMELINE",
        subtitle: "From cabling vocational network labs to production clusters & quant research",
        kanji: "開発履歴 // 実験室",
      },
      cv: {
        number: "04",
        tag: "CURRICULUM_VITAE",
        titleLeft: "VERIFIED",
        titleRight: "CREDENTIALS",
        subtitle: "Interactive resume with instant template switching & A4 PDF export",
        kanji: "経歴証明 // 公式履歴",
      },
      specs: {
        number: "05",
        tag: "TELEMETRY_SHEET",
        titleLeft: "SYSTEM",
        titleRight: "TELEMETRY",
        subtitle: "Hardware specs, routing protocols & security baseline",
        kanji: "仕様諸元 // 遠隔計測",
      },
    },
    manifestoParagraphs: [
      "I build software systems and network infrastructure as one tightly coupled craft—from Linux kernels and WireGuard VPNs to Unbound DoH resolvers.",
      "Up the stack, I ship fast code in JavaScript, Node.js, Rust, Java, and Python for async APIs, AI agents, and locked 20.0 TPS Minecraft clusters.",
      "Every line of code, network route, and market trade runs on clean math and zero tolerance for sluggish systems.",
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
    cv: {
      personal: {
        title: "Systems Builder & Network Engineer (SMK TKJ)",
        summary:
          "Grade 12 Computer & Network Engineering (TKJ) student with hands-on production experience in high-concurrency server architecture, Linux kernel hardening, locked 20.0 TPS Minecraft clusters, autonomous multi-LLM routers, and rule-based quantitative market telemetry.",
      },
      education: [
        {
          institution: "SMK Al-Hadiid 01 Cileungsi (Computer & Network Engineering)",
          degree: "Vocational High School — TKJ Major",
          period: "2023 — Present (Grade 12)",
          status: "Active / Senior Year",
          details: [
            "Core focus: Network Infrastructure Administration, Static & Dynamic Routing, Linux Servers.",
            "Hands-on labs: MikroTik RouterOS, Cisco Switching, Ubuntu/Debian VPS Hardening.",
            "Academic track: Consistently top-ranked across network design and systems programming modules.",
          ],
        },
      ],
      experience: [
        {
          role: "Lead Systems Architect & Server Engineer",
          organization: "Minecraft Scaled Production Clusters",
          period: "2023 — Present",
          location: "Remote / VPS Infrastructure",
          highlights: [
            "Architected and maintained SMP, Vanilla, and One-Block Minecraft servers locked at 20.0 TPS without MSPT spikes.",
            "Tuned JVM Aikar Flags (12GB G1GC), async chunk loading, and redstone lag mitigation via Alternate Current.",
            "Integrated MariaDB pools and Redis for real-time cross-server inventory and permission sync.",
            "Deployed strict anti-cheat & security layers using GrimAC packet prediction and LuckPerms hierarchies.",
          ],
        },
        {
          role: "Autonomous AI & Backend Developer",
          organization: "Dual-Core Bot Infrastructure (ZoraMD & Luluu AI)",
          period: "2024 — Present",
          location: "Production Linux Container",
          highlights: [
            "Built a multi-provider LLM proxy router (OpenAI, Gemini, Groq, 9Router) with automatic key rotation and < 250ms failover.",
            "Engineered a dual-bot supervisor (Telegram grammY & WhatsApp Baileys) in a unified runtime with crash-proof auto-restart.",
            "Managed SQLite WAL mode storage for fast conversational memory and context retrieval.",
          ],
        },
        {
          role: "Network & Security Administrator (Lab)",
          organization: "TKJ Network Systems Lab",
          period: "2022 — Present",
          location: "Jakarta, Indonesia",
          highlights: [
            "Deployed kernel-space encrypted WireGuard VPN meshes and Tailscale remote overlay networks.",
            "Built an Unbound root recursive DNS resolver with DNS-over-HTTPS (DoH) for zero-leak privacy.",
            "Configured stateful iptables/UFW firewalls, fail2ban, and Nginx/Caddy reverse proxies.",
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
            "Large-scale game server cluster featuring dialed-in JVM memory tuning, a 12-phase One-Block pipeline, and Vault-backed economy.",
          metrics: "20.00 TPS locked, GC pause < 8.5ms, zero data loss",
        },
        {
          title: "Multi-Provider LLM Gateway & Autonomous Supervisor",
          role: "Backend Engineer",
          period: "2024",
          stack: ["Node.js 22", "TypeScript", "Python", "Docker", "SQLite WAL"],
          summary:
            "Smart proxy router abstracting multiple AI models with automated failover, latency scoring, and 24/7 daemon supervision.",
          metrics: "< 250ms failover switch, 99.98% availability",
        },
        {
          title: "Zero-Trust WireGuard Mesh & DoH Privacy Shield",
          role: "Network Engineer",
          period: "2024 - 2025",
          stack: ["WireGuard Kernel", "Unbound DoH", "Pi-hole", "Linux Networking"],
          summary:
            "Encrypted private network connecting multi-node VPS boxes and dev machines without exposing admin ports.",
          metrics: "ChaCha20-Poly1305 encryption, 450,000+ trackers blocked",
        },
        {
          title: "Quantitative SMC Financial Telemetry Engine",
          role: "Quantitative Researcher",
          period: "2025 - 2026",
          stack: ["Python", "TradingView Hooks", "SQLite Ledger", "Orderflow Delta"],
          summary:
            "Institutional liquidity analysis engine built around Smart Money Concepts (SMC) for XAUUSD and crypto with hard risk limits.",
          metrics: "1:2.5 minimum RR strictly enforced, 0.5% max risk per trade",
        },
      ],
      certifications: [
        {
          name: "MikroTik Certified Network Associate (MTCNA Curriculum)",
          issuer: "MikroTik Academy / TKJ Lab",
          year: "2023",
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
      ],
    },
    timeline: [
      {
        id: "tkj-networking-genesis",
        year: "2022",
        period: "Q1 - Q4 2022",
        epoch: "EPOCH 01 // GENESIS",
        title: "TKJ Network Infrastructure & Linux Kernel Foundation",
        subtitle: "Packet routing, physical lab topologies & headless Linux servers",
        category: "Networking & Kernel",
        description:
          "Kicked off deep hands-on work in Computer & Network Engineering (TKJ)—from crimping Cat6 cabling to configuring MikroTik RouterOS, Cisco switches, and headless Ubuntu/Debian servers.",
        achievements: [
          "Designed multi-segment VLAN topologies and static/OSPF dynamic routing on Cisco & MikroTik.",
          "Locked down servers with stateful iptables firewalls using a strict default DROP policy.",
          "Hardened SSH access with Ed25519 key authentication and brute-force protection.",
          "Analyzed TCP/IP traffic, OSI 7-layer frames, and live packet captures in Wireshark.",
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
        title: "High-Concurrency Game Server Architecture (20 TPS)",
        subtitle: "JVM GC tuning, multi-threaded forks & distributed persistence",
        category: "Game Server Architecture",
        description:
          "Engineered scalable Minecraft infrastructure, solving single-threaded Java bottlenecks using Paper, Purpur, and Folia forks, Aikar JVM flags, and distributed MariaDB + Redis persistence.",
        achievements: [
          "Held a rock-solid 20.0 TPS with MSPT under 15ms during peak player concurrency.",
          "Configured core plugin stacks end-to-end (LuckPerms, Vault, WorldGuard, GrimAC).",
          "Built a 12-phase One-Block progression loop and inflation-controlled economy.",
          "Automated scheduled off-site backups via systemd units and rclone.",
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
        title: "Distributed AI Routers & Autonomous Bot Supervisors",
        subtitle: "Low-latency API gateways, key rotation failovers & multi-platform daemons",
        category: "AI & Autonomous Systems",
        description:
          "Built a unified AI routing layer combining OpenAI, Gemini, Groq, and 9Router with automatic quota failover alongside 24/7 Telegram and WhatsApp bot workers.",
        achievements: [
          "Shipped a multi-tier proxy router with sub-250ms automatic failover on rate limits.",
          "Ran dual-bot workers (Telegram grammY & WhatsApp Baileys) in one supervised runtime.",
          "Implemented exponential backoff auto-restart for 24/7 availability.",
          "Isolated conversation memory in SQLite WAL with structured tool-calling.",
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
        subtitle: "Institutional liquidity mapping, encrypted tunnels & full-stack synthesis",
        category: "Quant Finance & Mesh",
        description:
          "Combined quantitative financial telemetry with zero-trust networking—applying Smart Money Concepts (SMC) to XAUUSD and crypto while operating WireGuard kernel meshes and Unbound DoH resolvers.",
        achievements: [
          "Mapped London & New York session liquidity with a strict 1:2.5 minimum Risk-to-Reward rule.",
          "Tracked crypto market cycles using on-chain netflows, open interest, and funding rates.",
          "Deployed kernel-level WireGuard mesh tunnels for gigabit inter-node connectivity.",
          "Built a private Unbound recursive DNS resolver over DNS-over-HTTPS (DoH).",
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
          "Advanced Canvas 2D and WebGL programming for particle clouds and inverse kinematics.",
          "Clean state architecture, event-driven patterns, and 60fps render tuning.",
          "Smooth micro-interactions powered by GSAP Timeline and Lenis scroll.",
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
          "Non-blocking backend services for low-latency API gateways.",
          "Bi-directional WebSocket pipelines for live telemetry and bot orchestration.",
          "Connection pooling across PostgreSQL, SQLite WAL, and Redis caches.",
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
          "Fast CLI binaries with zero garbage collection overhead.",
          "Race-free concurrent data processing guaranteed by the borrow checker.",
          "Low-level network utilities and high-speed binary parsing.",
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
          "Custom Minecraft plugin engineering on Spigot, Paper, and Purpur APIs.",
          "Memory & tick bottleneck profiling with Spark and heap dump inspection.",
          "Advanced GC tuning across G1GC, ZGC, GraalVM CE, and Aikar Flags.",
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
          "Multi-model AI orchestration (OpenRouter, Gemini, Groq) with automatic failover.",
          "Automated scraping, dataset cleanup, and ETL telemetry pipelines.",
          "Quantitative strategy backtesting built around orderflow & SMC logic.",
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
          "Designing, configuring, and operating high-capacity Minecraft clusters locked at 20.0 TPS with layered anti-cheat protection and balanced economies.",
        subfields: [
          {
            title: "High-End SMP (Survival Multiplayer)",
            description:
              "Modern survival clusters featuring conflict-free land claims, jobs progression, player markets, and two-way Discord chat sync.",
            features: [
              "Towny / Lands integration for clean player territory management.",
              "Balanced dynamic economy backed by centralized banking and inflation sinks.",
              "Real-time DiscordSRV sync with role verification and console audit logs.",
              "Grim AntiCheat packet simulation stopping cheaters with zero false positives.",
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
              "Mod-free vanilla servers tuned to handle dense player counts without breaking redstone timing.",
            features: [
              "Precision Entity Activation Range and dynamic mob despawn radii.",
              "Async chunk loading and off-thread world saving pipelines.",
              "JVM Aikar Flags keeping Garbage Collection pauses below 8.5ms.",
              "Regular Spark profiler audits tracking per-tick millisecond latency.",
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
              "Progressive gameplay where a single block evolves through mining tiers with auto islands, minions, and custom crates.",
            features: [
              "12 structured progression epochs with unique loot and mob tables.",
              "Interactive DeluxeMenus GUIs with real-time permission and balance checks.",
              "Custom crate animations backed by fair pseudorandom loot tables.",
              "Live island leaderboard sync to distributed databases.",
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
          "Building smart assistant infrastructure, multi-model proxy routers with automatic failover, and 24/7 background automation pipelines.",
        subfields: [
          {
            title: "Multi-Provider LLM Router & Gateway",
            description:
              "Proxy router unifying OpenAI, Gemini, Groq, OpenRouter, and 9Router with automatic API key rotation.",
            features: [
              "Automated endpoint health-checks and latency scoring.",
              "Cascading failover switching traffic in < 250ms when rate-limited.",
              "Token usage tracking and fast SSE streaming response parsing.",
              "Strict credential isolation across environment boundaries.",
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
              "Autonomous agents and supervisor bots automating server monitoring, admin ops, and Telegram/WhatsApp messaging.",
            features: [
              "Dual-bot supervisor (Telegram grammY & WhatsApp Baileys) in one runtime.",
              "Independent backoff auto-restart maintaining 24/7 availability.",
              "Structured tool-calling pipelines with verified command execution.",
              "Encrypted context & token persistence in SQLite WAL mode.",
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
          "Core Computer & Network Engineering (TKJ) craft: encrypted private mesh networks, zero-leak DNS resolution, and hardened Linux production servers.",
        subfields: [
          {
            title: "VPN Mesh & Zero-Trust Tunneling",
            description:
              "Isolated private networking linking servers and dev laptops without exposing admin ports to the public internet.",
            features: [
              "Kernel-space WireGuard VPN deployments delivering near-gigabit throughput.",
              "Tailscale / ZeroTier mesh overlays for encrypted peer-to-peer access.",
              "Split-tunnel routing separating control-plane and bulk data traffic.",
              "Periodic public-private cryptographic key rotation.",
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
              "Self-hosted encrypted DNS resolution blocking trackers and malware at the network gateway.",
            features: [
              "Unbound root recursive resolver bypassing ISP DNS completely.",
              "DNS-over-HTTPS (DoH) and DNS-over-TLS (DoT) with valid TLS certificates.",
              "Centralized sinkhole filtering via Pi-hole and AdGuard Home.",
              "Cloudflare edge proxy, tunnels, and custom firewall policies.",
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
              "Production Ubuntu/Debian VPS setups built for minimal attack surface and steady observability.",
            features: [
              "Strict iptables / UFW stateful firewalls with default DROP policy.",
              "Nginx & Caddy reverse proxies with automated Let's Encrypt TLS & HTTP/2.",
              "Rootless Docker sandboxing and PM2/systemd process supervision.",
              "Fail2ban + Ed25519 SSH key enforcement against brute-force scans.",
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
          "Rule-based quantitative approach to reading global markets—focused on institutional liquidity sweeps and strict asymmetric risk management.",
        subfields: [
          {
            title: "Forex & Commodity (XAUUSD / Gold)",
            description:
              "Market structure analysis on major FX pairs (EURUSD, GBPUSD) and Gold (XAUUSD) across London & New York liquidity sessions.",
            features: [
              "London Open (07:00-10:00 UTC) and NY Open (12:00-15:00 UTC) liquidity mapping.",
              "Spotting institutional sweeps above Asian highs or below Asian lows.",
              "Macro event awareness around US CPI, Non-Farm Payrolls, and FOMC.",
              "Strictly asymmetric setups enforcing 1:2.5 to 1:4 Risk-to-Reward.",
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
              "Tracking digital asset cycles through on-chain flows, exchange reserves, and orderbook footprints.",
            features: [
              "4-year Bitcoin Halving cycle and global liquidity rotation analysis.",
              "Monitoring spot & derivatives stablecoin (USDT/USDC) exchange netflows.",
              "Reading orderflow delta and funding rates to avoid crowded leverage.",
              "Long-term accumulation mapping via volume profile.",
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
              "Mathematical risk guardrails protecting capital and keeping equity curves steady.",
            features: [
              "Hard 0.5% - 1.0% max capital risk cap per trade.",
              "Clear structural invalidation / hard Stop Loss defined before entry.",
              "Data-driven journaling tracking win-rate, profit factor, and max drawdown.",
              "Automated TradingView webhooks pushing key level alerts to Telegram.",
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
          { key: "Specialization", value: "Computer & Network Engineering (TKJ)" },
          { key: "Focus Areas", value: "Routing, Linux Hardening, Backend, AI" },
          { key: "Engineering Ethos", value: "Reliability first, zero-latency tolerance" },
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
  },

  de: {
    identity: {
      role: "Multidisziplinärer Systems Builder & Netzwerktechniker",
      education: {
        status: "12. Klasse Berufsfachschule (SMK)",
        major: "Computer- und Netzwerktechnik (TKJ)",
        track: "Netzwerkarchitektur, Linux-Hardening & Full-Stack-Entwicklung",
      },
      location: "Jakarta, Indonesien (UTC+7)",
      positioningStatement:
        "Verbindung von Low-Level-Netzwerktechnik (TKJ), reaktiver Softwareentwicklung, autonomen LLM-Routern, 20,0-TPS-Minecraft-Clustern und quantitativer Markttelemetrie.",
    },
    chapters: {
      arsenal: {
        number: "01",
        tag: "CORE_ARSENAL",
        titleLeft: "SYSTEM",
        titleRight: "RUNTIMES",
        subtitle: "Systemnahe Runtimes, reaktive Frontends & optimierte JVM-Stacks",
        kanji: "基盤兵装 // 実行系",
      },
      domains: {
        number: "02",
        tag: "SPECIALIZED_DOMAINS",
        titleLeft: "ENGINEERING",
        titleRight: "PILLARS",
        subtitle: "Vier bewährte Engineering-Bereiche im Produktivbetrieb",
        kanji: "四柱領域 // 実装解析",
      },
      timeline: {
        number: "03",
        tag: "CHRONOLOGY_LAB",
        titleLeft: "ARCHITECTURAL",
        titleRight: "TIMELINE",
        subtitle: "Vom TKJ-Netzwerklabor bis zu Produktivclustern & Quant-Analyse",
        kanji: "開発履歴 // 実験室",
      },
      cv: {
        number: "04",
        tag: "CURRICULUM_VITAE",
        titleLeft: "VERIFIED",
        titleRight: "CREDENTIALS",
        subtitle: "Interaktiver Lebenslauf mit Vorlagenwechsel & A4-PDF-Export",
        kanji: "経歴証明 // 公式履歴",
      },
      specs: {
        number: "05",
        tag: "TELEMETRY_SHEET",
        titleLeft: "SYSTEM",
        titleRight: "TELEMETRY",
        subtitle: "Hardware-Daten, Routing-Protokolle & Sicherheitsbasis",
        kanji: "仕様諸元 // 遠隔計測",
      },
    },
    manifestoParagraphs: [
      "Ich baue Softwaresysteme und Netzwerkinfrastruktur als eine Einheit – vom Linux-Kernel über WireGuard-VPN bis zum Unbound-DoH-Resolver.",
      "Auf Anwendungsebene schreibe ich schnellen Code in JavaScript, Node.js, Rust, Java und Python für APIs, KI-Agenten und 20,0-TPS-Minecraft-Cluster.",
      "Jede Codezeile, Route und Marktentscheidung basiert auf klarer Mathematik und Null-Toleranz für Latenz.",
    ],
    cv: {
      personal: {
        title: "Systems Builder & Netzwerktechniker (SMK TKJ)",
        summary:
          "Schüler der 12. Klasse im Fachbereich Computer- und Netzwerktechnik (TKJ) mit nachgewiesener Praxis in skalierbarer Serverarchitektur, Linux-Hardening, stabilen 20,0-TPS-Minecraft-Clustern, autonomen LLM-Routern und quantitativer Marktanalyse.",
      },
    },
    timeline: [
      {
        id: "tkj-networking-genesis",
        year: "2022",
        period: "Q1 - Q4 2022",
        epoch: "EPOCH 01 // GENESIS",
        title: "TKJ-Netzwerkinfrastruktur & Linux-Kernel-Basis",
        subtitle: "Paket-Routing, physische Labortopologien & Headless-Linux-Server",
        category: "Networking & Kernel",
        description:
          "Intensive Einarbeitung in Computer- und Netzwerktechnik (TKJ): von strukturierter Cat6-Verkabelung über MikroTik RouterOS und Cisco-Switches bis zu Ubuntu/Debian-Servern.",
        achievements: [
          "Entwurf mehrschichtiger VLAN-Topologien sowie statischem und OSPF-Routing.",
          "Absicherung durch Stateful-iptables-Firewalls mit strikter Default-DROP-Regel.",
          "SSH-Hardening mit Ed25519-Schlüsseln und Schutz vor Brute-Force-Angriffen.",
          "Paketanalyse auf TCP/IP- und OSI-Ebene mit Wireshark.",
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
        title: "Hochlast-Game-Server-Architektur (Minecraft 20 TPS)",
        subtitle: "JVM-GC-Tuning, Multithread-Forks & verteilte Persistenz",
        category: "Game Server Architecture",
        description:
          "Entwicklung skalierbarer Minecraft-Cluster mit Paper, Purpur und Folia, Aikar-JVM-Flags sowie MariaDB- und Redis-Anbindung.",
        achievements: [
          "Konstante 20,0 TPS bei unter 15 ms MSPT auch bei hoher Spielerzahl.",
          "Vollkonfiguration zentraler Plugins (LuckPerms, Vault, WorldGuard, GrimAC).",
          "12-stufiges One-Block-Fortschrittssystem und inflationskontrollierte Wirtschaft.",
          "Automatisierte Off-Site-Backups per Systemd-Timer und rclone.",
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
        title: "Verteilte KI-Router & Autonome Bot-Supervisoren",
        subtitle: "Latenzarme API-Gateways, Key-Rotation & Multi-Plattform-Daemons",
        category: "AI & Autonomous Systems",
        description:
          "Aufbau eines Multi-Provider-LLM-Routers (OpenAI, Gemini, Groq, 9Router) mit automatischem Failover sowie Telegram- und WhatsApp-Bot-Supervisoren im 24/7-Betrieb.",
        achievements: [
          "Intelligenter Proxy-Router mit mehrstufigem Failover unter 250 ms.",
          "Dual-Bot-Runtime (grammY Telegram & Baileys WhatsApp) in einem Prozessverbund.",
          "Unabhängiges Backoff-Auto-Restart für maximale Ausfallsicherheit.",
          "Isolierter Kontextspeicher in SQLite WAL und strukturiertes Tool-Calling.",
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
        title: "Quantitative SMC-Telemetrie & Zero-Trust-Mesh",
        subtitle: "Institutionelle Liquiditätsanalyse, VPN-Tunnel & Full-Stack-Synthese",
        category: "Quant Finance & Mesh",
        description:
          "Verbindung quantitativer Finanzanalyse (Smart Money Concepts für XAUUSD und Krypto) mit sicheren WireGuard-Mesh-Netzen und eigenem Unbound-DoH-Resolver.",
        achievements: [
          "Liquiditäts-Mapping der London- und New-York-Sessions mit min. 1:2,5 CRV.",
          "On-Chain-Zyklusanalyse anhand von Exchange-Netflows und Funding-Rates.",
          "Kernel-basiertes WireGuard-Mesh für Gigabit-Verbindungen zwischen Servern.",
          "Rekursiver Unbound-DNS-Resolver mit DNS-over-HTTPS-Verschlüsselung.",
        ],
        stack: ["WireGuard Kernel", "Unbound DoH", "Python SMC Engine", "Rust CLI", "TradingView Hooks"],
        telemetry: [
          { label: "Min RR Ratio", value: "1 : 2.5" },
          { label: "Tunnel Crypto", value: "ChaCha20" },
          { label: "DNS Resolver", value: "Root Recursive" },
        ],
      },
    ],
    systemSpecs: [
      {
        category: "Ausbildung & Profil",
        items: [
          { key: "Status", value: "Abschlussklasse 12 (SMK)" },
          { key: "Fachrichtung", value: "Computer- & Netzwerktechnik (TKJ)" },
          { key: "Schwerpunkte", value: "Routing, Linux-Hardening, Backend, KI" },
          { key: "Prinzip", value: "Zuverlässigkeit vor Spielerei, Null-Latenz" },
        ],
      },
      {
        category: "Kerntechnologien",
        items: [
          { key: "Systeme & Skripte", value: "Rust, Python, Bash / Shell Scripting" },
          { key: "Web & Runtime", value: "TypeScript, JavaScript ES6+, Node.js 22 LTS" },
          { key: "JVM & Server", value: "Java 21 LTS, Purpur, Folia, Velocity" },
          { key: "Datenbanken & Cache", value: "PostgreSQL, SQLite WAL, Redis, MariaDB" },
        ],
      },
      {
        category: "Netzwerk & Sicherheit (TKJ)",
        items: [
          { key: "VPN-Protokolle", value: "WireGuard Kernel Module, Tailscale, ZeroTier" },
          { key: "DNS-Resolver", value: "Unbound Root Recursive, Pi-hole, AdGuard Home" },
          { key: "DNS-Protokolle", value: "DNS-over-HTTPS (DoH), DNS-over-TLS (DoT)" },
          { key: "Firewall & Proxy", value: "UFW, iptables, Caddy Server, Nginx" },
        ],
      },
      {
        category: "Infrastruktur & Telemetrie",
        items: [
          { key: "Containerisierung", value: "Docker, Docker Compose Rootless" },
          { key: "Prozess-Manager", value: "PM2, Systemd Custom Units" },
          { key: "Profiling", value: "Spark Profiler, Async-Profiler, htop/btop" },
          { key: "Off-Site Backup", value: "rclone automatisierte Remote-Snapshots" },
        ],
      },
    ],
  },

  es: {
    identity: {
      role: "Constructor de Sistemas Multidisciplinario e Ingeniero de Redes",
      education: {
        status: "12.º Grado Secundaria Técnica (SMK)",
        major: "Ingeniería de Computadoras y Redes (TKJ)",
        track: "Arquitectura de Redes, Hardening Linux e Ingeniería Full-Stack",
      },
      location: "Yakarta, Indonesia (UTC+7)",
      positioningStatement:
        "Uniendo redes de bajo nivel (TKJ), desarrollo de software ágil, orquestación autónoma de LLMs, clústeres Minecraft a 20.0 TPS sin lag y telemetría cuantitativa.",
    },
    chapters: {
      arsenal: {
        number: "01",
        tag: "CORE_ARSENAL",
        titleLeft: "SYSTEM",
        titleRight: "RUNTIMES",
        subtitle: "Runtimes de bajo nivel, interfaces reactivas y JVM optimizada",
        kanji: "基盤兵装 // 実行系",
      },
      domains: {
        number: "02",
        tag: "SPECIALIZED_DOMAINS",
        titleLeft: "ENGINEERING",
        titleRight: "PILLARS",
        subtitle: "Cuatro pilares técnicos operando en entornos de producción",
        kanji: "四柱領域 // 実装解析",
      },
      timeline: {
        number: "03",
        tag: "CHRONOLOGY_LAB",
        titleLeft: "ARCHITECTURAL",
        titleRight: "TIMELINE",
        subtitle: "Desde el laboratorio de redes TKJ hasta clústeres e investigación cuantitativa",
        kanji: "開発履歴 // 実験室",
      },
      cv: {
        number: "04",
        tag: "CURRICULUM_VITAE",
        titleLeft: "VERIFIED",
        titleRight: "CREDENTIALS",
        subtitle: "Currículum interactivo con selector de plantillas y exportación PDF A4",
        kanji: "経歴証明 // 公式履歴",
      },
      specs: {
        number: "05",
        tag: "TELEMETRY_SHEET",
        titleLeft: "SYSTEM",
        titleRight: "TELEMETRY",
        subtitle: "Especificaciones técnicas, enrutamiento e integridad criptográfica",
        kanji: "仕様諸元 // 遠隔計測",
      },
    },
    manifestoParagraphs: [
      "Construyo software e infraestructura de red como una sola pieza: desde el kernel Linux y WireGuard VPN hasta resolvers Unbound DoH.",
      "En la capa de aplicación programo en JavaScript, Node.js, Rust, Java y Python para APIs, agentes IA y servidores Minecraft a 20.0 TPS.",
      "Cada línea de código, ruta de red y operación de mercado se rige por matemática exacta y cero latencia.",
    ],
    cv: {
      personal: {
        title: "Constructor de Sistemas e Ingeniero de Redes (SMK TKJ)",
        summary:
          "Estudiante de último año en Ingeniería de Computadoras y Redes (TKJ) con experiencia real en servidores de alta concurrencia, optimización del kernel Linux, servidores Minecraft a 20.0 TPS constantes, routers LLM autónomos y telemetría financiera cuantitativa.",
      },
    },
    timeline: [
      {
        id: "tkj-networking-genesis",
        year: "2022",
        period: "Q1 - Q4 2022",
        epoch: "EPOCH 01 // GENESIS",
        title: "Infraestructura de Redes TKJ y Kernel Linux",
        subtitle: "Enrutamiento de paquetes, topologías físicas y servidores Linux headless",
        category: "Networking & Kernel",
        description:
          "Inicio intensivo en Ingeniería de Computadoras y Redes (TKJ): cableado estructurado Cat6, configuración de MikroTik RouterOS, switches Cisco y servidores Ubuntu/Debian.",
        achievements: [
          "Diseño de topologías VLAN multisegmento y enrutamiento estático y OSPF.",
          "Implementación de firewall stateful iptables con política por defecto DROP.",
          "Hardening SSH con llaves Ed25519 y defensa contra ataques de fuerza bruta.",
          "Análisis de tráfico TCP/IP y capas OSI con Wireshark.",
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
        title: "Arquitectura de Servidores de Alta Concurrencia (20 TPS)",
        subtitle: "Ajuste JVM GC, forks multihilo y persistencia distribuida",
        category: "Game Server Architecture",
        description:
          "Ingeniería de servidores Minecraft a escala usando Paper, Purpur y Folia, flags JVM Aikar y persistencia distribuida con MariaDB y Redis.",
        achievements: [
          "Estabilidad constante de 20.0 TPS con MSPT bajo 15ms en horas pico.",
          "Configuración integral de plugins críticos (LuckPerms, Vault, WorldGuard, GrimAC).",
          "Pipeline One-Block de 12 fases y economía centralizada antiinflación.",
          "Automatización de respaldos off-site con systemd y rclone.",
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
        title: "Routers Multi-LLM y Supervisores Autónomos de Bots",
        subtitle: "Gateways API de baja latencia, rotación de claves y daemons 24/7",
        category: "AI & Autonomous Systems",
        description:
          "Desarrollo de un router proxy unificado para OpenAI, Gemini, Groq y 9Router con failover automático y bots en Telegram y WhatsApp operando 24/7.",
        achievements: [
          "Router proxy inteligente con failover multinivel en menos de 250ms.",
          "Supervisión dual-bot (grammY Telegram y Baileys WhatsApp) en un solo runtime.",
          "Reinicio automático con backoff exponencial para máxima disponibilidad.",
          "Memoria de contexto aislada en SQLite WAL y tool-calling estructurado.",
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
        title: "Telemetría Cuantitativa SMC y Malla Zero-Trust",
        subtitle: "Mapeo de liquidez institucional, túneles cifrados y síntesis full-stack",
        category: "Quant Finance & Mesh",
        description:
          "Síntesis entre telemetría financiera cuantitativa (Smart Money Concepts en XAUUSD y cripto) e infraestructura privada WireGuard + resolver Unbound DoH.",
        achievements: [
          "Mapeo de liquidez en sesiones de Londres y Nueva York con RR mínimo 1:2.5.",
          "Seguimiento on-chain de flujos en exchanges, interés abierto y funding rates.",
          "Despliegue de malla WireGuard en kernel para enlaces privados a velocidad gigabit.",
          "Resolver DNS recursivo Unbound con cifrado DNS-over-HTTPS (DoH).",
        ],
        stack: ["WireGuard Kernel", "Unbound DoH", "Python SMC Engine", "Rust CLI", "TradingView Hooks"],
        telemetry: [
          { label: "Min RR Ratio", value: "1 : 2.5" },
          { label: "Tunnel Crypto", value: "ChaCha20" },
          { label: "DNS Resolver", value: "Root Recursive" },
        ],
      },
    ],
    systemSpecs: [
      {
        category: "Formación y Perfil",
        items: [
          { key: "Estado", value: "Grado 12 / Último Año (SMK)" },
          { key: "Especialidad", value: "Computadoras y Redes (TKJ)" },
          { key: "Áreas Clave", value: "Routing, Hardening Linux, Backend, IA" },
          { key: "Filosofía", value: "Fiabilidad primero, tolerancia cero a la latencia" },
        ],
      },
      {
        category: "Tecnologías Principales",
        items: [
          { key: "Sistemas y Scripts", value: "Rust, Python, Bash / Shell Scripting" },
          { key: "Web y Runtime", value: "TypeScript, JavaScript ES6+, Node.js 22 LTS" },
          { key: "JVM y Servidores", value: "Java 21 LTS, Purpur, Folia, Velocity" },
          { key: "Bases de Datos", value: "PostgreSQL, SQLite WAL, Redis, MariaDB" },
        ],
      },
      {
        category: "Redes y Seguridad (TKJ)",
        items: [
          { key: "Protocolos VPN", value: "WireGuard Kernel Module, Tailscale, ZeroTier" },
          { key: "Resolvers DNS", value: "Unbound Root Recursive, Pi-hole, AdGuard Home" },
          { key: "Cifrado DNS", value: "DNS-over-HTTPS (DoH), DNS-over-TLS (DoT)" },
          { key: "Firewall y Proxy", value: "UFW, iptables, Caddy Server, Nginx" },
        ],
      },
      {
        category: "Infraestructura y Telemetría",
        items: [
          { key: "Contenedores", value: "Docker, Docker Compose Rootless" },
          { key: "Supervisores", value: "PM2, Systemd Custom Units" },
          { key: "Profiling", value: "Spark Profiler, Async-Profiler, htop/btop" },
          { key: "Respaldos", value: "rclone con snapshots remotos automáticos" },
        ],
      },
    ],
  },

  ms: {
    identity: {
      role: "Pembina Sistem Pelbagai Disiplin & Jurutera Rangkaian",
      education: {
        status: "Tingkatan / Gred 12 Sekolah Menengah Vokasional (SMK)",
        major: "Teknik Komputer dan Jaringan (TKJ)",
        track: "Seni Bina Rangkaian, Hardening Linux & Kejuruteraan Full-Stack",
      },
      location: "Jakarta, Indonesia (UTC+7)",
      positioningStatement:
        "Menghubungkan rangkaian peringkat rendah TKJ, kejuruteraan perisian pantas, orkestrasi LLM autonomi, kluster pelayan Minecraft 20.0 TPS tanpa lag, serta telemetri pasaran kuantitatif.",
    },
    chapters: {
      arsenal: {
        number: "01",
        tag: "CORE_ARSENAL",
        titleLeft: "SYSTEM",
        titleRight: "RUNTIMES",
        subtitle: "Runtime sistem peringkat rendah, antaramuka reaktif & JVM berprestasi tinggi",
        kanji: "基盤兵装 // 実行系",
      },
      domains: {
        number: "02",
        tag: "SPECIALIZED_DOMAINS",
        titleLeft: "ENGINEERING",
        titleRight: "PILLARS",
        subtitle: "Empat bidang teras yang beroperasi secara aktif di produksi",
        kanji: "四柱領域 // 実装解析",
      },
      timeline: {
        number: "03",
        tag: "CHRONOLOGY_LAB",
        titleLeft: "ARCHITECTURAL",
        titleRight: "TIMELINE",
        subtitle: "Dari makmal rangkaian TKJ ke kluster produksi & penyelidikan kuantitatif",
        kanji: "開発履歴 // 実験室",
      },
      cv: {
        number: "04",
        tag: "CURRICULUM_VITAE",
        titleLeft: "VERIFIED",
        titleRight: "CREDENTIALS",
        subtitle: "Resume interaktif dengan penukaran templat segera & eksport PDF A4",
        kanji: "経歴証明 // 公式履歴",
      },
      specs: {
        number: "05",
        tag: "TELEMETRY_SHEET",
        titleLeft: "SYSTEM",
        titleRight: "TELEMETRY",
        subtitle: "Spesifikasi perkakasan, protokol penghalaan & integriti keselamatan",
        kanji: "仕様諸元 // 遠隔計測",
      },
    },
    manifestoParagraphs: [
      "Saya membina sistem perisian dan infrastruktur rangkaian sebagai satu kesatuan—dari kernel Linux dan WireGuard VPN hingga DNS resolver Unbound DoH.",
      "Di lapisan aplikasi, saya menulis kod pantas dalam JavaScript, Node.js, Rust, Java, dan Python untuk API, ejen AI, serta kluster Minecraft 20.0 TPS.",
      "Setiap baris kod, laluan rangkaian, dan keputusan pasaran berpandukan matematik tepat serta sifar toleransi terhadap sistem perlahan.",
    ],
    cv: {
      personal: {
        title: "Pembina Sistem & Jurutera Rangkaian (SMK TKJ)",
        summary:
          "Pelajar tahun akhir jurusan Teknik Komputer dan Jaringan (TKJ) dengan pengalaman mendalam dalam seni bina pelayan berkeupayaan tinggi, pengoptimuman kernel Linux, pelayan Minecraft 20.0 TPS konsisten, penghala LLM autonomi, serta analisis telemetri pasaran kuantitatif.",
      },
    },
    timeline: [
      {
        id: "tkj-networking-genesis",
        year: "2022",
        period: "Q1 - Q4 2022",
        epoch: "EPOCH 01 // GENESIS",
        title: "Asas Infrastruktur Rangkaian TKJ & Kernel Linux",
        subtitle: "Penghalaan paket, topologi makmal fizikal & pelayan Linux headless",
        category: "Networking & Kernel",
        description:
          "Memulakan penerokaan intensif dalam bidang TKJ: daripada pengkabelan berstruktur Cat6, konfigurasi MikroTik RouterOS & suis Cisco hingga pelayan Ubuntu/Debian.",
        achievements: [
          "Mereka bentuk topologi VLAN pelbagai segmen dan penghalaan statik/OSPF.",
          "Melaksanakan tembok api iptables stateful dengan dasar lalai DROP.",
          "Mengukuhkan keselamatan SSH menggunakan kunci Ed25519 dan kawalan brute-force.",
          "Menganalisis trafik TCP/IP dan lapisan OSI menggunakan Wireshark.",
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
        title: "Seni Bina Pelayan Permainan Berkonkurensi Tinggi (20 TPS)",
        subtitle: "Penalaan JVM GC, fork berbilang utas & pangkalan data teragih",
        category: "Game Server Architecture",
        description:
          "Membina infrastruktur pelayan Minecraft berskala besar menggunakan Paper, Purpur, dan Folia, bendera JVM Aikar serta integrasi MariaDB dan Redis.",
        achievements: [
          "Mengekalkan 20.0 TPS konsisten dengan MSPT di bawah 15ms ketika pemain padat.",
          "Konfigurasi penuh plugin teras (LuckPerms, Vault, WorldGuard, GrimAC).",
          "Membina aliran progresi 12 fasa One-Block serta ekonomi terkawal inflasi.",
          "Mengautomasi sandaran off-site berjadual menggunakan unit systemd dan rclone.",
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
        title: "Penghala AI Pelbagai Model & Penyelia Bot Autonomi",
        subtitle: "Gerbang API latensi rendah, failover automatik & daemon 24/7",
        category: "AI & Autonomous Systems",
        description:
          "Membina penghala proksi AI yang menggabungkan OpenAI, Gemini, Groq, dan 9Router dengan failover automatik serta pekerja bot Telegram dan WhatsApp 24/7.",
        achievements: [
          "Penghala proksi pintar dengan failover berperingkat di bawah 250ms.",
          "Penyelia dwi-bot (Telegram grammY & WhatsApp Baileys) dalam satu runtime.",
          "Mekanisme auto-mula semula backoff bagi memastikan operasi berterusan.",
          "Memori konteks tersulit dalam SQLite WAL serta tool-calling berstruktur.",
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
        title: "Telemetri Pasaran Kuantitatif SMC & Rangkaian Mesh Zero-Trust",
        subtitle: "Pemetaan kecairan institusi, terowong tersulit & sintesis full-stack",
        category: "Quant Finance & Mesh",
        description:
          "Menggabungkan telemetri kewangan kuantitatif (Smart Money Concepts untuk XAUUSD dan kripto) bersama rangkaian mesh WireGuard dan DNS resolver Unbound DoH.",
        achievements: [
          "Pemetaan kecairan sesi London & New York dengan nisbah Risiko-Ganjaran min 1:2.5.",
          "Pemantauan kitaran kripto melalui aliran bersih bursa dan kadar pendanaan.",
          "Pelaksanaan rangkaian mesh WireGuard peringkat kernel berkelajuan gigabit.",
          "Pembangunan DNS resolver rekursif Unbound dengan penyulitan DoH.",
        ],
        stack: ["WireGuard Kernel", "Unbound DoH", "Python SMC Engine", "Rust CLI", "TradingView Hooks"],
        telemetry: [
          { label: "Min RR Ratio", value: "1 : 2.5" },
          { label: "Tunnel Crypto", value: "ChaCha20" },
          { label: "DNS Resolver", value: "Root Recursive" },
        ],
      },
    ],
    systemSpecs: [
      {
        category: "Jejak Akademik & Profesional",
        items: [
          { key: "Status Pelajar", value: "Gred 12 / Tahun Akhir (SMK)" },
          { key: "Pengkhususan", value: "Teknik Komputer & Jaringan (TKJ)" },
          { key: "Bidang Tumpuan", value: "Penghalaan, Hardening Linux, Backend, AI" },
          { key: "Etos Kejuruteraan", value: "Kebolehpercayaan utama, sifar latensi" },
        ],
      },
      {
        category: "Teknologi Teras",
        items: [
          { key: "Sistem & Skrip", value: "Rust, Python, Bash / Shell Scripting" },
          { key: "Web & Runtime", value: "TypeScript, JavaScript ES6+, Node.js 22 LTS" },
          { key: "JVM & Pelayan", value: "Java 21 LTS, Purpur, Folia, Velocity" },
          { key: "Pangkalan Data", value: "PostgreSQL, SQLite WAL, Redis, MariaDB" },
        ],
      },
      {
        category: "Rangkaian & Keselamatan (TKJ)",
        items: [
          { key: "Protokol VPN", value: "WireGuard Kernel Module, Tailscale, ZeroTier" },
          { key: "DNS Resolver", value: "Unbound Root Recursive, Pi-hole, AdGuard Home" },
          { key: "Protokol DNS", value: "DNS-over-HTTPS (DoH), DNS-over-TLS (DoT)" },
          { key: "Firewall & Proksi", value: "UFW, iptables, Caddy Server, Nginx" },
        ],
      },
      {
        category: "Infrastruktur & Telemetri",
        items: [
          { key: "Kontena", value: "Docker, Docker Compose Rootless" },
          { key: "Penyelia Proses", value: "PM2, Systemd Custom Units" },
          { key: "Pemprofilan", value: "Spark Profiler, Async-Profiler, htop/btop" },
          { key: "Sandaran Off-Site", value: "rclone snapshot automatik jauh" },
        ],
      },
    ],
  },
};

export function localizePortfolioData(base: PortfolioData, locale: Locale): PortfolioData {
  if (locale === "id") return base;
  const overlay = TRANSLATED_DATA[locale];
  if (!overlay) return base;

  return {
    ...base,
    identity: {
      ...base.identity,
      ...overlay.identity,
      education: {
        ...base.identity.education,
        ...overlay.identity?.education,
      },
      telemetry: {
        ...base.identity.telemetry,
        ...overlay.identity?.telemetry,
      },
    },
    chapters: overlay.chapters || base.chapters,
    manifestoParagraphs: overlay.manifestoParagraphs || base.manifestoParagraphs,
    highlightKeywords: overlay.highlightKeywords || base.highlightKeywords,
    marqueeItems: overlay.marqueeItems || base.marqueeItems,
    technologies:
      overlay.technologies ||
      (locale in TRANSLATED_TECHS ? TRANSLATED_TECHS[locale as "de" | "es" | "ms"] : base.technologies),
    domains:
      overlay.domains ||
      (locale in TRANSLATED_DOMAINS ? TRANSLATED_DOMAINS[locale as "de" | "es" | "ms"] : base.domains),
    timeline: overlay.timeline || base.timeline,
    systemSpecs: overlay.systemSpecs || base.systemSpecs,
    cv: {
      ...base.cv,
      ...overlay.cv,
      personal: {
        ...base.cv.personal,
        ...overlay.cv?.personal,
      },
    },
  };
}
