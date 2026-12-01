import { DomainItem, TechItem } from "./portfolio-data";

export const TRANSLATED_TECHS: Record<"de" | "es" | "ms", TechItem[]> = {
  de: [
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "Language",
      proficiency: 95,
      spec: "ECMA-262 / Reaktive UI & WebGL Shader",
      color: "#f59e0b",
      details: [
        "Fortgeschrittene Canvas-2D- und WebGL-Programmierung für Partikel & Inverse Kinematik.",
        "Saubere State-Architektur, Event-Driven-Muster und 60-FPS-Render-Optimierung.",
        "Flüssige Mikro-Interaktionen mit GSAP Timeline und Lenis Smooth Scroll.",
      ],
      metrics: [
        { label: "Standard", value: "ES2024" },
        { label: "Paradigma", value: "Event-Driven / FP" },
        { label: "Durchsatz", value: "< 16ms Frame Time" },
      ],
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "Runtime",
      proficiency: 92,
      spec: "V8 Engine / Asynchrone I/O-Microservices",
      color: "#10b981",
      details: [
        "Entwicklung nicht-blockierender Backend-Dienste für latenzarme API-Gateways.",
        "Bidirektionale WebSocket-Pipelines für Live-Telemetrie und Bot-Steuerung.",
        "Connection-Pooling für PostgreSQL, SQLite WAL und Redis Cache.",
      ],
      metrics: [
        { label: "Runtime", value: "Node 22 LTS" },
        { label: "Event Loop", value: "libuv" },
        { label: "Nebenläufigkeit", value: "Worker Threads" },
      ],
    },
    {
      id: "rust",
      name: "Rust",
      category: "Language",
      proficiency: 84,
      spec: "Zero-Cost Abstractions / Speichersichere Systeme",
      color: "#e4e4e7",
      details: [
        "Schnelle CLI-Binaries ohne Garbage-Collector-Overhead.",
        "Nebenläufige Datenverarbeitung ohne Race Conditions dank Borrow Checker.",
        "Netzwerk-Utilities auf Systemebene und schnelles Binär-Parsing.",
      ],
      metrics: [
        { label: "Edition", value: "2021" },
        { label: "Sicherheit", value: "Borrow Checker" },
        { label: "Overhead", value: "Zero Runtime GC" },
      ],
    },
    {
      id: "java",
      name: "Java",
      category: "Language",
      proficiency: 88,
      spec: "JVM-Ökosystem / Hochlast-Server-Engines",
      color: "#f59e0b",
      details: [
        "Entwicklung individueller Minecraft-Plugins auf Spigot-, Paper- und Purpur-APIs.",
        "Speicher- und Tick-Profiling mit Spark und Heap-Dump-Analysen.",
        "Feintuning von Garbage Collectoren (G1GC, ZGC, GraalVM CE, Aikar Flags).",
      ],
      metrics: [
        { label: "Ziel-JDK", value: "OpenJDK 21 LTS" },
        { label: "GC-Engine", value: "G1 / ZGC Optimiert" },
        { label: "Profiling", value: "Async-Profiler / Spark" },
      ],
    },
    {
      id: "python",
      name: "Python",
      category: "Language",
      proficiency: 90,
      spec: "Daten-Orchestrierung / LLM-Pipelines & Automation",
      color: "#10b981",
      details: [
        "Orchestrierung mehrerer KI-Modelle (OpenRouter, Gemini, Groq) mit Failover.",
        "Automatisiertes Data Scraping, Bereinigung und ETL-Telemetrie-Pipelines.",
        "Backtesting quantitativer Handelsstrategien auf Basis von Orderflow & SMC.",
      ],
      metrics: [
        { label: "Interpreter", value: "Python 3.12+" },
        { label: "Async Engine", value: "asyncio / aiohttp" },
        { label: "AI SDKs", value: "LiteLLM / Custom Proxy" },
      ],
    },
  ],
  es: [
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "Language",
      proficiency: 95,
      spec: "ECMA-262 / UI Reactiva y Shaders WebGL",
      color: "#f59e0b",
      details: [
        "Programación avanzada en Canvas 2D y WebGL para partículas y cinemática inversa.",
        "Arquitectura de estado limpia, patrones orientados a eventos y renderizado fluido.",
        "Microinteracciones de precisión con GSAP Timeline y scroll Lenis.",
      ],
      metrics: [
        { label: "Estándar", value: "ES2024" },
        { label: "Paradigma", value: "Event-Driven / FP" },
        { label: "Rendimiento", value: "< 16ms por Frame" },
      ],
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "Runtime",
      proficiency: 92,
      spec: "Motor V8 / Microservicios I/O Asíncronos",
      color: "#10b981",
      details: [
        "Servicios backend no bloqueantes para API gateways de baja latencia.",
        "Pipelines WebSocket bidireccionales para telemetría en vivo y bots.",
        "Pooling eficiente con PostgreSQL, SQLite WAL y caché Redis.",
      ],
      metrics: [
        { label: "Runtime", value: "Node 22 LTS" },
        { label: "Event Loop", value: "libuv" },
        { label: "Concurrencia", value: "Worker Threads" },
      ],
    },
    {
      id: "rust",
      name: "Rust",
      category: "Language",
      proficiency: 84,
      spec: "Abstracciones sin Coste / Memoria Segura",
      color: "#e4e4e7",
      details: [
        "Herramientas CLI de alto rendimiento sin sobrecarga de recolector de basura.",
        "Procesamiento concurrente libre de condiciones de carrera gracias al borrow checker.",
        "Utilidades de red de bajo nivel y análisis binario ultrarrápido.",
      ],
      metrics: [
        { label: "Edición", value: "2021" },
        { label: "Seguridad", value: "Borrow Checker" },
        { label: "Overhead", value: "Zero Runtime GC" },
      ],
    },
    {
      id: "java",
      name: "Java",
      category: "Language",
      proficiency: 88,
      spec: "Ecosistema JVM / Servidores de Alta Concurrencia",
      color: "#f59e0b",
      details: [
        "Desarrollo de plugins Minecraft personalizados con APIs Spigot, Paper y Purpur.",
        "Perfilado de memoria y ticks con Spark e inspección de heap dumps.",
        "Optimización avanzada de Garbage Collection (G1GC, ZGC, GraalVM, Aikar Flags).",
      ],
      metrics: [
        { label: "JDK Objetivo", value: "OpenJDK 21 LTS" },
        { label: "Motor GC", value: "G1 / ZGC Optimizado" },
        { label: "Perfilado", value: "Async-Profiler / Spark" },
      ],
    },
    {
      id: "python",
      name: "Python",
      category: "Language",
      proficiency: 90,
      spec: "Orquestación de Datos / Pipelines LLM y Automatización",
      color: "#10b981",
      details: [
        "Orquestación multimodelo (OpenRouter, Gemini, Groq) con failover automático.",
        "Automatización de scraping dinámico, limpieza de datos y pipelines ETL.",
        "Backtesting cuantitativo de estrategias basadas en orderflow y SMC.",
      ],
      metrics: [
        { label: "Intérprete", value: "Python 3.12+" },
        { label: "Motor Async", value: "asyncio / aiohttp" },
        { label: "AI SDKs", value: "LiteLLM / Custom Proxy" },
      ],
    },
  ],
  ms: [
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "Language",
      proficiency: 95,
      spec: "ECMA-262 / UI Reaktif & Shader WebGL",
      color: "#f59e0b",
      details: [
        "Pengaturcaraan Canvas 2D dan WebGL lanjutan untuk zarah interaktif serta kinematik songsang.",
        "Seni bina state tersusun, corak pacuan acara, dan pengoptimuman render 60fps.",
        "Mikro-interaksi lancar menggunakan GSAP Timeline dan Lenis smooth scroll.",
      ],
      metrics: [
        { label: "Piawaian", value: "ES2024" },
        { label: "Paradigma", value: "Event-Driven / FP" },
        { label: "Kelajuan", value: "< 16ms Masa Bingkai" },
      ],
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "Runtime",
      proficiency: 92,
      spec: "Enjin V8 / Perkhidmatan Mikro I/O Tak Segerak",
      color: "#10b981",
      details: [
        "Perkhidmatan backend tanpa sekatan untuk gerbang API latensi rendah.",
        "Saluran WebSocket dua hala untuk telemetri langsung dan penyegerakan bot.",
        "Integrasi pengumpulan sambungan bagi PostgreSQL, SQLite WAL dan Redis.",
      ],
      metrics: [
        { label: "Runtime", value: "Node 22 LTS" },
        { label: "Gelung Acara", value: "libuv" },
        { label: "Keserentakan", value: "Worker Threads" },
      ],
    },
    {
      id: "rust",
      name: "Rust",
      category: "Language",
      proficiency: 84,
      spec: "Abstraksi Sifar Kos / Sistem Selamat Memori",
      color: "#e4e4e7",
      details: [
        "Pembinaan utiliti CLI berprestasi tinggi tanpa beban pengumpul sampah (GC).",
        "Pemprosesan data serentak yang bebas race condition melalui borrow checker.",
        "Penerokaan alat rangkaian peringkat rendah dan penghuraian binari pantas.",
      ],
      metrics: [
        { label: "Edisi", value: "2021" },
        { label: "Keselamatan", value: "Borrow Checker" },
        { label: "Overhead", value: "Zero Runtime GC" },
      ],
    },
    {
      id: "java",
      name: "Java",
      category: "Language",
      proficiency: 88,
      spec: "Ekosistem JVM / Enjin Pelayan Konkurensi Tinggi",
      color: "#f59e0b",
      details: [
        "Pembangunan plugin Minecraft tersuai berteraskan API Spigot, Paper dan Purpur.",
        "Pemprofilan memori dan tick menggunakan Spark serta analisis heap dump.",
        "Penalaan Garbage Collection lanjutan (G1GC, ZGC, GraalVM CE, Aikar Flags).",
      ],
      metrics: [
        { label: "JDK Sasaran", value: "OpenJDK 21 LTS" },
        { label: "Enjin GC", value: "G1 / ZGC Dioptimum" },
        { label: "Pemprofilan", value: "Async-Profiler / Spark" },
      ],
    },
    {
      id: "python",
      name: "Python",
      category: "Language",
      proficiency: 90,
      spec: "Orkestrasi Data / Saluran LLM & Automasi",
      color: "#10b981",
      details: [
        "Orkestrasi berbilang model AI (OpenRouter, Gemini, Groq) dengan failover automatik.",
        "Automasi pengikisan data dinamik, pembersihan set data dan saluran ETL.",
        "Ujian balik strategi pasaran kuantitatif berasaskan aliran pesanan & logik SMC.",
      ],
      metrics: [
        { label: "Pentafsir", value: "Python 3.12+" },
        { label: "Enjin Async", value: "asyncio / aiohttp" },
        { label: "AI SDK", value: "LiteLLM / Proksi Tersuai" },
      ],
    },
  ],
};

export const TRANSLATED_DOMAINS: Record<"de" | "es" | "ms", DomainItem[]> = {
  de: [
    {
      id: "minecraft-architecture",
      number: "01",
      title: "Game-Server-Architektur",
      subtitle: "Produktive Minecraft-Vollkonfiguration & 20,0-TPS-Optimierung",
      overview:
        "Entwurf, vollständige Konfiguration und Betrieb skalierbarer Minecraft-Cluster mit konstanten 20,0 TPS, mehrschichtigem Schutz und stabiler Spielökonomie.",
      subfields: [
        {
          title: "High-End SMP (Survival Multiplayer)",
          description:
            "Moderne Survival-Server mit konfliktfreien Grundstücksansprüchen, Jobs-System, Spielermarkt und bidirektionalem Discord-Sync.",
          features: [
            "Towny / Lands Integration für sichere Spielgebiete ohne Griefing.",
            "Ausbalancierte Wirtschaft mit Zentralbank und Inflationskontrolle.",
            "DiscordSRV Echtzeit-Synchronisation inkl. Rollen- und Konsolen-Audit.",
            "Grim AntiCheat mit Paketvorhersage ohne Fehlalarme.",
          ],
          specs: [
            { label: "Ziel-TPS", value: "20.0 / 20.0 Konstant" },
            { label: "Sichtweite", value: "12 Chunks (Ohne Tick-Drop)" },
            { label: "Ökonomie", value: "Vault + SQLite/MariaDB Pool" },
          ],
        },
        {
          title: "Vanilla High-Performance (Paper/Purpur/Folia)",
          description:
            "Modfreie Vanilla-Server, optimiert für hohe Spielerzahlen ohne Beeinträchtigung der Redstone-Mechanik.",
          features: [
            "Präzises Tuning von Entity Activation Range und Despawn-Radien.",
            "Asynchrones Chunk-Loading und Off-Thread-World-Saving.",
            "JVM Aikar Flags halten GC-Pausen konstant unter 8,5 ms.",
            "Regelmäßige Spark-Telemetrie-Audits zur MSPT-Überwachung.",
          ],
          specs: [
            { label: "Server-Fork", value: "Purpur / Folia Multithreaded" },
            { label: "GC-Pause", value: "< 8,5 ms Max" },
            { label: "Redstone", value: "Alternate Current / Eigencraft" },
          ],
        },
        {
          title: "One-Block Skyblock Custom Pipeline",
          description:
            "Progressiver Spielmodus mit stufenweiser Block-Evolution, Inselgeneratoren, Minions und eigenen Crates.",
          features: [
            "12 klar strukturierte Epochen mit individuellen Loot- und Mob-Tabellen.",
            "Interaktive DeluxeMenus-GUIs mit Echtzeit-Berechtigungs- & Saldo-Prüfung.",
            "Eigene Crate-Animationen mit fairer Wahrscheinlichkeitsverteilung.",
            "Live-Synchronisation der Insel-Ranglisten in verteilte Datenbanken.",
          ],
          specs: [
            { label: "Phasen", value: "12 Stufen-Epochen" },
            { label: "Menü-Engine", value: "DeluxeMenus Reaktive GUI" },
            { label: "Persistenz", value: "Redis + MariaDB Async" },
          ],
        },
      ],
      architecture: [
        { layer: "Edge Proxy", technology: "Velocity Proxy", role: "DDoS-Schutz & Load Balancing" },
        { layer: "Game-Logik", technology: "Purpur / Folia", role: "Optimiertes Tick-Processing" },
        { layer: "Berechtigungen", technology: "LuckPerms", role: "Strikte Vererbung & Scopes" },
        { layer: "Persistenz", technology: "MariaDB + Redis", role: "Asynchrone Status-Synchronisation" },
        { layer: "Backup", technology: "Systemd + rclone", role: "Automatisierte Off-Site-Snapshots" },
      ],
    },
    {
      id: "ai-llm-automation",
      number: "02",
      title: "KI, LLM & Workflow-Automatisierung",
      subtitle: "Multi-Model-Orchestrierung & Autonome Agenten",
      overview:
        "Aufbau intelligenter Assistenten, fehlertoleranter Multi-Model-Router und durchgängiger Automatisierungs-Pipelines im 24/7-Betrieb.",
      subfields: [
        {
          title: "Multi-Provider LLM Router & Gateway",
          description:
            "Proxy-Router für OpenAI, Gemini, Groq, OpenRouter und 9Router mit automatischer API-Key-Rotation bei Rate-Limits.",
          features: [
            "Automatische Endpoint-Health-Checks mit Latenz-Scoring.",
            "Kaskadierendes Failover mit Umschaltung unter 250 ms.",
            "Token-Nutzungsanalysen und schnelles SSE-Streaming.",
            "Strikte Isolation sensibler API-Zugangsdaten.",
          ],
          specs: [
            { label: "Provider", value: "OpenAI, Gemini, Groq, 9Router" },
            { label: "Failover-Zeit", value: "< 250 ms" },
            { label: "Streaming", value: "SSE (Server-Sent Events)" },
          ],
        },
        {
          title: "Autonome Entwickler-Agenten & Bot-Worker",
          description:
            "Autonome Agenten und Überwachungs-Bots für Server-Logs, Admin-Aufgaben und Telegram/WhatsApp-Interaktion.",
          features: [
            "Dual-Bot-Supervisor (Telegram grammY & WhatsApp Baileys) in einer Runtime.",
            "Unabhängiges Backoff-Auto-Restart für 24/7-Verfügbarkeit.",
            "Strukturierte Tool-Calling-Pipelines mit verifizierter Ausführung.",
            "Kontextspeicherung im schnellen SQLite-WAL-Modus.",
          ],
          specs: [
            { label: "Telegram", value: "grammY Framework" },
            { label: "WhatsApp", value: "Baileys Multi-Device Socket" },
            { label: "Datenbank", value: "SQLite WAL Mode" },
          ],
        },
      ],
      architecture: [
        { layer: "Ingress", technology: "Webhook & Gateway API", role: "Traffic-Annahme & Rate Limiting" },
        { layer: "Router", technology: "Custom Node/Python Router", role: "Modell-Scoring & Key-Rotation" },
        { layer: "Worker", technology: "Docker / PM2 Supervisor", role: "Autonomes Prozess-Lifecycle" },
        { layer: "Speicher", technology: "SQLite WAL + Vector DB", role: "Kontextspeicher & Chat-Historie" },
      ],
    },
    {
      id: "network-infrastructure-tkj",
      number: "03",
      title: "Netzwerkinfrastruktur & Sicherheit",
      subtitle: "TKJ-Kernkompetenz: WireGuard VPN, DoH DNS & Linux-Hardening",
      overview:
        "Kernkompetenz der Fachrichtung Computer- & Netzwerktechnik (TKJ): verschlüsselte Mesh-Netze, abhörsichere DNS-Resolver und gehärtete Linux-Server.",
      subfields: [
        {
          title: "VPN-Mesh & Zero-Trust-Tunneling",
          description:
            "Isolierte Privatnetze zur Verbindung von Server-Nodes und Entwicklergeräten ohne offene Admin-Ports.",
          features: [
            "WireGuard VPN im Kernel-Space für nahezu Gigabit-Durchsatz.",
            "Tailscale / ZeroTier Mesh-Overlay für sicheren Remote-Zugriff.",
            "Split-Tunneling zur Trennung von Steuer- und Nutzdatenverkehr.",
            "Regelmäßige Rotation der kryptografischen Schlüsselpaare.",
          ],
          specs: [
            { label: "Protokoll", value: "WireGuard (ChaCha20-Poly1305)" },
            { label: "Kernel-Last", value: "In-Kernel-Beschleunigung" },
            { label: "Topologie", value: "Mesh & Star Hybrid" },
          ],
        },
        {
          title: "DNS-Filterung & Datenschutz-Infrastruktur",
          description:
            "Eigener verschlüsselter DNS-Resolver mit Tracker- und Malware-Blockierung direkt am Gateway.",
          features: [
            "Unbound Root-Recursive-Resolver unabhängig von ISP-DNS.",
            "DNS-over-HTTPS (DoH) und DNS-over-TLS (DoT) mit gültigem TLS.",
            "Zentrales Sinkholing über Pi-hole und AdGuard Home.",
            "Cloudflare Edge Proxy, Tunnel und eigene Firewall-Regeln.",
          ],
          specs: [
            { label: "Resolver", value: "Unbound Root Recursive" },
            { label: "Verschlüsselung", value: "DoH (RFC 8484) / DoT (RFC 7858)" },
            { label: "Sperrliste", value: "450.000+ Domains" },
          ],
        },
        {
          title: "Produktives Linux-Server-Hardening",
          description:
            "Ubuntu/Debian-VPS-Umgebungen mit minimaler Angriffsfläche und konstanter Systemüberwachung.",
          features: [
            "Strikte iptables / UFW Stateful-Firewalls mit Default-DROP.",
            "Nginx & Caddy Reverse Proxies mit Let's Encrypt TLS & HTTP/2.",
            "Rootless-Docker-Containerisierung und PM2/Systemd-Überwachung.",
            "Fail2ban & Ed25519-SSH-Keys zur Abwehr von Brute-Force-Angriffen.",
          ],
          specs: [
            { label: "System", value: "Ubuntu Server LTS / Debian Hardened" },
            { label: "Webserver", value: "Caddy Server / Nginx Reverse Proxy" },
            { label: "Policy", value: "Strict Stateful Packet Dropping" },
          ],
        },
      ],
      architecture: [
        { layer: "Edge", technology: "Cloudflare & Stateful UFW", role: "DDoS-Abwehr & Port-Filterung" },
        { layer: "Auflösung", technology: "Unbound + DoH", role: "Verschlüsselte DNS-Abfragen" },
        { layer: "Tunneling", technology: "WireGuard Kernel Module", role: "Zero-Trust-Vernetzung" },
        { layer: "Container", technology: "Docker Engine", role: "Isolierte Sandbox-Workloads" },
      ],
    },
    {
      id: "financial-markets-telemetry",
      number: "04",
      title: "Quantitative Finanztelemetrie",
      subtitle: "Forex Major/Gold, Krypto-Zyklen & Institutionelle SMC-Logik",
      overview:
        "Regelbasierter quantitativer Ansatz zur Analyse globaler Märkte – mit Fokus auf institutionelle Liquidität und asymmetrisches Risikomanagement.",
      subfields: [
        {
          title: "Forex & Rohstoffe (XAUUSD / Gold)",
          description:
            "Marktstrukturanalyse für Hauptwährungen (EURUSD, GBPUSD) und Gold (XAUUSD) während der London- und New-York-Sessions.",
          features: [
            "Liquiditäts-Mapping für London Open (07–10 UTC) und NY Open (12–15 UTC).",
            "Erkennung institutioneller Liquidity Sweeps über/unter Asian Highs & Lows.",
            "Einordnung makroökonomischer US-Daten (CPI, NFP, FOMC-Zinsentscheide).",
            "Streng asymmetrische Setups mit mindestens 1:2,5 bis 1:4 CRV.",
          ],
          specs: [
            { label: "Märkte", value: "XAUUSD, EURUSD, GBPUSD" },
            { label: "Methodik", value: "Smart Money Concepts (SMC)" },
            { label: "Zeitfenster", value: "London & NY Overlap" },
          ],
        },
        {
          title: "Kryptowährungszyklen & On-Chain-Flows",
          description:
            "Beobachtung digitaler Marktzyklen über On-Chain-Metriken, Börsen-Netflows und Orderbook-Footprints.",
          features: [
            "Analyse des 4-Jahres-Bitcoin-Halving-Zyklus und globaler Liquidität.",
            "Tracking von Stablecoin-Zuflüssen und -Abflüssen auf Spot- & Terminbörsen.",
            "Orderflow-Delta und Funding-Rates gegen überhebelte Marktphasen.",
            "Langfristige Akkumulationszonen auf Basis von Volume Profiles.",
          ],
          specs: [
            { label: "Assets", value: "BTC, ETH, High-Cap Layer 1s" },
            { label: "Metriken", value: "Exchange Netflow & Open Interest" },
            { label: "Risikomodell", value: "Strikte Positionsgrößen" },
          ],
        },
        {
          title: "Systematisches Risikomanagement",
          description:
            "Mathematische Leitplanken zum Kapitalschutz und für eine stabile Equity-Kurve.",
          features: [
            "Maximal 0,5 % – 1,0 % Kapitalrisiko pro Trade ohne Ausnahmen.",
            "Klare strukturelle Invalidierung per Stop-Loss vor jedem Einstieg.",
            "Datenbasiertes Trading-Journal (Win-Rate, Profit-Faktor, Max Drawdown).",
            "Automatisierte TradingView-Webhooks direkt an Telegram.",
          ],
          specs: [
            { label: "Risiko/Trade", value: "0,5 % – 1,0 % Fix" },
            { label: "Min. CRV", value: "1 : 2,5" },
            { label: "Stil", value: "Regelbasiert Diskretionär" },
          ],
        },
      ],
      architecture: [
        { layer: "Dateneingang", technology: "TradingView & Exchange Webhooks", role: "Echtzeit-Preisalarme" },
        { layer: "Analyse", technology: "Python Analytics & SMC", role: "Liquiditätszonen-Mapping" },
        { layer: "Risiko-Engine", technology: "Strict Sizing Matrix", role: "Kapitalschutz & Drawdown-Limit" },
        { layer: "Journal", technology: "Strukturiertes SQLite-Ledger", role: "Performance-Telemetrie" },
      ],
    },
  ],
  es: [
    {
      id: "minecraft-architecture",
      number: "01",
      title: "Arquitectura de Servidores de Juegos",
      subtitle: "Configuración Minecraft de Producción y Optimización a 20.0 TPS",
      overview:
        "Diseño, configuración integral y mantenimiento de clústeres Minecraft de alta capacidad a 20.0 TPS constantes, con protección multicapa y economía equilibrada.",
      subfields: [
        {
          title: "SMP (Survival Multiplayer) de Alto Nivel",
          description:
            "Servidores survival modernos con protección de territorios, progresión de trabajos, mercado dinámico y sincronización bidireccional con Discord.",
          features: [
            "Integración de Towny / Lands para reclamos sin conflictos.",
            "Economía dinámica equilibrada con banco central y control de inflación.",
            "Sincronización DiscordSRV en tiempo real con roles y auditoría de consola.",
            "Grim AntiCheat predictivo sin falsos positivos en conexiones variables.",
          ],
          specs: [
            { label: "TPS Objetivo", value: "20.0 / 20.0 Constante" },
            { label: "Distancia", value: "12 Chunks (Sin Caídas)" },
            { label: "Economía", value: "Vault + SQLite/MariaDB Pool" },
          ],
        },
        {
          title: "Vanilla Alto Rendimiento (Paper/Purpur/Folia)",
          description:
            "Servidores vanilla sin mods optimizados para soportar alta concurrencia sin afectar la lógica de redstone.",
          features: [
            "Ajuste preciso de Entity Activation Range y radios de despawn.",
            "Carga asíncrona de chunks y guardado en hilos separados.",
            "Flags JVM de Aikar manteniendo pausas de GC por debajo de 8.5 ms.",
            "Auditorías periódicas con Spark profiler para vigilar la latencia por tick.",
          ],
          specs: [
            { label: "Motor", value: "Purpur / Folia Multihilo" },
            { label: "Pausa GC", value: "< 8.5 ms Máx" },
            { label: "Redstone", value: "Alternate Current / Eigencraft" },
          ],
        },
        {
          title: "Pipeline Personalizado One-Block Skyblock",
          description:
            "Modo progresivo donde un bloque evoluciona por fases de minado con generadores de islas, minions y cajas personalizadas.",
          features: [
            "12 etapas estructuradas con tablas únicas de botín y entidades.",
            "Menús interactivos en DeluxeMenus con validación de permisos y saldo.",
            "Animaciones personalizadas de crates con probabilidades justas.",
            "Sincronización de rankings en vivo con bases de datos distribuidas.",
          ],
          specs: [
            { label: "Fases", value: "12 Etapas Escalonadas" },
            { label: "Menús", value: "DeluxeMenus GUI Reactiva" },
            { label: "Persistencia", value: "Redis + MariaDB Async" },
          ],
        },
      ],
      architecture: [
        { layer: "Edge Proxy", technology: "Velocity Proxy", role: "Mitigación DDoS y Balanceo" },
        { layer: "Lógica", technology: "Purpur / Folia", role: "Procesamiento de Ticks Optimizado" },
        { layer: "Permisos", technology: "LuckPerms", role: "Herencia Estricta y Ámbitos" },
        { layer: "Persistencia", technology: "MariaDB + Redis", role: "Sincronización Asíncrona" },
        { layer: "Respaldos", technology: "Systemd + rclone", role: "Snapshots Remotos Automáticos" },
      ],
    },
    {
      id: "ai-llm-automation",
      number: "02",
      title: "IA, LLM y Automatización de Flujos",
      subtitle: "Orquestación Multimodelo y Agentes Autónomos",
      overview:
        "Construcción de asistentes inteligentes, routers multimodelo con failover automático y pipelines de automatización 24/7.",
      subfields: [
        {
          title: "Router y Gateway LLM Multiproveedor",
          description:
            "Proxy unificado para OpenAI, Gemini, Groq, OpenRouter y 9Router con rotación automática de claves API.",
          features: [
            "Comprobación automática de salud y puntuación de latencia por modelo.",
            "Failover en cascada con cambio automático en menos de 250 ms.",
            "Analítica de consumo de tokens y streaming SSE en tiempo real.",
            "Aislamiento seguro de credenciales mediante variables de entorno.",
          ],
          specs: [
            { label: "Proveedores", value: "OpenAI, Gemini, Groq, 9Router" },
            { label: "Latencia Failover", value: "< 250 ms" },
            { label: "Streaming", value: "SSE (Server-Sent Events)" },
          ],
        },
        {
          title: "Agentes Autónomos y Bots Trabajadores",
          description:
            "Agentes y supervisores que automatizan administración de servidores, logs y mensajería en Telegram/WhatsApp.",
          features: [
            "Supervisor dual-bot (Telegram grammY y WhatsApp Baileys) en un runtime.",
            "Reinicio automático con backoff exponencial para operar 24/7.",
            "Pipeline estructurado de tool-calling con ejecución verificada.",
            "Almacenamiento rápido de contexto en SQLite modo WAL.",
          ],
          specs: [
            { label: "Telegram", value: "Framework grammY" },
            { label: "WhatsApp", value: "Baileys Multi-Device Socket" },
            { label: "Persistencia", value: "SQLite WAL Mode" },
          ],
        },
      ],
      architecture: [
        { layer: "Ingreso", technology: "Webhook & Gateway API", role: "Ingesta y Rate Limiting" },
        { layer: "Router", technology: "Custom Node/Python Router", role: "Puntuación y Rotación de Claves" },
        { layer: "Workers", technology: "Docker / PM2 Supervisor", role: "Ciclo de Vida de Bots" },
        { layer: "Memoria", technology: "SQLite WAL + Vector DB", role: "Contexto e Historial" },
      ],
    },
    {
      id: "network-infrastructure-tkj",
      number: "03",
      title: "Infraestructura de Red y Seguridad",
      subtitle: "Núcleo TKJ: WireGuard VPN, DNS DoH y Hardening Linux",
      overview:
        "Especialidad base de Redes (TKJ): redes privadas cifradas en malla, resolución DNS privada y endurecimiento de servidores Linux.",
      subfields: [
        {
          title: "Malla VPN y Túneles Zero-Trust",
          description:
            "Redes privadas aisladas que conectan servidores y equipos de desarrollo sin exponer puertos administrativos.",
          features: [
            "Despliegue de WireGuard en espacio de kernel a velocidad gigabit.",
            "Redes overlay Tailscale / ZeroTier para acceso remoto cifrado.",
            "Split-tunneling separando tráfico de control y datos masivos.",
            "Rotación periódica de pares de llaves criptográficas.",
          ],
          specs: [
            { label: "Protocolo", value: "WireGuard (ChaCha20-Poly1305)" },
            { label: "Kernel", value: "Aceleración In-Kernel" },
            { label: "Topología", value: "Malla y Estrella Híbrida" },
          ],
        },
        {
          title: "Filtrado DNS e Infraestructura de Privacidad",
          description:
            "Resolución DNS cifrada con bloqueo centralizado de rastreadores y dominios maliciosos.",
          features: [
            "Resolver recursivo raíz Unbound sin depender del DNS del ISP.",
            "Cifrado DNS-over-HTTPS (DoH) y DNS-over-TLS (DoT) con TLS válido.",
            "Sinkhole centralizado con Pi-hole y AdGuard Home.",
            "Integración con Cloudflare Proxy, Tunnels y reglas de firewall.",
          ],
          specs: [
            { label: "Resolver", value: "Unbound Root Recursive" },
            { label: "Cifrado", value: "DoH (RFC 8484) / DoT (RFC 7858)" },
            { label: "Bloqueos", value: "450,000+ Dominios" },
          ],
        },
        {
          title: "Hardening Linux en Producción",
          description:
            "Servidores Ubuntu/Debian endurecidos con superficie mínima de ataque y observabilidad constante.",
          features: [
            "Firewalls stateful iptables / UFW con política estricta DROP.",
            "Reverse proxy Nginx y Caddy con Let's Encrypt TLS automático y HTTP/2.",
            "Contenedores Docker rootless y supervisión PM2/systemd.",
            "Fail2ban y autenticación SSH exclusiva por llave Ed25519.",
          ],
          specs: [
            { label: "Sistema", value: "Ubuntu Server LTS / Debian Hardened" },
            { label: "Servidor Web", value: "Caddy / Nginx Reverse Proxy" },
            { label: "Política", value: "Strict Stateful Packet Dropping" },
          ],
        },
      ],
      architecture: [
        { layer: "Borde", technology: "Cloudflare & Stateful UFW", role: "Mitigación DDoS y Filtrado" },
        { layer: "Resolución", technology: "Unbound + DoH", role: "Consultas DNS Cifradas" },
        { layer: "Túneles", technology: "WireGuard Kernel Module", role: "Conectividad Zero-Trust" },
        { layer: "Contenedores", technology: "Docker Engine", role: "Sandboxing de Aplicaciones" },
      ],
    },
    {
      id: "financial-markets-telemetry",
      number: "04",
      title: "Telemetría Financiera Cuantitativa",
      subtitle: "Forex Major/Oro, Ciclos Cripto y Lógica Institucional SMC",
      overview:
        "Enfoque cuantitativo basado en reglas para leer mercados globales, centrado en liquidez institucional y gestión asimétrica del riesgo.",
      subfields: [
        {
          title: "Forex y Materias Primas (XAUUSD / Oro)",
          description:
            "Análisis estructural de pares mayores (EURUSD, GBPUSD) y Oro (XAUUSD) en sesiones de Londres y Nueva York.",
          features: [
            "Mapeo de liquidez en apertura de Londres (07–10 UTC) y NY (12–15 UTC).",
            "Detección de barridos de liquidez sobre máximos y mínimos asiáticos.",
            "Lectura de eventos macro de EE. UU. (CPI, NFP, decisiones FOMC).",
            "Ejecución asimétrica exigiendo ratios Riesgo/Beneficio de 1:2.5 a 1:4.",
          ],
          specs: [
            { label: "Activos", value: "XAUUSD, EURUSD, GBPUSD" },
            { label: "Marco", value: "Smart Money Concepts (SMC)" },
            { label: "Sesiones", value: "Solapamiento Londres & NY" },
          ],
        },
        {
          title: "Ciclos de Criptomonedas y Flujos On-Chain",
          description:
            "Seguimiento de ciclos mediante métricas on-chain, flujos en exchanges y huella de órdenes.",
          features: [
            "Análisis del ciclo de 4 años de Bitcoin y rotación global de liquidez.",
            "Monitoreo de entradas/salidas de stablecoins (USDT/USDC) en exchanges.",
            "Orderflow delta y funding rates para evitar apalancamiento excesivo.",
            "Zonas de acumulación a largo plazo mediante perfil de volumen.",
          ],
          specs: [
            { label: "Activos", value: "BTC, ETH, High-Cap Layer 1s" },
            { label: "Métricas", value: "Exchange Netflow & Open Interest" },
            { label: "Modelo", value: "Asignación Estricta de Capital" },
          ],
        },
        {
          title: "Gestión Sistemática del Riesgo",
          description:
            "Protocolo matemático estricto para proteger el capital y mantener estable la curva de equidad.",
          features: [
            "Riesgo fijo limitado a 0.5% - 1.0% del capital por operación.",
            "Invalidación estructural y Stop Loss duro definidos antes de entrar.",
            "Registro estadístico (win-rate, profit factor, max drawdown).",
            "Alertas automáticas vía webhooks de TradingView hacia Telegram.",
          ],
          specs: [
            { label: "Riesgo/Op.", value: "0.5% - 1.0% Fijo" },
            { label: "RR Mínimo", value: "1 : 2.5" },
            { label: "Estilo", value: "Discrecional Basado en Reglas" },
          ],
        },
      ],
      architecture: [
        { layer: "Ingesta", technology: "TradingView & Webhooks", role: "Alertas de Precio en Tiempo Real" },
        { layer: "Análisis", technology: "Python Analytics & SMC", role: "Mapeo de Zonas de Liquidez" },
        { layer: "Riesgo", technology: "Strict Sizing Matrix", role: "Preservación de Capital" },
        { layer: "Bitácora", technology: "SQLite Ledger", role: "Telemetría de Rendimiento" },
      ],
    },
  ],
  ms: [
    {
      id: "minecraft-architecture",
      number: "01",
      title: "Seni Bina Pelayan Permainan",
      subtitle: "Konfigurasi Penuh Minecraft Produksi & Penalaan 20.0 TPS",
      overview:
        "Mereka bentuk, mengkonfigurasi sepenuhnya, dan menyelenggara kluster pelayan Minecraft berkapasiti tinggi pada 20.0 TPS yang stabil dengan perlindungan berlapis serta ekonomi seimbang.",
      subfields: [
        {
          title: "SMP (Survival Multiplayer) Tahap Tinggi",
          description:
            "Pelayan survival moden dengan tuntutan kawasan tanpa konflik, progresi pekerjaan, pasaran pemain dinamik, dan penyegerakan Discord dua hala.",
          features: [
            "Integrasi Towny / Lands bagi pengurusan wilayah pemain bebas griefing.",
            "Ekonomi dinamik seimbang dengan bank berpusat dan kawalan inflasi.",
            "Penyegerakan DiscordSRV masa nyata dengan pengesahan peranan & log konsol.",
            "Grim AntiCheat ramalan paket tanpa positif palsu.",
          ],
          specs: [
            { label: "Sasaran TPS", value: "20.0 / 20.0 Konsisten" },
            { label: "Jarak Pandang", value: "12 Chunks (Tanpa Jatuh Tick)" },
            { label: "Enjin Ekonomi", value: "Vault + SQLite/MariaDB Pool" },
          ],
        },
        {
          title: "Vanilla Berprestasi Tinggi (Paper/Purpur/Folia)",
          description:
            "Pelayan vanilla tanpa mod yang ditala khas bagi menampung ramai pemain tanpa merosakkan mekanik redstone.",
          features: [
            "Penalaan Entity Activation Range dan radius despawn yang tepat.",
            "Pemuatan chunk tak segerak dan penyimpanan dunia luar benang utama.",
            "Bendera JVM Aikar mengekalkan jeda GC di bawah 8.5 ms.",
            "Audit telemetri Spark berkala untuk mengesan latensi milisaat setiap tick.",
          ],
          specs: [
            { label: "Cabang Pelayan", value: "Purpur / Folia Berbilang Utas" },
            { label: "Jeda GC", value: "< 8.5 ms Maks" },
            { label: "Enjin Redstone", value: "Alternate Current / Eigencraft" },
          ],
        },
        {
          title: "Saluran Tersuai One-Block Skyblock",
          description:
            "Mod permainan progresif di mana satu blok berevolusi mengikut fasa perlombongan, lengkap dengan penjana pulau, minion dan peti tersuai.",
          features: [
            "12 fasa progresi terstruktur dengan jadual ganjaran & mob unik.",
            "Menu GUI interaktif DeluxeMenus dengan semakan izin & baki masa nyata.",
            "Animasi peti tersuai dengan kebarangkalian rawak yang adil.",
            "Penyegerakan kedudukan pulau langsung ke pangkalan data teragih.",
          ],
          specs: [
            { label: "Fasa Progresi", value: "12 Epok Berperingkat" },
            { label: "Enjin Menu", value: "DeluxeMenus GUI Reaktif" },
            { label: "Storan Data", value: "Redis + MariaDB Async" },
          ],
        },
      ],
      architecture: [
        { layer: "Proksi Tepi", technology: "Velocity Proxy", role: "Mitigasi DDoS & Imbangan Beban" },
        { layer: "Logik Permainan", technology: "Purpur / Folia", role: "Pemprosesan Tick Dioptimum" },
        { layer: "Kebenaran", technology: "LuckPerms", role: "Pewarisan Ketat & Skop Konteks" },
        { layer: "Storan", technology: "MariaDB + Redis", role: "Penyegerakan Status Tak Segerak" },
        { layer: "Sandaran", technology: "Systemd + rclone", role: "Snapshot Off-Site Automatik" },
      ],
    },
    {
      id: "ai-llm-automation",
      number: "02",
      title: "AI, LLM & Automasi Aliran Kerja",
      subtitle: "Orkestrasi Berbilang Model & Ejen Autonomi",
      overview:
        "Membina infrastruktur pembantu pintar, penghala berbilang model dengan failover automatik, serta saluran automasi berterusan 24/7.",
      subfields: [
        {
          title: "Penghala & Gerbang LLM Pelbagai Penyedia",
          description:
            "Penghala proksi yang menggabungkan OpenAI, Gemini, Groq, OpenRouter, dan 9Router dengan pusingan kunci API automatik.",
          features: [
            "Pemeriksaan kesihatan & pemarkahan latensi automatik bagi setiap model.",
            "Failover berperingkat menukar trafik dalam < 250 ms apabila dihadkan.",
            "Analitik penggunaan token dan penghuraian penstriman SSE masa nyata.",
            "Pengasingan kelayakan API yang selamat melalui persekitaran terpencil.",
          ],
          specs: [
            { label: "Penyedia", value: "OpenAI, Gemini, Groq, 9Router" },
            { label: "Latensi Failover", value: "< 250 ms" },
            { label: "Penstriman", value: "SSE (Server-Sent Events)" },
          ],
        },
        {
          title: "Ejen Pembangun Autonomi & Pekerja Bot",
          description:
            "Ejen autonomi dan bot penyelia yang mengautomasi tugas pentadbiran, pemantauan log, serta interaksi Telegram dan WhatsApp.",
          features: [
            "Penyelia dwi-bot (Telegram grammY & WhatsApp Baileys) dalam satu runtime.",
            "Mula semula automatik backoff bebas bagi mengekalkan operasi 24/7.",
            "Saluran tool-calling berstruktur dengan pengesahan pelaksanaan.",
            "Storan konteks pantas menggunakan mod SQLite WAL.",
          ],
          specs: [
            { label: "Telegram", value: "Rangka Kerja grammY" },
            { label: "WhatsApp", value: "Baileys Multi-Device Socket" },
            { label: "Storan", value: "SQLite WAL Mode" },
          ],
        },
      ],
      architecture: [
        { layer: "Masukan", technology: "Webhook & Gateway API", role: "Pengambilan Trafik & Had Kadar" },
        { layer: "Penghala", technology: "Custom Node/Python Router", role: "Pemarkahan & Pusingan Kunci" },
        { layer: "Pekerja", technology: "Docker / PM2 Supervisor", role: "Kitaran Hayat Bot Autonomi" },
        { layer: "Memori", technology: "SQLite WAL + Vector DB", role: "Memori Konteks & Perbualan" },
      ],
    },
    {
      id: "network-infrastructure-tkj",
      number: "03",
      title: "Infrastruktur Rangkaian & Keselamatan",
      subtitle: "Teras TKJ: WireGuard VPN, DNS DoH & Hardening Linux",
      overview:
        "Kepakaran teras Teknik Komputer dan Jaringan (TKJ): rangkaian peribadi tersulit, resolusi DNS bebas intipan, dan pengukuhan pelayan Linux produksi.",
      subfields: [
        {
          title: "Rangkaian Mesh VPN & Terowong Zero-Trust",
          description:
            "Rangkaian peribadi terasing menghubungkan pelayan dan mesin pembangun tanpa mendedahkan port pentadbir ke internet umum.",
          features: [
            "Pemasangan WireGuard VPN di ruang kernel untuk kelajuan hampir gigabit.",
            "Rangkaian tindanan Tailscale / ZeroTier untuk akses jauh tersulit.",
            "Penghalaan split-tunneling memisahkan trafik kawalan dan data besar.",
            "Pusingan pasangan kunci kriptografi secara berkala.",
          ],
          specs: [
            { label: "Protokol", value: "WireGuard (ChaCha20-Poly1305)" },
            { label: "Beban Kernel", value: "Pecutan Dalam Kernel" },
            { label: "Topologi", value: "Hibrid Mesh & Bintang" },
          ],
        },
        {
          title: "Penapisan DNS & Infrastruktur Privasi",
          description:
            "Sistem resolusi domain tersulit yang menyekat penjejak dan perisian hasad terus di pintu gerbang.",
          features: [
            "Resolver rekursif akar Unbound untuk bebas sepenuhnya daripada DNS ISP.",
            "Penyulitan DNS-over-HTTPS (DoH) dan DNS-over-TLS (DoT) dengan sijil TLS sah.",
            "Sinkhole berpusat melalui Pi-hole dan AdGuard Home.",
            "Integrasi proksi tepi Cloudflare, terowong, dan peraturan firewall tersuai.",
          ],
          specs: [
            { label: "Resolver", value: "Unbound Root Recursive" },
            { label: "Penyulitan", value: "DoH (RFC 8484) / DoT (RFC 7858)" },
            { label: "Skala Sekatan", value: "450,000+ Domain Berbahaya" },
          ],
        },
        {
          title: "Hardening Linux Produksi",
          description:
            "Persekitaran VPS Ubuntu/Debian sedia produksi dengan permukaan serangan minimum dan pemantauan berterusan.",
          features: [
            "Tembok api iptables / UFW stateful ketat dengan dasar lalai DROP.",
            "Proksi terbalik Nginx & Caddy dengan TLS Let's Encrypt automatik & HTTP/2.",
            "Pengasingan kontena Docker rootless dan pengawasan PM2/systemd.",
            "Fail2ban dan pengesahan kunci SSH Ed25519 menentang serangan brute-force.",
          ],
          specs: [
            { label: "Sistem Operasi", value: "Ubuntu Server LTS / Debian Hardened" },
            { label: "Pelayan Web", value: "Caddy Server / Nginx Reverse Proxy" },
            { label: "Dasar", value: "Strict Stateful Packet Dropping" },
          ],
        },
      ],
      architecture: [
        { layer: "Keselamatan Tepi", technology: "Cloudflare & Stateful UFW", role: "Penyerap DDoS & Penapis Port" },
        { layer: "Resolusi", technology: "Unbound + DoH", role: "Pertanyaan DNS Tersulit" },
        { layer: "Terowong", technology: "WireGuard Kernel Module", role: "Sambungan Zero-Trust" },
        { layer: "Hos Kontena", technology: "Docker Engine", role: "Pengasingan Aplikasi" },
      ],
    },
    {
      id: "financial-markets-telemetry",
      number: "04",
      title: "Telemetri Kuantitatif Pasaran Kewangan",
      subtitle: "Forex Utama/Emas, Kitaran Kripto & Logik Institusi SMC",
      overview:
        "Pendekatan kuantitatif berdisiplin berasaskan peraturan untuk membaca pergerakan pasaran global—fokus pada kecairan institusi dan pengurusan risiko asimetri.",
      subfields: [
        {
          title: "Forex & Komoditi (XAUUSD / Emas)",
          description:
            "Analisis struktur pasaran pasangan utama (EURUSD, GBPUSD) dan Emas (XAUUSD) merentas sesi London & New York.",
          features: [
            "Pemetaan kecairan pembukaan London (07–10 UTC) dan New York (12–15 UTC).",
            "Pengesanan sapuan kecairan institusi di paras tinggi/rendah sesi Asia.",
            "Analisis impak data makroekonomi AS (CPI, NFP, keputusan kadar FOMC).",
            "Pelaksanaan asimetri ketat dengan nisbah Risiko-Ganjaran minimum 1:2.5 hingga 1:4.",
          ],
          specs: [
            { label: "Aset Utama", value: "XAUUSD, EURUSD, GBPUSD" },
            { label: "Rangka Kerja", value: "Smart Money Concepts (SMC)" },
            { label: "Sesi Utama", value: "Pertindihan London & NY" },
          ],
        },
        {
          title: "Kitaran Pasaran Kripto & Aliran On-Chain",
          description:
            "Pemantauan kitaran aset digital melalui metrik on-chain, aliran keluar-masuk bursa dan jejak buku pesanan.",
          features: [
            "Analisis kitaran 4 tahun Bitcoin (Halving) dan pusingan kecairan global.",
            "Penjejakan aliran masuk/keluar stablecoin (USDT/USDC) di bursa spot & derivatif.",
            "Delta aliran pesanan dan kadar pendanaan bagi mengelak leveraj berlebihan.",
            "Zon pengumpulan jangka panjang berpandukan profil volum.",
          ],
          specs: [
            { label: "Aset Teras", value: "BTC, ETH, High-Cap Layer 1s" },
            { label: "Metrik", value: "Exchange Netflow & Open Interest" },
            { label: "Model Risiko", value: "Peruntukan Modal Ketat" },
          ],
        },
        {
          title: "Pengurusan Risiko Sistematik",
          description:
            "Protokol disiplin matematik bagi melindungi modal dan mengekalkan pertumbuhan ekuiti yang stabil.",
          features: [
            "Had risiko tetap 0.5% - 1.0% daripada jumlah modal setiap dagangan.",
            "Titik pembatalan struktur / Stop Loss keras ditetapkan sebelum masuk posisi.",
            "Rekod jurnal berasaskan data (kadar kemenangan, faktor untung, drawdown maksimum).",
            "Amaran webhook TradingView automatik terus ke Telegram.",
          ],
          specs: [
            { label: "Risiko/Dagangan", value: "0.5% - 1.0% Tetap" },
            { label: "Nisbah Min RR", value: "1 : 2.5" },
            { label: "Gaya", value: "Berasaskan Peraturan Ketat" },
          ],
        },
      ],
      architecture: [
        { layer: "Pengambilan Data", technology: "TradingView & Webhooks", role: "Amaran Harga Masa Nyata" },
        { layer: "Lapisan Analisis", technology: "Python Analytics & SMC", role: "Pemetaan Zon Kecairan" },
        { layer: "Enjin Risiko", technology: "Strict Sizing Matrix", role: "Perlindungan Modal" },
        { layer: "Jurnal", technology: "SQLite Ledger Berstruktur", role: "Telemetri Prestasi" },
      ],
    },
  ],
};
