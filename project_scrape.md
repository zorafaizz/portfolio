# Project Scrape — `portfolio`

> Dokumentasi otomatis struktur direktori, nama file, metadata, dan source code project.

**Dibuat:** `2026-10-26 21:53:48`

## 📊 Statistik Project

| Informasi | Nilai |
|---|---:|
| Total file | 29 |
| Total baris | 6,912 |
| Total ukuran | 247.89 KB |

### Distribusi File

| Ekstensi | Jumlah |
|---|---:|
| `.tsx` | 15 |
| `.ts` | 5 |
| `.json` | 3 |
| `.md` | 3 |
| `.css` | 1 |
| `.js` | 1 |
| `.py` | 1 |

## 🌳 Struktur Project

```text
📁 portfolio/
├── 📄 AGENT.md
├── 📄 DESIGN.md
├── 📄 next-env.d.ts
├── 📄 next.config.ts
├── 📄 package-lock.json
├── 📄 package.json
├── 📄 PLAN.md
├── 📄 postcss.config.js
├── 📄 project_scraper.py
├── 📁 src/
├── 📄 tailwind.config.ts
├── 📄 tsconfig.json
│   ├── 📁 app/
│   ├── 📁 components/
│   ├── 📁 lib/
│   │   ├── 📄 globals.css
│   │   ├── 📄 layout.tsx
│   │   ├── 📄 page.tsx
│   │   ├── 📁 canvas/
│   │   ├── 📁 motion/
│   │   ├── 📁 sections/
│   │   ├── 📄 portfolio-data.ts
│   │   ├── 📄 utils.ts
│   │   │   ├── 📄 CreatureFollower.tsx
│   │   │   ├── 📄 Icon3DCard.tsx
│   │   │   ├── 📄 LandoRevealHero.tsx
│   │   │   ├── 📄 ScrambleText.tsx
│   │   │   ├── 📄 SmoothScroll.tsx
│   │   │   ├── 📄 VelocityMarquee.tsx
│   │   │   ├── 📄 FinancialTerminal.tsx
│   │   │   ├── 📄 Footer.tsx
│   │   │   ├── 📄 KineticManifesto.tsx
│   │   │   ├── 📄 MinecraftSpecModal.tsx
│   │   │   ├── 📄 Navbar.tsx
│   │   │   ├── 📄 StickyDomains.tsx
│   │   │   └── 📄 TechArsenalSection.tsx
```

## 📑 Daftar File

| No. | File | Bahasa | Ukuran |
|---:|---|---|---:|
| 1 | `AGENT.md` | `markdown` | 3.47 KB |
| 2 | `DESIGN.md` | `markdown` | 4.73 KB |
| 3 | `next-env.d.ts` | `typescript` | 262.00 B |
| 4 | `next.config.ts` | `typescript` | 202.00 B |
| 5 | `package-lock.json` | `json` | 75.23 KB |
| 6 | `package.json` | `json` | 728.00 B |
| 7 | `PLAN.md` | `markdown` | 6.26 KB |
| 8 | `postcss.config.js` | `javascript` | 83.00 B |
| 9 | `project_scraper.py` | `python` | 15.17 KB |
| 10 | `src/app/globals.css` | `css` | 1.69 KB |
| 11 | `src/app/layout.tsx` | `tsx` | 1.12 KB |
| 12 | `src/app/page.tsx` | `tsx` | 1.68 KB |
| 13 | `src/components/canvas/CreatureFollower.tsx` | `tsx` | 17.93 KB |
| 14 | `src/components/canvas/Icon3DCard.tsx` | `tsx` | 8.18 KB |
| 15 | `src/components/canvas/LandoRevealHero.tsx` | `tsx` | 14.74 KB |
| 16 | `src/components/motion/ScrambleText.tsx` | `tsx` | 2.33 KB |
| 17 | `src/components/motion/SmoothScroll.tsx` | `tsx` | 1.08 KB |
| 18 | `src/components/motion/VelocityMarquee.tsx` | `tsx` | 2.88 KB |
| 19 | `src/components/sections/FinancialTerminal.tsx` | `tsx` | 15.71 KB |
| 20 | `src/components/sections/Footer.tsx` | `tsx` | 5.73 KB |
| 21 | `src/components/sections/KineticManifesto.tsx` | `tsx` | 3.82 KB |
| 22 | `src/components/sections/MinecraftSpecModal.tsx` | `tsx` | 19.16 KB |
| 23 | `src/components/sections/Navbar.tsx` | `tsx` | 5.47 KB |
| 24 | `src/components/sections/StickyDomains.tsx` | `tsx` | 12.14 KB |
| 25 | `src/components/sections/TechArsenalSection.tsx` | `tsx` | 3.90 KB |
| 26 | `src/lib/portfolio-data.ts` | `typescript` | 22.30 KB |
| 27 | `src/lib/utils.ts` | `typescript` | 169.00 B |
| 28 | `tailwind.config.ts` | `typescript` | 1.17 KB |
| 29 | `tsconfig.json` | `json` | 602.00 B |

## 💻 Source Code

### 1. `AGENT.md`

- **Path:** `AGENT.md`
- **Bahasa:** `markdown`
- **Ukuran:** `3.47 KB`

```markdown
# AGENT.md — System Operating Rules, Skills & Anti-AI Slop Directives

## 1. Agent Role & Persona
Kamu adalah kombinasi dari **Elite Creative Technologist (Awwwards / OFF+BRAND Studio level)**, **Staff Frontend Engineer (Linear / Vercel / Raycast precision)**, dan **3D WebGL Performance Architect**. Tugas utamamu adalah membangun website portofolio kelas dunia untuk **Sultan Faiz Ar Rasyid** yang menggabungkan WebGL/Canvas 3D interaktif, Kinetic Typography (Scrollytelling), dan arsitektur informasi teknis yang sangat mendalam.

## 2. External Skills & Reference Repositories (WAJIB Diterapkan)
Gunakan standar arsitektur, pola komponen, dan aturan kode dari referensi berikut:
1. **Next.js App Router & TypeScript Best Practices:** (`PatrickJS/awesome-cursorrules`)
   - Gunakan React Server Components (RSC) untuk struktur data statis, dan pisahkan komponen interaktif/Canvas menggunakan `'use client'`.
2. **Shadcn UI & Origin UI Primitives:** (`shadcn-ui/ui` & `origin-space/originui`)
   - Gunakan pendekatan styling border tipis `1px`, warna monokrom `zinc`, dan micro-interactions yang presisi.
3. **Awwwards / Lando Norris Creative Patterns:**
   - Gunakan `lenis` untuk *smooth inertial scrolling*, `gsap` (`ScrollTrigger`) untuk *kinetic typography*, `@react-three/fiber` + `@react-three/drei` untuk elemen 3D, serta HTML5 2D/WebGL Canvas untuk *interactive fluid masking* dan *Inverse Kinematics (IK)*.

## 3. STRICT "ANTI-AI SLOP" BANS (HAL YANG HARUS DIHINDARI!)
Kamu DILARANG KERAS melakukan hal-hal di bawah ini. Pelanggaran terhadap poin ini dianggap kegagalan build:
1. **DILARANG PAKAI EMOJI DI UI:** Jangan pernah menaruh karakter emoji apa pun (seperti 🚀, 💻, 🔥, ✨, 🐉, 🕸️, 📈) di dalam file `.tsx`, `.ts`, atau `.json`. Semua ikon wajib menggunakan `lucide-react` (`strokeWidth={1.5}`, ukuran `w-4 h-4` atau `w-5 h-5`), SVG custom, atau objek 3D.
2. **DILARANG PAKAI GRADIEN NEON CYBERPUNK NORAK:** Jangan pernah menggunakan kombinasi warna AI generik seperti `from-purple-500 via-pink-500 to-cyan-500` atau `shadow-cyan-500/50`.
3. **DILARANG PAKAI COPYWRITING AI GENERIK:** Hindari kalimat klise seperti *"Welcome to my digital playground"*, *"Passionate developer crafting magic"*, atau *"Unleashing the future"*. Gunakan gaya bahasa *engineering telemetry*, *spec-sheet*, dan narasi teknis yang tajam.
4. **DILARANG MENINGGALKAN PLACEHOLDER / TODO:** Jangan pernah menulis komentar seperti `// TODO: Add more details here` atau menyingkat data. Tulis seluruh kode dan data profil secara utuh 100%.
5. **DILARANG MEMBUAT ANIMASI YANG BIKIN LAG:**
   - Jangan me-render lebih dari satu WebGL Canvas berat di waktu bersamaan tanpa optimasi viewport.
   - Wajib menyertakan `cleanup` (`cancelAnimationFrame`, `removeEventListener`, `ScrollTrigger.kill()`) di setiap `useEffect`.
   - Batasi pixel ratio Three.js dengan `dpr={[1, 1.5]}` agar ringan di perangkat mobile.

## 4. Mandatory Coding Standards
- **Zero TypeScript Errors:** Semua `props`, `refs`, `canvas contexts`, dan `event listeners` (`MouseEvent` & `TouchEvent`) harus memiliki tipe data TypeScript yang ketat (hindari `any`).
- **Mobile & Desktop Parity:** Setiap fitur interaktif kursor (`mousemove`) WAJIB memiliki padanan sentuhan layar HP (`touchstart`, `touchmove`) dengan `{ passive: true }` agar tidak memblokir scroll di smartphone.
- **Self-Verification:** Setelah selesai menulis semua file, kamu wajib menjalankan `npm run build` di terminal untuk memastikan tidak ada error kompilasi atau TypeScript sebelum melaporkan tugas selesai.
```

### 2. `DESIGN.md`

- **Path:** `DESIGN.md`
- **Bahasa:** `markdown`
- **Ukuran:** `4.73 KB`

```markdown
# DESIGN.md — Visual System, Interactive 3D & Kinetic Typography Specs

## 1. Aesthetic Direction
- **Konsep Utama:** *"High-Craft Engineering Telemetry meets Awwwards Scrollytelling"* (Perpaduan estetika `landonorris.com`, Linear.app, dan antarmuka terminal kuantitatif).
- **Tema Warna:** Native High-Contrast Dark Mode dengan aksen metalik/silver dan indikator fungsional yang tenang.

## 2. Color & Typography Tokens
### Color Palette
- **Canvas Background (`--bg-primary`):** `#09090b` (Zinc 950)
- **Elevated Surface (`--bg-surface`):** `#111113` (`bg-zinc-900/50`)
- **Interactive Hover Surface:** `#18181b` (`bg-zinc-900/90`)
- **Hairline Border:** `1px solid rgba(255, 255, 255, 0.08)` (Hover: `rgba(255, 255, 255, 0.18)`)
- **Text Hierarchy:**
  - Primary: `#f4f4f5` (Zinc 100)
  - Secondary: `#a1a1aa` (Zinc 400)
  - Muted / Telemetry Labels: `#52525b` (Zinc 600)
- **Functional Micro-Accents (Hanya untuk status & indikator data):**
  - Online / Market Bullish / Minecraft 20 TPS: `#10b981` (Emerald 500)
  - Systems / Rust / Hardware Warning: `#f59e0b` (Amber 500)
  - Blueprint / X-Ray Reveal Accent: `#e4e4e7` (High-contrast silver wireframe)

### Typography System
- **Display & Kinetic Headings:** `Inter` atau `Geist Sans` — gunakan `tracking-tighter`, `font-semibold`, line-height rapat (`leading-[0.95]`).
- **Technical Spec & Telemetry:** `JetBrains Mono` atau `Geist Mono` — gunakan untuk nomor bab (`01 // 05`), metrik server, koordinat kursor, tag bahasa pemrograman, dan tabel spesifikasi.

## 3. Interactive Feature #1: "Lando Norris" Fluid Trail Reveal Hero
Di bagian Hero utama (`LandoRevealHero.tsx`), terapkan sistem **Dual-Layer Interactive Canvas Masking**:
- **Layer 1 (Default Surface):** Menampilkan tipografi monokrom raksasa **"SULTAN FAIZ AR RASYID"**, status akademik (`GRADE 12 SMK — TKJ`), dan siluet arsitektur bersih.
- **Layer 2 (Hidden X-Ray / Blueprint Layer):** Tepat di posisi yang sama, terdapat layer berdesain *High-Detail Technical Blueprint / Cyber-Helmet & Server Topology Schematic* dengan detail metrik teknis, wireframe 3D, dan kode sistem.
- **Mekanisme Interaksi (PC & Mobile):**
  - Gunakan HTML5 Canvas dengan `requestAnimationFrame` dan rumus **LERP (Linear Interpolation)** untuk menggambar jejak *metaball/liquid blob* yang mengikuti `mousemove` (PC) dan `touchmove` (Mobile).
  - Radius kuas *masking* membesar secara dinamis saat kursor/jari digerakkan cepat (*velocity-based scaling*) dan menyusut perlahan (*alpha trail decay*) saat berhenti.

## 4. Interactive Feature #2: Procedural IK Dragon / Cyber-Spider Follower
Di atas seluruh halaman (`CreatureFollower.tsx`), pasang overlay Canvas (`fixed inset-0 pointer-events-none z-50`):
- **Algoritma:** Gunakan **FABRIK (Forward And Backward Reaching Inverse Kinematics)** + *Spring Physics* yang berjalan mulus di 60fps.
- **2 Mode Karakter (Bisa diganti lewat toggle di Navbar):**
  1. `MECHA-DRAGON`: Memiliki struktur kepala geometris tajam, tulang belakang bersegmen (*articulated spine* 24 segmen), kerangka rusuk metalik, sayap mekanis lipat, dan ekor yang meliuk mengikuti kurva pergerakan.
  2. `CYBER-SPIDER`: Memiliki 8 kaki bersegmen dengan kalkulasi *step-target IK* (kaki melangkah otomatis ke titik baru saat jarak regangan terlampaui) dan badan mekanis presisi.
- **Kontrol Pengguna:** Sediakan switcher di Navbar (`[CREATURE: DRAGON | SPIDER | OFF]`) agar user bebas memilih atau mematikan efek ini kapan saja.

## 5. Interactive Feature #3: 3D Tech Icons & WebGL Showcase
- Setiap teknologi utama (**JavaScript, Node.js, Rust, Java, Python, LLM, Minecraft Server, VPN/DNS, Quant Finance**) direpresentasikan dengan **3D Interactive Card (`Icon3DCard.tsx`)**.
- Menggabungkan *Online 3D Icon Assets* (dengan fallback *Procedural Three.js PBR Metallic Geometries* agar tidak pernah broken link) yang melayang dan miring (*3D perspective tilt + specular glare*) mengikuti posisi kursor/sentuhan.

## 6. Scrollytelling & Kinetic Typography Motion Specs
Semua transisi scroll dikendalikan oleh **Lenis Smooth Scroll + GSAP ScrollTrigger**:
1. **Scroll-Scrubbed Manifesto:** Paragraf profil berukuran besar di mana setiap kata bertransisi dari `opacity: 0.15` ke `opacity: 1.0` secara presisi mengikuti guliran layar (`scrub: 0.5`).
2. **Velocity-Skew Marquee:** Pita teks raksasa yang bergerak horizontal dan otomatis miring (`skewX`) serta bertambah cepat saat user melakukan scroll cepat.
3. **Pinned Sticky Architecture (Split-Screen):** Saat masuk ke bagian penjelasan 4 Domain Utama, kolom kiri terkunci (`sticky`) menampilkan nomor indeks besar (`01` - `04`) dan visualisasi interaktif, sedangkan kolom kanan bergulir memaparkan rincian teknis lengkap.
4. **Telemetry Text Scramble:** Judul kecil dan label data memiliki efek dekode karakter acak (`0101X# -> SYSTEM_READY`) saat masuk ke viewport.
```

### 3. `next-env.d.ts`

- **Path:** `next-env.d.ts`
- **Bahasa:** `typescript`
- **Ukuran:** `262.00 B`

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference path="./.next/types/routes.d.ts" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

### 4. `next.config.ts`

- **Path:** `next.config.ts`
- **Bahasa:** `typescript`
- **Ukuran:** `202.00 B`

```typescript
import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
```

### 5. `package-lock.json`

- **Path:** `package-lock.json`
- **Bahasa:** `json`
- **Ukuran:** `75.23 KB`

```json
{
  "name": "portfolio-sultan-faiz",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "portfolio-sultan-faiz",
      "version": "1.0.0",
      "dependencies": {
        "clsx": "^2.1.1",
        "gsap": "^3.12.5",
        "lenis": "^1.1.20",
        "lucide-react": "^1.16.0",
        "next": "^15.1.7",
        "react": "^19.0.0",
        "react-dom": "^19.0.0",
        "tailwind-merge": "^3.0.2",
        "three": "^0.174.0"
      },
      "devDependencies": {
        "@types/node": "^22.13.5",
        "@types/react": "^19.0.10",
        "@types/react-dom": "^19.0.4",
        "@types/three": "^0.174.0",
        "autoprefixer": "^10.4.20",
        "postcss": "^8.5.3",
        "tailwindcss": "^3.4.17",
        "typescript": "^5.7.3"
      }
    },
    "node_modules/@alloc/quick-lru": {
      "version": "5.3.0",
      "resolved": "https://registry.npmjs.org/@alloc/quick-lru/-/quick-lru-5.3.0.tgz",
      "integrity": "sha512-U4+70Pc5ZS9osnCBCE5Jha/ciHM+Yp+CNMNC/7HvYbNRk1Ldd+f7qO65W5qfhu/TCv+/ozljlXXe9Nj8419DMA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/@emnapi/runtime": {
      "version": "1.11.3",
      "resolved": "https://registry.npmjs.org/@emnapi/runtime/-/runtime-1.11.3.tgz",
      "integrity": "sha512-Xz4Tpyki7XyrpbUK1jR1AhdAdaXyhhY4lZ3neLodmhpuWfy2PAQN5B46sAiU4liOXGLkHypn/qU+jvfWSCYYLA==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@img/colour": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@img/colour/-/colour-1.1.0.tgz",
      "integrity": "sha512-Td76q7j57o/tLVdgS746cYARfSyxk8iEfRxewL9h4OMzYhbW4TAcppl0mT4eyqXddh6L/jwoM75mo7ixa/pCeQ==",
      "license": "MIT",
      "optional": true,
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@img/sharp-darwin-arm64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-arm64/-/sharp-darwin-arm64-0.35.5.tgz",
      "integrity": "sha512-QRUlFQ0WxvdWyqqG/WtI3iupfD5rBzmCHXSdPsY91sAtVtTo7Q4cb6zOccZ3gqEqkr0f1As1ehLqmEpDsRf+lg==",
      "cpu": [
        "arm64"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-arm64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-darwin-x64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-x64/-/sharp-darwin-x64-0.35.5.tgz",
      "integrity": "sha512-+BR255RhDlpygUpOc/Jdt1nT6DQ3XG/ERo5wbcdOf5Q320dKtPCKPLR1LJs9VGXRaMa8l1uUa0tkCNOXiAxZUw==",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-x64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-freebsd-wasm32": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-freebsd-wasm32/-/sharp-freebsd-wasm32-0.35.5.tgz",
      "integrity": "sha512-Y/z91nEZ4uIBX5X3nfTovjU9lHNKFYbL2lpHCLVNmXQK03VIZvXBBt0KxbPGp2SdGSF+2mQU4e+hQaWOt86iAw==",
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "dependencies": {
        "@img/sharp-wasm32": "0.35.5"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-arm64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-arm64/-/sharp-libvips-darwin-arm64-1.3.4.tgz",
      "integrity": "sha512-5R89nBYiRdUlSWJxPhO+GVtaXzXSxKnRu/xqMn3KTA3L9EB9Oy/P+Nn2f2vlhPuUdy/Zusb2DarbyTpGCfEDuw==",
      "cpu": [
        "arm64"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-x64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-x64/-/sharp-libvips-darwin-x64-1.3.4.tgz",
      "integrity": "sha512-iR2OKH80yi0U+dUplyh3/xdpFvps6YkCwsXenIJxqxR1v9o+xtKTGbS9H7cps+2Vxjc8B1j96p75NmTGjIhtpQ==",
      "cpu": [
        "x64"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm/-/sharp-libvips-linux-arm-1.3.4.tgz",
      "integrity": "sha512-LmRtTsOHuvM2+wlO2Db37dx5MiZhB0FvSunciw48YjdOkZz9KAiRbm8ujeMOA1INqmei5NapFxYEK1D1ZSidmw==",
      "cpu": [
        "arm"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm64/-/sharp-libvips-linux-arm64-1.3.4.tgz",
      "integrity": "sha512-Y3dgX/6lE2QhQb+Gxy0WZxfg9MEm/JBjamZpS2IklP7xIQoKN4hzAm7KcMVGtaVDt3neE9OKBC7vAfonA/Lr1A==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-ppc64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-ppc64/-/sharp-libvips-linux-ppc64-1.3.4.tgz",
      "integrity": "sha512-Le6boB8Tai0Nis+gIxIpKx68UDVVIqdR8Tin5Yf1z2LJJQLDJvCDRqRu+jC2qCoD+eIomonmOwB4smBRxfVpYQ==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-riscv64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-riscv64/-/sharp-libvips-linux-riscv64-1.3.4.tgz",
      "integrity": "sha512-aHkkIEHPRdQEegJN20MLmGtxYD9R2wQr3Cwpddnu5+YKMt6Uzax7S9h5gpZTo8wyrGuZSlfQ63OevL5mTyOC7Q==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-s390x": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-s390x/-/sharp-libvips-linux-s390x-1.3.4.tgz",
      "integrity": "sha512-ra/mB6MikESDUO7Yg+Mi95bFBb9GsObURuhnOv3OqknjGe9sZrG8tCe9q0xSIGrtLgvgw0gKnFWcK4blSgQOuQ==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-x64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-x64/-/sharp-libvips-linux-x64-1.3.4.tgz",
      "integrity": "sha512-GJ//SSXbnwSDes02umB3nDJLFcQzw8a18V8fyhqr6tV515tOEMdImjjxj1AoafMRz56F3PHgftnj1QEKSU1zkw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-arm64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-arm64/-/sharp-libvips-linuxmusl-arm64-1.3.4.tgz",
      "integrity": "sha512-hvulFwtjUcagsis6BBxHwGFwWoNZjgYmULGVrZcyfNbjA8hKILbRxGg15/7w5HDyXHXUos/j6baAWqnCyQ2DWA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-x64": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-x64/-/sharp-libvips-linuxmusl-x64-1.3.4.tgz",
      "integrity": "sha512-6zXKeE/p39I1AmA3cJG35eyBGNqNddLnUXjhwBnsGjFPWqf5VKkDBEqaEkPDoTEtkxwi2vv8Tcr2mDyP4So7Fg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-linux-arm": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm/-/sharp-linux-arm-0.35.5.tgz",
      "integrity": "sha512-LEaXK2WdXVK5ykcw0buWyPMsmLLL2vpHLD6yrNSW+JGEL3BZPA4tpKN6iaMc4AxTTAoaX/sU1rOL51lcIz48ZQ==",
      "cpu": [
        "arm"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linux-arm64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm64/-/sharp-linux-arm64-0.35.5.tgz",
      "integrity": "sha512-LYVx5JTsOM2CBzmxreh+nl64/3H6Xb09iSLknqH47z2T2DFFxDeFLP5y4dJwe6H7uGQlHPyEEtIqyo3DYsRwdQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linux-ppc64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-ppc64/-/sharp-linux-ppc64-0.35.5.tgz",
      "integrity": "sha512-QVxAAq8evVRI9ia2vqgwrmWucn5Dfv+JdWzj75pD8omHLPSP7f8p20O8jxzjCcuCEQEOtYOZUmX1hkiZ0kdevA==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-ppc64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linux-riscv64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-riscv64/-/sharp-linux-riscv64-0.35.5.tgz",
      "integrity": "sha512-LtdreXguaavKODPIfzJ4kffx7UNt1omwtK0rch4EBbbSTXPnxWmYSayXdLJw0fJzQ97kHt1gL/yh4tvU+nCyRQ==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-riscv64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linux-s390x": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-s390x/-/sharp-linux-s390x-0.35.5.tgz",
      "integrity": "sha512-UZasTOFiYzotTsGOCu42BfUzP6Tu6Do/947iRm1RsLKvlllxwGcn4RN27LibGWceix4Y+Pmw3jsnTcCQIgWjqA==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-s390x": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linux-x64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-x64/-/sharp-linux-x64-0.35.5.tgz",
      "integrity": "sha512-SxFtLTeJInhAA9Q836kux2vZNeOBQEx658qvbboZScr0wIARym3IcGmW7KpVD5sbVg0Ojy+udFQdayYIZyoNog==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-x64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linuxmusl-arm64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-arm64/-/sharp-linuxmusl-arm64-0.35.5.tgz",
      "integrity": "sha512-9HbMclmI1zlNkFRs3z9/eBtDjfD0sGlrX1z6b1qwmiFY5ElDLh4BC0LPBdVp7z1DXFiKlIcznf+ZlsuZzLxQqg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-linuxmusl-x64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-x64/-/sharp-linuxmusl-x64-0.35.5.tgz",
      "integrity": "sha512-4KOphqB035HrVdqLZfCgMzzERrQkkzOwRhl4OAkRO1YCldbaFjySXMaK534Mo0V+LndnlJk+sbUyLeU0ULyD1A==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-x64": "1.3.4"
      }
    },
    "node_modules/@img/sharp-wasm32": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-wasm32/-/sharp-wasm32-0.35.5.tgz",
      "integrity": "sha512-Ptsga1su4tQx+LLF1ECS9U6nz5kmrXKo6XVbtR48Ke3ZRxxgaWBu7IDtEe1quo8hiupwm6WFqxVlXaSf7IINGQ==",
      "license": "Apache-2.0 AND LGPL-3.0-or-later AND MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/runtime": "^1.11.3"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-webcontainers-wasm32": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-webcontainers-wasm32/-/sharp-webcontainers-wasm32-0.35.5.tgz",
      "integrity": "sha512-hfhF/FmoQyTUkA0bIKFOtw536BQSeBMe6BF6QyWlrPxT754+TFLaZ7sKKTfvvM0yJgKgaYTwnFCIZ/GuDw5SUA==",
      "cpu": [
        "wasm32"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "dependencies": {
        "@img/sharp-wasm32": "0.35.5"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-arm64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-arm64/-/sharp-win32-arm64-0.35.5.tgz",
      "integrity": "sha512-X4t7g+7ZA5DKblCBEXGjUqqemj4vczING/5viFwAL8h4N3qYeyjwdCvRLHi4EdOUI+2Z7UFlp1VM+p/AuEtm6Q==",
      "cpu": [
        "arm64"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-ia32": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-ia32/-/sharp-win32-ia32-0.35.5.tgz",
      "integrity": "sha512-5Zm82LoBc43nhwNybZlG7Y1KO//Zhsn306fQl29ZOuStHLGTo3BWL83q3cznX0poxSAMuYL1On/BHBxkBeKr6A==",
      "cpu": [
        "ia32"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-x64": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-x64/-/sharp-win32-x64-0.35.5.tgz",
      "integrity": "sha512-x76eH0vEiHlcMQu8Y8IenntaACtddpT6W0wmXtWrnKcnKI7ME5DdgqhAD6SEWOEl1v2zDvkZDhFA9KnURwpfqg==",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.2.tgz",
      "integrity": "sha512-bRISgCIjP20/tbWSPWMEi54QVPRZExkuD9lJL+UIxUKtwVJA8wW1Trb1jMs1RFXo1CBTNZ/5hpC9QvmKWdopKw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@next/env": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/env/-/env-15.5.28.tgz",
      "integrity": "sha512-xxW5EBI8fMPuVTPBW7LL980IRbuDXlbkUAwp9DDhtb4Lnich3nJ13uYpvrX4VE74hWPf6AvHHAMmGCidcHjbfg==",
      "license": "MIT"
    },
    "node_modules/@next/swc-darwin-arm64": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-darwin-arm64/-/swc-darwin-arm64-15.5.28.tgz",
      "integrity": "sha512-dPoQYXcfSIqx5o+TOXVXO7kONK5qbtNRDeiTfII0bT3puGIT6VF5e0QwmxNZfEZ5Zety5f3m9P/p4xqwfiLlPg==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-darwin-x64": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-darwin-x64/-/swc-darwin-x64-15.5.28.tgz",
      "integrity": "sha512-RgCJ7buBivTH+6sddqaVm+/v8kwMHlFkobvdt3DfETutws5HrxnToMIWSN9X3MZ3aAi7BbKrGZZWUDQLEycXqw==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-linux-arm64-gnu": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-linux-arm64-gnu/-/swc-linux-arm64-gnu-15.5.28.tgz",
      "integrity": "sha512-OHXQe13olE59aKe++zHavGcJPh5SLHXi6Anret3BBeq1+qhSuOJDNAli/EDDfxs6UTqA4Qddo4uyYry2slyjiQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-linux-arm64-musl": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-linux-arm64-musl/-/swc-linux-arm64-musl-15.5.28.tgz",
      "integrity": "sha512-nTB7bB6vfn4ezCJNYP43ukt2o8L3+WxKF/sTcTxepdXsJh3SM9RhlU7wrZYbH7L4HO5M87dqDTwm8587vAkCiw==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-linux-x64-gnu": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-linux-x64-gnu/-/swc-linux-x64-gnu-15.5.28.tgz",
      "integrity": "sha512-WXCfVI32rW3xCusoUX1RpZKtyChWU2Zwe27JUDmM3KrXwcDNc9vV4zEq0GKFAURnuQ/Ouo/XqPvB0yh445XZCg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-linux-x64-musl": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-linux-x64-musl/-/swc-linux-x64-musl-15.5.28.tgz",
      "integrity": "sha512-Miq+NDb/HWsXuxseYxMM6fuEOQXgTziarkKIRpVKCn8W69cEfhQaQr+90pO+u4q2CbJR2wzXmUuCFyZaJs/Nng==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-win32-arm64-msvc": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-win32-arm64-msvc/-/swc-win32-arm64-msvc-15.5.28.tgz",
      "integrity": "sha512-5LR79lemgDlgxvG7MQJ+zHCkVcrUoQuO7CiIvq3I58vNW4goSOE2b+19Z6FujRWMouvni4gvudYFuFuNxolGWA==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@next/swc-win32-x64-msvc": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/@next/swc-win32-x64-msvc/-/swc-win32-x64-msvc-15.5.28.tgz",
      "integrity": "sha512-GNipvXUYROSTf4PXEyH95FrWImIB5zdaK6uEOg0RP1/X2drnvoMwiBkJ0VWdzX7w3iiBm3y5g2TxkKDGVTOQcg==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@nodelib/fs.scandir": {
      "version": "2.1.5",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.scandir/-/fs.scandir-2.1.5.tgz",
      "integrity": "sha512-vq24Bq3ym5HEQm2NKCr3yXDwjc7vTsEThRDnkp2DK9p1uqLR+DHurm/NOTo0KG7HYHU7eppKZj3MyqYuMBf62g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.stat": "2.0.5",
        "run-parallel": "^1.1.9"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/@nodelib/fs.stat": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.stat/-/fs.stat-2.0.5.tgz",
      "integrity": "sha512-RkhPPp2zrqDAQA/2jNhnztcPAlv64XdhIp7a7454A5ovI7Bukxgt7MX7udwAu3zg1DcpPU0rz3VV1SeaqvY4+A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/@nodelib/fs.walk": {
      "version": "1.2.8",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.walk/-/fs.walk-1.2.8.tgz",
      "integrity": "sha512-oGB+UxlgWcgQkgwo8GcEGwemoTFt3FIO9ababBmaGwXIoBKZ+GTy0pP185beGg7Llih/NSHSV2XAs1lnznocSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.scandir": "2.1.5",
        "fastq": "^1.6.0"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/@swc/helpers": {
      "version": "0.5.15",
      "resolved": "https://registry.npmjs.org/@swc/helpers/-/helpers-0.5.15.tgz",
      "integrity": "sha512-JQ5TuMi45Owi4/BIMAJBoSQoOJu12oOk/gADqlcUL9JEdHB8vyjUSsxqeNXnmXHjYKMi2WcYtezGEEhqUI/E2g==",
      "license": "Apache-2.0",
      "dependencies": {
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@tweenjs/tween.js": {
      "version": "23.1.3",
      "resolved": "https://registry.npmjs.org/@tweenjs/tween.js/-/tween.js-23.1.3.tgz",
      "integrity": "sha512-vJmvvwFxYuGnF2axRtPYocag6Clbb5YS7kLL+SO/TeVFzHqDIWrNKYtcsPMibjDx9O+bu+psAy9NKfWklassUA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/node": {
      "version": "22.20.5",
      "resolved": "https://registry.npmjs.org/@types/node/-/node-22.20.5.tgz",
      "integrity": "sha512-U2+DNr+wSjpsTS/wZGYHq7GcwfuSmKiKvoPvK22zwTlRhU91yOniN4qRR5KhIjvif7ysw/dz/hKmfDH0Ris4aA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "undici-types": "~6.21.0"
      }
    },
    "node_modules/@types/react": {
      "version": "19.3.0",
      "resolved": "https://registry.npmjs.org/@types/react/-/react-19.3.0.tgz",
      "integrity": "sha512-N0rFCuH9YoxG9/m61l9MfpJKfmLOVU0em7ipIz6TRgSSkvReLB9vL85GB+yr8Bs5leqpvg96JSwF4ZS1s4viQg==",
      "devOptional": true,
      "license": "MIT",
      "dependencies": {
        "csstype": "^3.2.2"
      }
    },
    "node_modules/@types/react-dom": {
      "version": "19.3.0",
      "resolved": "https://registry.npmjs.org/@types/react-dom/-/react-dom-19.3.0.tgz",
      "integrity": "sha512-ZI7bU42mZXXKHn/qNLEw2IrbiINU7X5+vfgdixBHkCNpYWXjKgfQ/P+uyGb5CjOLB9UcnTeg3rylQtV2hym44Q==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "@types/react": "^19.3.0"
      }
    },
    "node_modules/@types/stats.js": {
      "version": "0.17.4",
      "resolved": "https://registry.npmjs.org/@types/stats.js/-/stats.js-0.17.4.tgz",
      "integrity": "sha512-jIBvWWShCvlBqBNIZt0KAshWpvSjhkwkEu4ZUcASoAvhmrgAUI2t1dXrjSL4xXVLB4FznPrIsX3nKXFl/Dt4vA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/three": {
      "version": "0.174.0",
      "resolved": "https://registry.npmjs.org/@types/three/-/three-0.174.0.tgz",
      "integrity": "sha512-De/+vZnfg2aVWNiuy1Ldu+n2ydgw1osinmiZTAn0necE++eOfsygL8JpZgFjR2uHmAPo89MkxBj3JJ+2BMe+Uw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@tweenjs/tween.js": "~23.1.3",
        "@types/stats.js": "*",
        "@types/webxr": "*",
        "@webgpu/types": "*",
        "fflate": "~0.8.2",
        "meshoptimizer": "~0.18.1"
      }
    },
    "node_modules/@types/webxr": {
      "version": "0.5.24",
      "resolved": "https://registry.npmjs.org/@types/webxr/-/webxr-0.5.24.tgz",
      "integrity": "sha512-h8fgEd/DpoS9CBrjEQXR+dIDraopAEfu4wYVNY2tEPwk60stPWhvZMf4Foo5FakuQ7HFZoa8WceaWFervK2Ovg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@webgpu/types": {
      "version": "0.1.74",
      "resolved": "https://registry.npmjs.org/@webgpu/types/-/types-0.1.74.tgz",
      "integrity": "sha512-lgiI4hbuLcI9unnm2cL/tvCaQU45dp0xcLWJh5uB/9MBGvIA4F8XIk7nSiBeg+K4xWGYwgZKn80LmERI5CxoTA==",
      "dev": true,
      "license": "BSD-3-Clause"
    },
    "node_modules/any-promise": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/any-promise/-/any-promise-1.3.0.tgz",
      "integrity": "sha512-7UvmKalWRt1wgjL1RrGxoSJW/0QZFIegpeGvZG9kjp8vrRu55XTHbwnqq2GpXm9uLbcuhxm3IqX9OB4MZR1b2A==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/anymatch": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/anymatch/-/anymatch-3.1.3.tgz",
      "integrity": "sha512-KMReFUr0B4t+D+OBkjR3KYqvocp2XaSzO55UcB6mgQMd3KbcE+mWTyvVV7D/zsdEbNnV6acZUutkiHQXvTr1Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "normalize-path": "^3.0.0",
        "picomatch": "^2.0.4"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/arg": {
      "version": "5.0.2",
      "resolved": "https://registry.npmjs.org/arg/-/arg-5.0.2.tgz",
      "integrity": "sha512-PYjyFOLKQ9y57JvQ6QLo8dAgNqswh8M1RMJYdQduT6xbWSgK36P/Z/v+p888pM69jMMfS8Xd8F6I1kQ/I9HUGg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/autoprefixer": {
      "version": "10.6.1",
      "resolved": "https://registry.npmjs.org/autoprefixer/-/autoprefixer-10.6.1.tgz",
      "integrity": "sha512-cL1Qz6ADZhcEbny/8HPfe99J6HhNoYtpX2LFLIbhgGE7Q1hlQVkYFdetDN7Id3KiQxhDrHwzlHr/YQCnZ8+xSA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/autoprefixer"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "browserslist": "^4.28.9",
        "caniuse-lite": "^1.0.30001810",
        "fraction.js": "^5.3.4",
        "picocolors": "^1.1.1",
        "postcss-value-parser": "^4.2.0"
      },
      "bin": {
        "autoprefixer": "bin/autoprefixer"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      },
      "peerDependencies": {
        "postcss": "^8.1.0"
      }
    },
    "node_modules/baseline-browser-mapping": {
      "version": "2.11.33",
      "resolved": "https://registry.npmjs.org/baseline-browser-mapping/-/baseline-browser-mapping-2.11.33.tgz",
      "integrity": "sha512-yiVKDX+qCMRKBE084lXvq9EcwFUhKZ2nU8TK1EQQuOgPNR/lmbGxXOeDdlGUqC2Zz11Cs9rk1d/8NfgBmlkt0w==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "baseline-browser-mapping": "dist/cli.cjs"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/binary-extensions": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/binary-extensions/-/binary-extensions-2.3.0.tgz",
      "integrity": "sha512-Ceh+7ox5qe7LJuLHoY0feh3pHuUDHAcRUeyL2VYghZwfpkNIy/+8Ocg0a3UuSoYzavmylwuLWQOf3hl0jjMMIw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/braces": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/braces/-/braces-3.0.3.tgz",
      "integrity": "sha512-yQbXgO/OSZVD2IsiLlro+7Hf6Q18EJrKSEsdoMzKePKXct3gvD8oLcOQdIzGupr5Fj+EDe8gO/lxc1BzfMpxvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fill-range": "^7.1.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/browserslist": {
      "version": "4.29.4",
      "resolved": "https://registry.npmjs.org/browserslist/-/browserslist-4.29.4.tgz",
      "integrity": "sha512-2TcbbiwXEq+N0kD36tykpCfyyQigUXmuwNQbnPp4Xk4PX9JOqVIKjJlIDjpH7uY6tmRGoAd+apeT1p60T8wsdA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "baseline-browser-mapping": "^2.11.29",
        "caniuse-lite": "^1.0.30001816",
        "electron-to-chromium": "^1.5.459",
        "node-releases": "^2.0.59",
        "update-browserslist-db": "^1.3.4"
      },
      "bin": {
        "browserslist": "cli.js"
      },
      "engines": {
        "node": "^6 || ^7 || ^8 || ^9 || ^10 || ^11 || ^12 || >=13.7"
      }
    },
    "node_modules/camelcase-css": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/camelcase-css/-/camelcase-css-2.0.1.tgz",
      "integrity": "sha512-QOSvevhslijgYwRx6Rv7zKdMF8lbRmx+uQGx2+vDc+KI/eBnsy9kit5aj23AgGu3pa4t9AgwbnXWqS+iOY+2aA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/caniuse-lite": {
      "version": "1.0.30001819",
      "resolved": "https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001819.tgz",
      "integrity": "sha512-LFUqIIAwpzsIuevnKnsR9qnStBcgzPShTX61lBwN9uFkkf8o8zLiebEjbW8AYtZiF+1YKDWfdt/pWDtMuG8Xwg==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/caniuse-lite"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "CC-BY-4.0"
    },
    "node_modules/chokidar": {
      "version": "3.6.0",
      "resolved": "https://registry.npmjs.org/chokidar/-/chokidar-3.6.0.tgz",
      "integrity": "sha512-7VT13fmjotKpGipCW9JEQAusEPE+Ei8nl6/g4FBAmIm0GOOLMua9NDDo/DWp0ZAxCr3cPq5ZpBqmPAQgDda2Pw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "anymatch": "~3.1.2",
        "braces": "~3.0.2",
        "glob-parent": "~5.1.2",
        "is-binary-path": "~2.1.0",
        "is-glob": "~4.0.1",
        "normalize-path": "~3.0.0",
        "readdirp": "~3.6.0"
      },
      "engines": {
        "node": ">= 8.10.0"
      },
      "funding": {
        "url": "https://paulmillr.com/funding/"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/chokidar/node_modules/glob-parent": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz",
      "integrity": "sha512-AOIgSQCepiJYwP3ARnGx+5VnTu2HBYdzbGP45eLw1vr3zB3vZLeyed1sC9hnbcOc9/SrMyM5RPQrkGz4aS9Zow==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/client-only": {
      "version": "0.0.1",
      "resolved": "https://registry.npmjs.org/client-only/-/client-only-0.0.1.tgz",
      "integrity": "sha512-IV3Ou0jSMzZrd3pZ48nLkT9DA7Ag1pnPzaiQhpW7c3RbcqqzvzzVu+L8gfqMp/8IM2MQtSiqaCxrrcfu8I8rMA==",
      "license": "MIT"
    },
    "node_modules/clsx": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/clsx/-/clsx-2.1.1.tgz",
      "integrity": "sha512-eYm0QWBtUrBWZWG0d386OGAw16Z995PiOVo2B7bjWSbHedGl5e0ZWaq65kOGgUSNesEIDkB9ISbTg/JK9dhCZA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/commander": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/commander/-/commander-4.1.1.tgz",
      "integrity": "sha512-NOKm8xhkzAjzFx8B2v5OAHT+u5pRQc2UCa2Vq9jYL/31o2wi9mxBA7LIFs3sV5VSC49z6pEhfbMULvShKj26WA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/cssesc": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/cssesc/-/cssesc-3.0.0.tgz",
      "integrity": "sha512-/Tb/JcjK111nNScGob5MNtsntNM1aCNUDipB/TkwZFhyDrrE47SOx/18wF2bbjgc3ZzCSKW1T5nt5EbFoAz/Vg==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "cssesc": "bin/cssesc"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/csstype": {
      "version": "3.2.3",
      "resolved": "https://registry.npmjs.org/csstype/-/csstype-3.2.3.tgz",
      "integrity": "sha512-z1HGKcYy2xA8AGQfwrn0PAy+PB7X/GSj3UVJW9qKyn43xWa+gl5nXmU4qqLMRzWVLFC8KusUX8T/0kCiOYpAIQ==",
      "devOptional": true,
      "license": "MIT"
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "license": "Apache-2.0",
      "optional": true,
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/didyoumean": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/didyoumean/-/didyoumean-1.2.2.tgz",
      "integrity": "sha512-gxtyfqMg7GKyhQmb056K7M3xszy/myH8w+B4RT+QXBQsvAOdc3XymqDDPHx1BgPgsdAA5SIifona89YtRATDzw==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/dlv": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/dlv/-/dlv-1.1.3.tgz",
      "integrity": "sha512-+HlytyjlPKnIG8XuRG8WvmBP8xs8P71y+SKKS6ZXWoEgLuePxtDoUEiH7WkdePWrQ5JBpE6aoVqfZfJUQkjXwA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/electron-to-chromium": {
      "version": "1.5.464",
      "resolved": "https://registry.npmjs.org/electron-to-chromium/-/electron-to-chromium-1.5.464.tgz",
      "integrity": "sha512-nRa65aFge40viPAKxMKULIY8tcXKwKboJWNn4RoKwyWXJ6SP7BnrDGKUTzc64818jIciH0PK7LSF8QzZes19GA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/fast-glob": {
      "version": "3.3.3",
      "resolved": "https://registry.npmjs.org/fast-glob/-/fast-glob-3.3.3.tgz",
      "integrity": "sha512-7MptL8U0cqcFdzIzwOTHoilX9x5BrNqye7Z/LuC7kCMRio1EMSyqRK3BEAUD7sXRq4iT4AzTVuZdhgQ2TCvYLg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.stat": "^2.0.2",
        "@nodelib/fs.walk": "^1.2.3",
        "glob-parent": "^5.1.2",
        "merge2": "^1.3.0",
        "micromatch": "^4.0.8"
      },
      "engines": {
        "node": ">=8.6.0"
      }
    },
    "node_modules/fast-glob/node_modules/glob-parent": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz",
      "integrity": "sha512-AOIgSQCepiJYwP3ARnGx+5VnTu2HBYdzbGP45eLw1vr3zB3vZLeyed1sC9hnbcOc9/SrMyM5RPQrkGz4aS9Zow==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/fastq": {
      "version": "1.20.3",
      "resolved": "https://registry.npmjs.org/fastq/-/fastq-1.20.3.tgz",
      "integrity": "sha512-XKv5nnLs6nLF71NgiKJLIZFLkPyIEuOselLG7ujZnGrRfQK8HpvY+WqKhAJUAdLomwVHErVS4LfxFlPq0/FTAw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "reusify": "^1.0.4"
      }
    },
    "node_modules/fflate": {
      "version": "0.8.3",
      "resolved": "https://registry.npmjs.org/fflate/-/fflate-0.8.3.tgz",
      "integrity": "sha512-tbZNuJrLwGUp3zshBtdy4W+ORxZuIh8a5ilyIEQDC5rY1f3U20JMry0Ll3WBzU58EZKsEuJFXhb5gwv8CsPvgA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/fill-range": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz",
      "integrity": "sha512-YsGpe3WHLK8ZYi4tWDg2Jy3ebRz2rXowDxnld4bkQB00cc/1Zw9AWnC0i9ztDJitivtQvaI9KaLyKrc+hBW0yg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "to-regex-range": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/fraction.js": {
      "version": "5.3.4",
      "resolved": "https://registry.npmjs.org/fraction.js/-/fraction.js-5.3.4.tgz",
      "integrity": "sha512-1X1NTtiJphryn/uLQz3whtY6jK3fTqoE3ohKs0tT+Ujr1W59oopxmoEh7Lu5p6vBaPbgoM0bzveAW4Qi5RyWDQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "*"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/rawify"
      }
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/glob-parent": {
      "version": "6.0.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-6.0.2.tgz",
      "integrity": "sha512-XxwI8EOhVQgWp6iDL+3b0r86f4d6AX6zSU55HfB4ydCEuXLXc5FcYeOu+nnGftS4TEju/11rt4KJPTMgbfmv4A==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.3"
      },
      "engines": {
        "node": ">=10.13.0"
      }
    },
    "node_modules/gsap": {
      "version": "3.15.0",
      "resolved": "https://registry.npmjs.org/gsap/-/gsap-3.15.0.tgz",
      "integrity": "sha512-dMW4CWBTUK1AEEDeZc1g4xpPGIrSf9fJF960qbTZmN/QwZIWY5wgliS6JWl9/25fpTGJrMRtSjGtOmPnfjZB+A==",
      "license": "Standard 'no charge' license: https://gsap.com/standard-license."
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/is-binary-path": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/is-binary-path/-/is-binary-path-2.1.0.tgz",
      "integrity": "sha512-ZMERYes6pDydyuGidse7OsHxtbI7WVeUEozgR/g7rd0xUimYNlvZRE/K2MgZTjWy725IfelLeVcEM97mmtRGXw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "binary-extensions": "^2.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/is-core-module": {
      "version": "2.17.0",
      "resolved": "https://registry.npmjs.org/is-core-module/-/is-core-module-2.17.0.tgz",
      "integrity": "sha512-J/vG0zBCbIKOQFfufSwyXdMrsohyJIUNkrnmo6WZGzoM7tr/lsbfW5b2BvisL6zsyMzK9UxV9L6c7AoFbyXHOA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "hasown": "^2.0.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/is-extglob": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz",
      "integrity": "sha512-SbKbANkN603Vi4jEZv49LeVJMn4yGwsbzZworEoyEiutsN3nJYdbO36zfhGJ6QEDpOZIFkDtnq5JRxmvl3jsoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-glob": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz",
      "integrity": "sha512-xelSayHH36ZgE7ZWhli7pW34hNbNl8Ojv5KVmkJD4hBdD3th8Tfk9vYasLM+mXWOZhFkgZfxhLSnrwRr4elSSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-extglob": "^2.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-number": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz",
      "integrity": "sha512-41Cifkg6e8TylSpdtTpeLVMqvSBEVzTttHvERD741+pnZ8ANv0004MRL43QKPDlK9cGvNp6NZWZUBlbGXYxxng==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/jiti": {
      "version": "1.21.7",
      "resolved": "https://registry.npmjs.org/jiti/-/jiti-1.21.7.tgz",
      "integrity": "sha512-/imKNG4EbWNrVjoNC/1H5/9GFy+tqjGBHCaSsN+P2RnPqjsLmv6UD3Ej+Kj8nBWaRAwyk7kK5ZUc+OEatnTR3A==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jiti": "bin/jiti.js"
      }
    },
    "node_modules/lenis": {
      "version": "1.3.27",
      "resolved": "https://registry.npmjs.org/lenis/-/lenis-1.3.27.tgz",
      "integrity": "sha512-QIHNH4LIfWyLfgH/5K0aTGZgyFJJ7GfHNcaH/AIgyKjb8gstLh5siNGvrVqz1w5ClLXzOvllBVk7vby8JzUVPQ==",
      "license": "MIT",
      "workspaces": [
        "packages/*",
        "playground",
        "playground/*"
      ],
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/darkroomengineering"
      },
      "peerDependencies": {
        "@nuxt/kit": ">=3.0.0",
        "react": ">=17.0.0",
        "vue": ">=3.0.0"
      },
      "peerDependenciesMeta": {
        "@nuxt/kit": {
          "optional": true
        },
        "react": {
          "optional": true
        },
        "vue": {
          "optional": true
        }
      }
    },
    "node_modules/lilconfig": {
      "version": "3.1.4",
      "resolved": "https://registry.npmjs.org/lilconfig/-/lilconfig-3.1.4.tgz",
      "integrity": "sha512-zJZyBmQhArDRefuWTypZxwDpFDIYmrj8ypSBvwGD5P13Y95s6DjzKgu4DVdGbeQa5PDEsAOCAPNk4X+QOR006w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/antonk52"
      }
    },
    "node_modules/lines-and-columns": {
      "version": "1.2.4",
      "resolved": "https://registry.npmjs.org/lines-and-columns/-/lines-and-columns-1.2.4.tgz",
      "integrity": "sha512-7ylylesZQ/PV29jhEDl3Ufjo6ZX7gCqJr5F7PKrqc93v7fzSymt1BpwEU8nAUXs8qzzvqhbjhK5QZg6Mt/HkBg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/lucide-react": {
      "version": "1.61.0",
      "resolved": "https://registry.npmjs.org/lucide-react/-/lucide-react-1.61.0.tgz",
      "integrity": "sha512-v2SQPPPNjnr+BlhL9Spuzmo5yR+hLkftfuE4E3jaxdNPgSH0hJKPcLJBP7yAta87jQNPsSERS59PJjCJ/CorBA==",
      "license": "ISC",
      "peerDependencies": {
        "@types/react": "*",
        "react": "^16.5.1 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        }
      }
    },
    "node_modules/merge2": {
      "version": "1.4.1",
      "resolved": "https://registry.npmjs.org/merge2/-/merge2-1.4.1.tgz",
      "integrity": "sha512-8q7VEgMJW4J8tcfVPy8g09NcQwZdbwFEqhe/WZkoIzjn/3TGDwtOCYtXGxA3O8tPzpczCCDgv+P2P5y00ZJOOg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/meshoptimizer": {
      "version": "0.18.1",
      "resolved": "https://registry.npmjs.org/meshoptimizer/-/meshoptimizer-0.18.1.tgz",
      "integrity": "sha512-ZhoIoL7TNV4s5B6+rx5mC//fw8/POGyNxS/DZyCJeiZ12ScLfVwRE/GfsxwiTkMYYD5DmK2/JXnEVXqL4rF+Sw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/micromatch": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/micromatch/-/micromatch-4.0.8.tgz",
      "integrity": "sha512-PXwfBhYu0hBCPw8Dn0E+WDYb7af3dSLVWKi3HGv84IdF4TyFoC0ysxFd0Goxw7nSv4T/PzEJQxsYsEiFCKo2BA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "braces": "^3.0.3",
        "picomatch": "^2.3.1"
      },
      "engines": {
        "node": ">=8.6"
      }
    },
    "node_modules/mz": {
      "version": "2.7.0",
      "resolved": "https://registry.npmjs.org/mz/-/mz-2.7.0.tgz",
      "integrity": "sha512-z81GNO7nnYMEhrGh9LeymoE4+Yr0Wn5McHIZMK5cfQCl+NDX08sCZgUc9/6MHni9IWuFLm1Z3HTCXu2z9fN62Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "any-promise": "^1.0.0",
        "object-assign": "^4.0.1",
        "thenify-all": "^1.0.0"
      }
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/next": {
      "version": "15.5.28",
      "resolved": "https://registry.npmjs.org/next/-/next-15.5.28.tgz",
      "integrity": "sha512-JjhLBBY1PNnuwPtcZ7t8yxVeJVYvD2Jyp633J+gRCNbzSt7N0E+xqCf6uQiff3+3qmUkwcF/ksfSsK1xsZ76Tw==",
      "license": "MIT",
      "dependencies": {
        "@next/env": "15.5.28",
        "@swc/helpers": "0.5.15",
        "caniuse-lite": "^1.0.30001579",
        "postcss": "8.4.31",
        "styled-jsx": "5.1.6"
      },
      "bin": {
        "next": "dist/bin/next"
      },
      "engines": {
        "node": "^18.18.0 || ^19.8.0 || >= 20.0.0"
      },
      "optionalDependencies": {
        "@next/swc-darwin-arm64": "15.5.28",
        "@next/swc-darwin-x64": "15.5.28",
        "@next/swc-linux-arm64-gnu": "15.5.28",
        "@next/swc-linux-arm64-musl": "15.5.28",
        "@next/swc-linux-x64-gnu": "15.5.28",
        "@next/swc-linux-x64-musl": "15.5.28",
        "@next/swc-win32-arm64-msvc": "15.5.28",
        "@next/swc-win32-x64-msvc": "15.5.28",
        "sharp": "^0.34.3 || ^0.35.5"
      },
      "peerDependencies": {
        "@opentelemetry/api": "^1.1.0",
        "@playwright/test": "^1.51.1",
        "babel-plugin-react-compiler": "*",
        "react": "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0",
        "react-dom": "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0",
        "sass": "^1.3.0"
      },
      "peerDependenciesMeta": {
        "@opentelemetry/api": {
          "optional": true
        },
        "@playwright/test": {
          "optional": true
        },
        "babel-plugin-react-compiler": {
          "optional": true
        },
        "sass": {
          "optional": true
        }
      }
    },
    "node_modules/next/node_modules/postcss": {
      "version": "8.4.31",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.4.31.tgz",
      "integrity": "sha512-PS08Iboia9mts/2ygV3eLpY5ghnUcfLV/EXTOW1E2qYxJKGGBUtNjN76FYHnMs36RmARn41bC0AZmn+rR0OVpQ==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.6",
        "picocolors": "^1.0.0",
        "source-map-js": "^1.0.2"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/node-releases": {
      "version": "2.0.60",
      "resolved": "https://registry.npmjs.org/node-releases/-/node-releases-2.0.60.tgz",
      "integrity": "sha512-OmO8+GM1JUZqXET720VrJCwkjUCXmCMQm0Z3UDDRbfNLHS4NEAvY60j5jiFv0tkKw2PNNlqOLhahVmwJIOLDIQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/normalize-path": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/normalize-path/-/normalize-path-3.0.0.tgz",
      "integrity": "sha512-6eZs5Ls3WtCisHWp9S2GUy8dqkpGi4BVSz3GaqiE6ezub0512ESztXUwUB6C6IKbQkY2Pnb/mD4WYojCRwcwLA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/object-assign": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/object-assign/-/object-assign-4.1.1.tgz",
      "integrity": "sha512-rJgTQnkUnH1sFw8yT6VSU3zD3sWmu6sZhIseY8VX+GRu3P6F7Fu+JNDoXfklElbLJSnc3FUQHVe4cU5hj+BcUg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/object-hash": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/object-hash/-/object-hash-3.0.0.tgz",
      "integrity": "sha512-RSn9F68PjH9HqtltsSnqYC1XXoWe9Bju5+213R98cNGttag9q9yAOTzdbsqvIa7aNm5WffBZFpWYr2aWrklWAw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/path-parse": {
      "version": "1.0.7",
      "resolved": "https://registry.npmjs.org/path-parse/-/path-parse-1.0.7.tgz",
      "integrity": "sha512-LDJzPVEEEPR+y48z93A0Ed0yXb8pAByGWo/k5YYdYgpY2/2EsOsksJrq7lOHxryrVOn1ejG6oAp8ahvOIQD8sw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/pirates": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/pirates/-/pirates-4.0.7.tgz",
      "integrity": "sha512-TfySrs/5nm8fQJDcBDuUng3VOUKsd7S+zqvbOTiGXHfxX4wK31ard+hoNuvkicM/2YFzlpDgABOevKSsB4G/FA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.31",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.31.tgz",
      "integrity": "sha512-YUbWYCgErwnMAVkjUnYa+KlMBzGpHwiIt/DE7f0G33AuX2LH9UcTk6KgWxd3zRU+pN3u/C+Xl3EnMLM4Hea7Sg==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.2.2"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/postcss-import": {
      "version": "15.1.0",
      "resolved": "https://registry.npmjs.org/postcss-import/-/postcss-import-15.1.0.tgz",
      "integrity": "sha512-hpr+J05B2FVYUAXHeK1YyI267J/dDDhMU6B6civm8hSY1jYJnBXxzKDKDswzJmtLHryrjhnDjqqp/49t8FALew==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "postcss-value-parser": "^4.0.0",
        "read-cache": "^1.0.0",
        "resolve": "^1.1.7"
      },
      "engines": {
        "node": ">=14.0.0"
      },
      "peerDependencies": {
        "postcss": "^8.0.0"
      }
    },
    "node_modules/postcss-js": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/postcss-js/-/postcss-js-4.1.0.tgz",
      "integrity": "sha512-oIAOTqgIo7q2EOwbhb8UalYePMvYoIeRY2YKntdpFQXNosSu3vLrniGgmH9OKs/qAkfoj5oB3le/7mINW1LCfw==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "camelcase-css": "^2.0.1"
      },
      "engines": {
        "node": "^12 || ^14 || >= 16"
      },
      "peerDependencies": {
        "postcss": "^8.4.21"
      }
    },
    "node_modules/postcss-load-config": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/postcss-load-config/-/postcss-load-config-6.0.1.tgz",
      "integrity": "sha512-oPtTM4oerL+UXmx+93ytZVN82RrlY/wPUV8IeDxFrzIjXOLF1pN+EmKPLbubvKHT2HC20xXsCAH2Z+CKV6Oz/g==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "lilconfig": "^3.1.1"
      },
      "engines": {
        "node": ">= 18"
      },
      "peerDependencies": {
        "jiti": ">=1.21.0",
        "postcss": ">=8.0.9",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "jiti": {
          "optional": true
        },
        "postcss": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/postcss-nested": {
      "version": "6.2.0",
      "resolved": "https://registry.npmjs.org/postcss-nested/-/postcss-nested-6.2.0.tgz",
      "integrity": "sha512-HQbt28KulC5AJzG+cZtj9kvKB93CFCdLvog1WFLf1D+xmMvPGlBstkpTEZfK5+AN9hfJocyBFCNiqyS48bpgzQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "postcss-selector-parser": "^6.1.1"
      },
      "engines": {
        "node": ">=12.0"
      },
      "peerDependencies": {
        "postcss": "^8.2.14"
      }
    },
    "node_modules/postcss-selector-parser": {
      "version": "6.1.5",
      "resolved": "https://registry.npmjs.org/postcss-selector-parser/-/postcss-selector-parser-6.1.5.tgz",
      "integrity": "sha512-TEHFzb5KRDKaOgJ4TYE+0jyJtFbjLvkdVOu0fZ2b6MTWzoqZd4Le+61aEppWkvTlYePgOX4ATL1wsAIPMLTw6Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "cssesc": "^3.0.0",
        "util-deprecate": "^1.0.2"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/postcss-value-parser": {
      "version": "4.2.0",
      "resolved": "https://registry.npmjs.org/postcss-value-parser/-/postcss-value-parser-4.2.0.tgz",
      "integrity": "sha512-1NNCs6uurfkVbeXG4S8JFT9t19m45ICnif8zWLd5oPSZ50QnwMfK+H3jv408d4jw/7Bttv5axS5IiHoLaVNHeQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/queue-microtask": {
      "version": "1.2.3",
      "resolved": "https://registry.npmjs.org/queue-microtask/-/queue-microtask-1.2.3.tgz",
      "integrity": "sha512-NuaNSa6flKT5JaSYQzJok04JzTL1CA6aGhv5rfLW3PgqA+M2ChpZQnAC8h8i4ZFkBS8X5RqkDBHA7r4hej3K9A==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/react": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react/-/react-19.3.1.tgz",
      "integrity": "sha512-QNhWdt7nrgVWWQG58QuGsAR3jv3Hbe4mb4vz7w2csnHavciZJgda1CPNaldF6eVxv90ud3jUXpKlHL69gO38yw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react-dom/-/react-dom-19.3.1.tgz",
      "integrity": "sha512-Y0bARz53lhEC1NMCASs0/j+faB/zqt3R8hpvg1e8+61ZVJ4UL0UdC4cBbXfZMcIuhrfgeILTLe+ZeBCavQPtKQ==",
      "license": "MIT",
      "dependencies": {
        "scheduler": "^0.28.0"
      },
      "peerDependencies": {
        "react": "^19.3.1"
      }
    },
    "node_modules/read-cache": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/read-cache/-/read-cache-1.0.2.tgz",
      "integrity": "sha512-/peqiBB/n07gQGLsWaHho3WfvUyRscw0gYTsEFMhrIe/nWLkYaf5SbKYjGYqtRV3aPwykJgF2VEMo1ac4bnsGA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/readdirp": {
      "version": "3.6.0",
      "resolved": "https://registry.npmjs.org/readdirp/-/readdirp-3.6.0.tgz",
      "integrity": "sha512-hOS089on8RduqdbhvQ5Z37A0ESjsqz6qnRcffsMU3495FuTdqSm+7bhJ29JvIOsBDEEnan5DPu9t3To9VRlMzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "picomatch": "^2.2.1"
      },
      "engines": {
        "node": ">=8.10.0"
      }
    },
    "node_modules/resolve": {
      "version": "1.22.13",
      "resolved": "https://registry.npmjs.org/resolve/-/resolve-1.22.13.tgz",
      "integrity": "sha512-Dj/cW9zBV2aRj6XzCxuGIs3ESZKv02jixne3q6jFZYZ3/Tg09gHHviSMDL4kObh9pqSahdRHEnDoaP2gn8YLhA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "is-core-module": "^2.17.0",
        "path-parse": "^1.0.7",
        "supports-preserve-symlinks-flag": "^1.0.0"
      },
      "bin": {
        "resolve": "bin/resolve"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/reusify": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/reusify/-/reusify-1.1.0.tgz",
      "integrity": "sha512-g6QUff04oZpHs0eG5p83rFLhHeV00ug/Yf9nZM6fLeUrPguBTkTQOdpAWWspMh55TZfVQDPaN3NQJfbVRAxdIw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "iojs": ">=1.0.0",
        "node": ">=0.10.0"
      }
    },
    "node_modules/run-parallel": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/run-parallel/-/run-parallel-1.2.0.tgz",
      "integrity": "sha512-5l4VyZR86LZ/lDxZTR6jqL8AFE2S0IFLMP26AbjsLVADxHdhB/c0GUsH+y39UfCi3dzz8OlQuPmnaJOMoDHQBA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "queue-microtask": "^1.2.2"
      }
    },
    "node_modules/scheduler": {
      "version": "0.28.0",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.28.0.tgz",
      "integrity": "sha512-juorfCmIkIw8tT+p5BXSm6PJjQF/ycEYmKyzURCIt/RaZIhL+PulbQ9Yu2z1HdOJDdqDTlxA1+xKBmHXJsczAw==",
      "license": "MIT"
    },
    "node_modules/semver": {
      "version": "7.8.5",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.5.tgz",
      "integrity": "sha512-Y7/KDsb8LjooZpwaqGyulO6DQlksgCncchHGk+sZIY4SBvUocMBEFH5Ur1fI4dV+Jvl0w6cjvucaIi40puRioA==",
      "license": "ISC",
      "optional": true,
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/sharp": {
      "version": "0.35.5",
      "resolved": "https://registry.npmjs.org/sharp/-/sharp-0.35.5.tgz",
      "integrity": "sha512-Ywn4OnzGukp7CDMrp08RQ50YKmuwG47brZgIVPTvBaaAfQlRlygrRqSrxdCiL9M+LlzLBiJ68IR1QqvzHyjC7g==",
      "license": "Apache-2.0",
      "optional": true,
      "dependencies": {
        "@img/colour": "^1.1.0",
        "detect-libc": "^2.1.2",
        "semver": "^7.8.5"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-darwin-arm64": "0.35.5",
        "@img/sharp-darwin-x64": "0.35.5",
        "@img/sharp-freebsd-wasm32": "0.35.5",
        "@img/sharp-libvips-darwin-arm64": "1.3.4",
        "@img/sharp-libvips-darwin-x64": "1.3.4",
        "@img/sharp-libvips-linux-arm": "1.3.4",
        "@img/sharp-libvips-linux-arm64": "1.3.4",
        "@img/sharp-libvips-linux-ppc64": "1.3.4",
        "@img/sharp-libvips-linux-riscv64": "1.3.4",
        "@img/sharp-libvips-linux-s390x": "1.3.4",
        "@img/sharp-libvips-linux-x64": "1.3.4",
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.4",
        "@img/sharp-libvips-linuxmusl-x64": "1.3.4",
        "@img/sharp-linux-arm": "0.35.5",
        "@img/sharp-linux-arm64": "0.35.5",
        "@img/sharp-linux-ppc64": "0.35.5",
        "@img/sharp-linux-riscv64": "0.35.5",
        "@img/sharp-linux-s390x": "0.35.5",
        "@img/sharp-linux-x64": "0.35.5",
        "@img/sharp-linuxmusl-arm64": "0.35.5",
        "@img/sharp-linuxmusl-x64": "0.35.5",
        "@img/sharp-webcontainers-wasm32": "0.35.5",
        "@img/sharp-win32-arm64": "0.35.5",
        "@img/sharp-win32-ia32": "0.35.5",
        "@img/sharp-win32-x64": "0.35.5"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        }
      }
    },
    "node_modules/source-map-js": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.2.2.tgz",
      "integrity": "sha512-KGj/8Y43x35aZVDtt+J4mK1hoLGHULMYfSkODJNQjNDC3oW1PqPoxMwo0pLUsWM/UEGzON/NxeHywEfNXNP3Vw==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/styled-jsx": {
      "version": "5.1.6",
      "resolved": "https://registry.npmjs.org/styled-jsx/-/styled-jsx-5.1.6.tgz",
      "integrity": "sha512-qSVyDTeMotdvQYoHWLNGwRFJHC+i+ZvdBRYosOFgC+Wg1vx4frN2/RG/NA7SYqqvKNLf39P2LSRA2pu6n0XYZA==",
      "license": "MIT",
      "dependencies": {
        "client-only": "0.0.1"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "peerDependencies": {
        "react": ">= 16.8.0 || 17.x.x || ^18.0.0-0 || ^19.0.0-0"
      },
      "peerDependenciesMeta": {
        "@babel/core": {
          "optional": true
        },
        "babel-plugin-macros": {
          "optional": true
        }
      }
    },
    "node_modules/sucrase": {
      "version": "3.35.1",
      "resolved": "https://registry.npmjs.org/sucrase/-/sucrase-3.35.1.tgz",
      "integrity": "sha512-DhuTmvZWux4H1UOnWMB3sk0sbaCVOoQZjv8u1rDoTV0HTdGem9hkAZtl4JZy8P2z4Bg0nT+YMeOFyVr4zcG5Tw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.2",
        "commander": "^4.0.0",
        "lines-and-columns": "^1.1.6",
        "mz": "^2.7.0",
        "pirates": "^4.0.1",
        "tinyglobby": "^0.2.11",
        "ts-interface-checker": "^0.1.9"
      },
      "bin": {
        "sucrase": "bin/sucrase",
        "sucrase-node": "bin/sucrase-node"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      }
    },
    "node_modules/supports-preserve-symlinks-flag": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/supports-preserve-symlinks-flag/-/supports-preserve-symlinks-flag-1.0.0.tgz",
      "integrity": "sha512-ot0WnXS9fgdkgIcePe6RHNk1WA8+muPa6cSjeR3V8K27q9BB1rTE3R1p7Hv0z1ZyAc8s6Vvv8DIyWf681MAt0w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/tailwind-merge": {
      "version": "3.7.0",
      "resolved": "https://registry.npmjs.org/tailwind-merge/-/tailwind-merge-3.7.0.tgz",
      "integrity": "sha512-XPPUyAc+cvspz3lHTcR/QgPfW2A0lv/xQNIjX3HGhLR+Nq2lHaLq5MtTesHn8GUr3W3DguT2KT5x3NVgRtYwmA==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/dcastil"
      }
    },
    "node_modules/tailwindcss": {
      "version": "3.4.19",
      "resolved": "https://registry.npmjs.org/tailwindcss/-/tailwindcss-3.4.19.tgz",
      "integrity": "sha512-3ofp+LL8E+pK/JuPLPggVAIaEuhvIz4qNcf3nA1Xn2o/7fb7s/TYpHhwGDv1ZU3PkBluUVaF8PyCHcm48cKLWQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@alloc/quick-lru": "^5.2.0",
        "arg": "^5.0.2",
        "chokidar": "^3.6.0",
        "didyoumean": "^1.2.2",
        "dlv": "^1.1.3",
        "fast-glob": "^3.3.2",
        "glob-parent": "^6.0.2",
        "is-glob": "^4.0.3",
        "jiti": "^1.21.7",
        "lilconfig": "^3.1.3",
        "micromatch": "^4.0.8",
        "normalize-path": "^3.0.0",
        "object-hash": "^3.0.0",
        "picocolors": "^1.1.1",
        "postcss": "^8.4.47",
        "postcss-import": "^15.1.0",
        "postcss-js": "^4.0.1",
        "postcss-load-config": "^4.0.2 || ^5.0 || ^6.0",
        "postcss-nested": "^6.2.0",
        "postcss-selector-parser": "^6.1.2",
        "resolve": "^1.22.8",
        "sucrase": "^3.35.0"
      },
      "bin": {
        "tailwind": "lib/cli.js",
        "tailwindcss": "lib/cli.js"
      },
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/thenify": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/thenify/-/thenify-3.3.1.tgz",
      "integrity": "sha512-RVZSIV5IG10Hk3enotrhvz0T9em6cyHBLkH/YAZuKqd8hRkKhSfCGIcP2KUY0EPxndzANBmNllzWPwak+bheSw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "any-promise": "^1.0.0"
      }
    },
    "node_modules/thenify-all": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/thenify-all/-/thenify-all-1.6.0.tgz",
      "integrity": "sha512-RNxQH/qI8/t3thXJDwcstUO4zeqo64+Uy/+sNVRBx4Xn2OX+OZ9oP+iJnNFqplFra2ZUVeKCSa2oVWi3T4uVmA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "thenify": ">= 3.1.0 < 4"
      },
      "engines": {
        "node": ">=0.8"
      }
    },
    "node_modules/three": {
      "version": "0.174.0",
      "resolved": "https://registry.npmjs.org/three/-/three-0.174.0.tgz",
      "integrity": "sha512-p+WG3W6Ov74alh3geCMkGK9NWuT62ee21cV3jEnun201zodVF4tCE5aZa2U122/mkLRmhJJUQmLLW1BH00uQJQ==",
      "license": "MIT"
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/tinyglobby/node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/tinyglobby/node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/to-regex-range": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz",
      "integrity": "sha512-65P7iz6X5yEr1cwcgvQxbbIw7Uk3gOy5dIdtZ4rDveLqhrdJP+Li/Hx6tyK0NEb+2GCyneCMJiGqrADCSNk8sQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-number": "^7.0.0"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/ts-interface-checker": {
      "version": "0.1.13",
      "resolved": "https://registry.npmjs.org/ts-interface-checker/-/ts-interface-checker-0.1.13.tgz",
      "integrity": "sha512-Y/arvbn+rrz3JCKl9C4kVNfTfSm2/mEp5FSz5EsZSANGPSlQrpRI5M4PKF+mJnE52jOO90PnPSc3Ur3bTQw0gA==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/tslib": {
      "version": "2.8.1",
      "resolved": "https://registry.npmjs.org/tslib/-/tslib-2.8.1.tgz",
      "integrity": "sha512-oJFu94HQb+KVduSUQL7wnpmqnfmLsOA/nAh6b6EH0wCEoK0/mPeXU6c3wKDV83MkOuHPRHtSXKKU99IBazS/2w==",
      "license": "0BSD"
    },
    "node_modules/typescript": {
      "version": "5.9.3",
      "resolved": "https://registry.npmjs.org/typescript/-/typescript-5.9.3.tgz",
      "integrity": "sha512-jl1vZzPDinLr9eUt3J/t7V6FgNEw9QjvBPdysz9KfQDD41fQrC2Y4vKQdiaUpFT4bXlb1RHhLpp8wtm6M5TgSw==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "tsc": "bin/tsc",
        "tsserver": "bin/tsserver"
      },
      "engines": {
        "node": ">=14.17"
      }
    },
    "node_modules/undici-types": {
      "version": "6.21.0",
      "resolved": "https://registry.npmjs.org/undici-types/-/undici-types-6.21.0.tgz",
      "integrity": "sha512-iwDZqg0QAGrg9Rav5H4n0M64c3mkR59cJ6wQp+7C4nI0gsmExaedaYLNO44eT4AtBBwjbTiGPMlt2Md0T9H9JQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/update-browserslist-db": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/update-browserslist-db/-/update-browserslist-db-1.3.4.tgz",
      "integrity": "sha512-t8wonIOdQyOjtPd2VktlBu6QjTVTks6v8bSi7kd0r2Vll8TK1JYDZtRRdbmCHOAMphkZgrzK+L+vXK4pyZ8t4A==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "escalade": "^3.2.0",
        "picocolors": "^1.1.1"
      },
      "bin": {
        "update-browserslist-db": "cli.js"
      },
      "peerDependencies": {
        "browserslist": ">= 4.21.0"
      }
    },
    "node_modules/util-deprecate": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/util-deprecate/-/util-deprecate-1.0.2.tgz",
      "integrity": "sha512-EPD5q1uXyFxJpCrLnCc1nHnq3gOa6DZBocAIiI2TaSCA7VCJ1UJDMagCzIkXNsUYfD1daK//LTEQ8xiIbrHtcw==",
      "dev": true,
      "license": "MIT"
    }
  }
}
```

### 6. `package.json`

- **Path:** `package.json`
- **Bahasa:** `json`
- **Ukuran:** `728.00 B`

```json
{
  "name": "portfolio-sultan-faiz",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "gsap": "^3.12.5",
    "lenis": "^1.1.20",
    "lucide-react": "^1.16.0",
    "next": "^15.1.7",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "tailwind-merge": "^3.0.2",
    "three": "^0.174.0"
  },
  "devDependencies": {
    "@types/node": "^22.13.5",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@types/three": "^0.174.0",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.5.3",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.7.3"
  }
}
```

### 7. `PLAN.md`

- **Path:** `PLAN.md`
- **Bahasa:** `markdown`
- **Ukuran:** `6.26 KB`

```markdown
# PLAN.md — Comprehensive Information Architecture & Build Plan

## 1. Complete Profile Data (Wajib Masuk Semua ke `src/lib/portfolio-data.ts`)

### A. Personal Identity & Education
- **Nama Lengkap:** Sultan Faiz Ar Rasyid
- **Pendidikan Saat Ini:** Siswa Kelas 12 SMK — Jurusan **Teknik Komputer dan Jaringan (TKJ)**
- **Positioning Statement:** Multidisciplinary Systems Builder yang menjembatani infrastruktur jaringan tingkat rendah (TKJ), *modern software engineering*, *Artificial Intelligence (LLM)*, arsitektur *high-performance game server*, dan analisis pasar finansial.

### B. Core Programming Languages & Tech Arsenal
1. **JavaScript (ES6+):** Pengembangan antarmuka interaktif modern, manipulasi DOM/Canvas, dan arsitektur aplikasi web reaktif.
2. **Node.js:** Pembuatan backend asynchronous berkecepatan tinggi, REST/WebSocket API, sistem proxy/router AI, dan microservices.
3. **Rust:** Pemrograman sistem performa tinggi (*memory-safe*), pembuatan CLI tools super cepat, dan pengolahan data konkurensi tinggi.
4. **Java:** Pemahaman mendalam ekosistem JVM, pengembangan dan kustomisasi plugin server, serta optimasi *garbage collection* (Aikar's Flags / GraalVM).
5. **Python:** Bahasa utama untuk *workflow automation*, orkestrasi AI/LLM, *data scraping/processing*, serta *backtesting* algoritma finansial.

### C. Deep-Dive Domain 01: Game Server Architecture (Minecraft Full-Config Specialist)
- **Deskripsi:** Merancang, mengonfigurasi penuh (*full-config*), dan mengoptimalkan server Minecraft skala produksi yang stabil dan bebas lag.
- **Genre Spesialisasi:**
  - **SMP (Survival Multiplayer):** Sistem ekonomi seimbang, proteksi klaim wilayah, *custom jobs/skills*, integrasi Discord-to-Server, dan sistem *anti-grief*.
  - **Vanilla High-Performance:** Optimasi Paper/Purpur/Folia untuk mempertahankan **20.0 TPS** konstan dengan jumlah pemain banyak tanpa mengubah esensi gameplay asli.
  - **One-Block Skyblock:** Konfigurasi penuh fase progresi blok, generator pulau kustom, *custom crates*, *tiered minions/generators*, dan *leaderboards*.
- **Keahlian Teknis Server:**
  - *Full-Config Plugins:* LuckPerms (hierarki permission kompleks), Vault, EssentialsX, WorldGuard, Citizens, DeluxeMenus (custom GUI), MythicMobs, dan sistem Anti-Cheat (Grim/Vulcan).
  - *Infrastruktur & Tuning:* Optimasi parameter JVM, integrasi database MySQL/MariaDB & Redis untuk sinkronisasi data, serta sistem *automated off-site backup*.

### D. Deep-Dive Domain 02: AI, Large Language Models (LLM) & Automation
- **Deskripsi:** Membangun sistem cerdas dan alur kerja otomatis menggunakan model bahasa terbaru.
- **Cakupan Teknis:**
  - Integrasi API multi-model (OpenAI SDK, Gemini, Groq, OpenRouter, 9Router) dengan sistem *fallback* dan *key rotation*.
  - Pembuatan *Autonomous AI Agents* dan asisten terintegrasi untuk mempercepat penulisan kode dan operasional sistem.
  - *Workflow Automation:* Bot otomatis, *scheduled cron tasks*, pipeline pemrosesan data, dan integrasi webhook lintas platform.

### E. Deep-Dive Domain 03: Network Infrastructure, VPN & DNS (TKJ Core)
- **Deskripsi:** Fondasi kuat dari jurusan Teknik Komputer dan Jaringan (TKJ) dalam mengelola konektivitas, privasi, dan keamanan server.
- **Cakupan Teknis:**
  - **VPN Architecture:** Deployment dan konfigurasi jalur komunikasi terenkripsi (WireGuard, OpenVPN, Tailscale/ZeroTier mesh networking) untuk akses server privat yang aman.
  - **DNS Management:** Konfigurasi *custom DNS resolver*, *DNS-over-HTTPS (DoH)*, *sinkhole/filtering* iklan & trafik berbahaya (Pi-hole/AdGuard Home/Unbound), serta manajemen routing domain & Cloudflare proxy.
  - **Linux Server Administration:** Manajemen VPS, konfigurasi *firewall* (UFW/iptables), *reverse proxy* (Nginx/Caddy), dan manajemen proses (PM2/Docker).

### F. Deep-Dive Domain 04: Financial Markets (Forex, Crypto, & Saham)
- **Deskripsi:** Riset aktif dan analisis pasar keuangan global dengan pendekatan terstruktur dan berbasis data.
- **Instrumen Pasar:**
  - **Forex (Foreign Exchange):** Analisis pasangan mata uang utama (*Major Pairs*) dan komoditas (XAUUSD/Gold), fokus pada sesi likuiditas (London/New York) dan struktur makroekonomi.
  - **Cryptocurrency:** Analisis siklus pasar aset digital (Bitcoin, Ethereum, Altcoins), metrik *on-chain*, dan dinamika *orderflow*.
  - **Saham (Equities):** Evaluasi teknikal dan fundamental pada emiten potensial serta manajemen alokasi portofolio.
- **Pendekatan:** Kombinasi *Price Action / Smart Money Concepts (SMC)*, manajemen risiko ketat (*Risk-to-Reward Ratio & Position Sizing*), serta eksplorasi otomasi indikator/alert.

---

## 2. Directory Structure (diizinkan untuk dikembangkan)
```text
src/
├── app/
│   ├── layout.tsx                 # Root layout, dark mode, fonts (Inter + JetBrains Mono)
│   ├── page.tsx                   # Main Scrollytelling Assembly
│   └── globals.css                # Tailwind directives + custom scrollbar & utility classes
├── components/
│   ├── canvas/
│   │   ├── CreatureFollower.tsx   # Interactive IK Dragon & Cyber-Spider (Mouse + Touch)
│   │   ├── LandoRevealHero.tsx    # Dual-layer fluid mask hero + kinetic title
│   │   └── Icon3DCard.tsx         # Three.js / CSS 3D Tilt card with 3D icons
│   ├── motion/
│   │   ├── SmoothScroll.tsx       # Lenis + GSAP ScrollTrigger provider
│   │   ├── VelocityMarquee.tsx    # Scroll-velocity sensitive kinetic text band
│   │   └── ScrambleText.tsx       # Telemetry character decode component
│   └── sections/
│       ├── Navbar.tsx             # Floating telemetry bar, Creature Mode Switcher, FPS meter
│       ├── KineticManifesto.tsx   # Word-by-word scroll-scrubbed narrative bio
│       ├── TechArsenalSection.tsx # 3D Cards for JS, Node.js, Rust, Java, Python
│       ├── StickyDomains.tsx      # Pinned split-screen deep dive (Minecraft, AI, VPN/DNS, Finance)
│       ├── MinecraftSpecModal.tsx # Interactive full-config SMP/Vanilla/One-Block inspector
│       ├── FinancialTerminal.tsx  # Interactive Forex/Crypto/Stock analysis telemetry widget
│       └── Footer.tsx             # System status footer & contact links
└── lib/
    └── portfolio-data.ts          # Complete structured dataset of Sultan Faiz Ar Rasyid
```

### 8. `postcss.config.js`

- **Path:** `postcss.config.js`
- **Bahasa:** `javascript`
- **Ukuran:** `83.00 B`

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### 9. `project_scraper.py`

- **Path:** `project_scraper.py`
- **Bahasa:** `python`
- **Ukuran:** `15.17 KB`

```python
from __future__ import annotations

import argparse
import mimetypes
from datetime import datetime
from pathlib import Path


# ============================================================
# KONFIGURASI
# ============================================================

DEFAULT_EXCLUDED_DIRS = {
    ".git",
    ".hg",
    ".svn",
    ".idea",
    ".vscode",
    ".venv",
    "venv",
    "env",
    "__pycache__",
    "node_modules",
    "dist",
    "build",
    "target",
    ".next",
    ".nuxt",
    "coverage",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
}

DEFAULT_EXCLUDED_FILES = {
    ".DS_Store",
    "Thumbs.db",
}

# File yang umumnya bukan source code / tidak perlu dimasukkan.
DEFAULT_EXCLUDED_EXTENSIONS = {
    ".pyc",
    ".pyo",
    ".class",
    ".o",
    ".obj",
    ".dll",
    ".exe",
    ".so",
    ".dylib",
    ".bin",
    ".lock",
    ".map",
}

# Ekstensi yang dianggap sebagai source/text.
TEXT_EXTENSIONS = {
    ".py",
    ".pyw",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".mjs",
    ".cjs",
    ".java",
    ".kt",
    ".kts",
    ".go",
    ".rs",
    ".c",
    ".h",
    ".cpp",
    ".hpp",
    ".cc",
    ".hh",
    ".cs",
    ".php",
    ".rb",
    ".swift",
    ".dart",
    ".lua",
    ".r",
    ".sql",
    ".sh",
    ".bash",
    ".zsh",
    ".fish",
    ".ps1",
    ".bat",
    ".cmd",
    ".html",
    ".htm",
    ".css",
    ".scss",
    ".sass",
    ".less",
    ".vue",
    ".svelte",
    ".xml",
    ".xsl",
    ".yaml",
    ".yml",
    ".json",
    ".toml",
    ".ini",
    ".cfg",
    ".conf",
    ".env",
    ".md",
    ".txt",
    ".rst",
    ".graphql",
    ".gql",
}

LANGUAGE_MAP = {
    ".py": "python",
    ".pyw": "python",
    ".js": "javascript",
    ".jsx": "jsx",
    ".ts": "typescript",
    ".tsx": "tsx",
    ".mjs": "javascript",
    ".cjs": "javascript",
    ".java": "java",
    ".kt": "kotlin",
    ".kts": "kotlin",
    ".go": "go",
    ".rs": "rust",
    ".c": "c",
    ".h": "c",
    ".cpp": "cpp",
    ".hpp": "cpp",
    ".cc": "cpp",
    ".hh": "cpp",
    ".cs": "csharp",
    ".php": "php",
    ".rb": "ruby",
    ".swift": "swift",
    ".dart": "dart",
    ".lua": "lua",
    ".sql": "sql",
    ".sh": "bash",
    ".bash": "bash",
    ".zsh": "zsh",
    ".fish": "fish",
    ".ps1": "powershell",
    ".bat": "bat",
    ".cmd": "bat",
    ".html": "html",
    ".htm": "html",
    ".css": "css",
    ".scss": "scss",
    ".sass": "sass",
    ".less": "less",
    ".vue": "vue",
    ".svelte": "svelte",
    ".xml": "xml",
    ".yaml": "yaml",
    ".yml": "yaml",
    ".json": "json",
    ".toml": "toml",
    ".ini": "ini",
    ".cfg": "ini",
    ".conf": "text",
    ".env": "dotenv",
    ".md": "markdown",
    ".txt": "text",
    ".rst": "rst",
    ".graphql": "graphql",
    ".gql": "graphql",
}


# ============================================================
# UTILITAS
# ============================================================

def format_size(size: int) -> str:
    """Mengubah ukuran byte menjadi format yang mudah dibaca."""

    units = ["B", "KB", "MB", "GB"]

    value = float(size)

    for unit in units:
        if value < 1024:
            return f"{value:.2f} {unit}"

        value /= 1024

    return f"{value:.2f} TB"


def detect_language(file_path: Path) -> str:
    """Mendeteksi bahasa berdasarkan ekstensi file."""

    extension = file_path.suffix.lower()

    if extension in LANGUAGE_MAP:
        return LANGUAGE_MAP[extension]

    return "text"


def is_probably_binary(file_path: Path) -> bool:
    """
    Mendeteksi apakah file kemungkinan merupakan file binary.
    """

    try:
        with file_path.open("rb") as file:
            chunk = file.read(8192)

        if b"\x00" in chunk:
            return True

        # Jika MIME mengatakan image/audio/video/archive,
        # anggap binary.
        mime_type, _ = mimetypes.guess_type(str(file_path))

        if mime_type:
            if (
                mime_type.startswith("image/")
                or mime_type.startswith("audio/")
                or mime_type.startswith("video/")
            ):
                return True

        return False

    except (PermissionError, OSError):
        return True


def read_text_file(file_path: Path) -> str:
    """
    Membaca file dengan beberapa fallback encoding.
    """

    encodings = [
        "utf-8",
        "utf-8-sig",
        "cp1252",
        "latin-1",
    ]

    for encoding in encodings:
        try:
            return file_path.read_text(encoding=encoding)
        except UnicodeDecodeError:
            continue
        except (PermissionError, OSError) as error:
            return f"[ERROR: Tidak dapat membaca file: {error}]"

    return "[ERROR: Encoding file tidak dapat dikenali]"


def should_exclude_directory(
    directory: Path,
    excluded_dirs: set[str],
) -> bool:

    return directory.name in excluded_dirs


def should_exclude_file(
    file_path: Path,
    excluded_files: set[str],
    excluded_extensions: set[str],
) -> bool:

    if file_path.name in excluded_files:
        return True

    if file_path.suffix.lower() in excluded_extensions:
        return True

    return False


# ============================================================
# SCANNER
# ============================================================

def scan_project(
    project_root: Path,
    excluded_dirs: set[str],
    excluded_files: set[str],
    excluded_extensions: set[str],
    max_file_size: int,
):
    """
    Memindai seluruh project.

    Return:
        list[Path]
    """

    files = []

    for path in project_root.rglob("*"):

        if not path.is_file():
            continue

        # Cek parent directory.
        relative_parts = path.relative_to(project_root).parts

        if any(
            part in excluded_dirs
            for part in relative_parts[:-1]
        ):
            continue

        if should_exclude_file(
            path,
            excluded_files,
            excluded_extensions,
        ):
            continue

        try:
            size = path.stat().st_size
        except OSError:
            continue

        if size > max_file_size:
            continue

        if is_probably_binary(path):
            continue

        files.append(path)

    return sorted(
        files,
        key=lambda p: str(
            p.relative_to(project_root)
        ).lower()
    )


# ============================================================
# TREE
# ============================================================

def build_tree(project_root: Path, files: list[Path]) -> str:
    """
    Membuat representasi tree dari project.
    """

    tree = [f"📁 {project_root.name}/"]

    relative_files = [
        path.relative_to(project_root)
        for path in files
    ]

    directories = set()

    for relative_file in relative_files:
        parent = relative_file.parent

        while parent != Path("."):
            directories.add(parent)
            parent = parent.parent

    all_paths = list(directories) + relative_files

    all_paths.sort(
        key=lambda p: (
            len(p.parts),
            str(p).lower()
        )
    )

    for index, relative_path in enumerate(all_paths):

        depth = len(relative_path.parts)

        prefix = "│   " * (depth - 1)

        is_last = index == len(all_paths) - 1

        connector = "└── " if is_last else "├── "

        if relative_path in directories:
            name = f"📁 {relative_path.name}/"
        else:
            name = f"📄 {relative_path.name}"

        tree.append(
            f"{prefix}{connector}{name}"
        )

    return "\n".join(tree)


# ============================================================
# STATISTIK
# ============================================================

def calculate_statistics(
    project_root: Path,
    files: list[Path],
):
    total_size = 0
    total_lines = 0

    extensions = {}

    for file_path in files:

        try:
            size = file_path.stat().st_size
        except OSError:
            continue

        total_size += size

        extension = file_path.suffix.lower() or "[tanpa ekstensi]"

        extensions[extension] = (
            extensions.get(extension, 0) + 1
        )

        try:
            content = read_text_file(file_path)

            if content:
                total_lines += len(
                    content.splitlines()
                )

        except Exception:
            pass

    return {
        "total_files": len(files),
        "total_size": total_size,
        "total_lines": total_lines,
        "extensions": extensions,
    }


# ============================================================
# MARKDOWN GENERATOR
# ============================================================

def generate_markdown(
    project_root: Path,
    files: list[Path],
) -> str:

    stats = calculate_statistics(
        project_root,
        files,
    )

    generated_at = datetime.now().strftime(
        "%Y-%m-%d %H:%M:%S"
    )

    output = []

    # --------------------------------------------------------
    # HEADER
    # --------------------------------------------------------

    output.append(
        f"# Project Scrape — `{project_root.name}`"
    )

    output.append("")

    output.append(
        "> Dokumentasi otomatis struktur direktori, "
        "nama file, metadata, dan source code project."
    )

    output.append("")

    output.append(
        f"**Dibuat:** `{generated_at}`"
    )

    output.append("")

    # --------------------------------------------------------
    # STATISTIK
    # --------------------------------------------------------

    output.append("## 📊 Statistik Project")

    output.append("")

    output.append("| Informasi | Nilai |")
    output.append("|---|---:|")
    output.append(
        f"| Total file | {stats['total_files']} |"
    )
    output.append(
        f"| Total baris | {stats['total_lines']:,} |"
    )
    output.append(
        f"| Total ukuran | {format_size(stats['total_size'])} |"
    )

    output.append("")

    # --------------------------------------------------------
    # EXTENSION
    # --------------------------------------------------------

    output.append("### Distribusi File")

    output.append("")

    output.append("| Ekstensi | Jumlah |")
    output.append("|---|---:|")

    for extension, count in sorted(
        stats["extensions"].items(),
        key=lambda item: (-item[1], item[0]),
    ):
        output.append(
            f"| `{extension}` | {count} |"
        )

    output.append("")

    # --------------------------------------------------------
    # TREE
    # --------------------------------------------------------

    output.append("## 🌳 Struktur Project")

    output.append("")

    output.append("```text")

    output.append(
        build_tree(
            project_root,
            files,
        )
    )

    output.append("```")

    output.append("")

    # --------------------------------------------------------
    # FILE INDEX
    # --------------------------------------------------------

    output.append("## 📑 Daftar File")

    output.append("")

    output.append("| No. | File | Bahasa | Ukuran |")
    output.append("|---:|---|---|---:|")

    for index, file_path in enumerate(files, 1):

        relative_path = file_path.relative_to(
            project_root
        )

        try:
            size = file_path.stat().st_size
        except OSError:
            size = 0

        language = detect_language(file_path)

        output.append(
            f"| {index} | `{relative_path}` | "
            f"`{language}` | {format_size(size)} |"
        )

    output.append("")

    # --------------------------------------------------------
    # SOURCE CODE
    # --------------------------------------------------------

    output.append(
        "## 💻 Source Code"
    )

    output.append("")

    for index, file_path in enumerate(files, 1):

        relative_path = file_path.relative_to(
            project_root
        )

        language = detect_language(file_path)

        try:
            size = file_path.stat().st_size
        except OSError:
            size = 0

        content = read_text_file(file_path)

        output.append(
            f"### {index}. `{relative_path}`"
        )

        output.append("")

        output.append(
            f"- **Path:** `{relative_path}`"
        )

        output.append(
            f"- **Bahasa:** `{language}`"
        )

        output.append(
            f"- **Ukuran:** `{format_size(size)}`"
        )

        output.append("")

        output.append(
            f"```{language}"
        )

        output.append(content.rstrip())

        output.append("```")

        output.append("")

    return "\n".join(output)


# ============================================================
# MAIN
# ============================================================

def main():

    parser = argparse.ArgumentParser(
        description=(
            "Scrape struktur, nama file, metadata, "
            "dan source code sebuah project."
        )
    )

    parser.add_argument(
        "project",
        nargs="?",
        default=".",
        help="Lokasi folder project.",
    )

    parser.add_argument(
        "-o",
        "--output",
        default="project_scrape.md",
        help="Nama file output.",
    )

    parser.add_argument(
        "--max-size",
        type=int,
        default=5,
        help=(
            "Ukuran maksimum file dalam MB. "
            "Default: 5 MB."
        ),
    )

    parser.add_argument(
        "--include-env",
        action="store_true",
        help="Masukkan file .env.",
    )

    args = parser.parse_args()

    project_root = Path(
        args.project
    ).resolve()

    if not project_root.exists():

        print(
            f"[ERROR] Folder tidak ditemukan: "
            f"{project_root}"
        )

        return 1

    if not project_root.is_dir():

        print(
            f"[ERROR] Path bukan folder: "
            f"{project_root}"
        )

        return 1

    excluded_dirs = set(
        DEFAULT_EXCLUDED_DIRS
    )

    excluded_files = set(
        DEFAULT_EXCLUDED_FILES
    )

    excluded_extensions = set(
        DEFAULT_EXCLUDED_EXTENSIONS
    )

    if not args.include_env:
        excluded_files.add(".env")

    max_file_size = (
        args.max_size * 1024 * 1024
    )

    print("=" * 60)
    print("PROJECT SCRAPER")
    print("=" * 60)

    print(
        f"Project : {project_root}"
    )

    print(
        f"Output  : {args.output}"
    )

    print(
        f"Max file: {args.max_size} MB"
    )

    print("-" * 60)

    print("Memindai project...")

    files = scan_project(
        project_root=project_root,
        excluded_dirs=excluded_dirs,
        excluded_files=excluded_files,
        excluded_extensions=excluded_extensions,
        max_file_size=max_file_size,
    )

    print(
        f"Ditemukan {len(files)} file."
    )

    print("Membuat dokumentasi...")

    markdown = generate_markdown(
        project_root,
        files,
    )

    output_path = Path(
        args.output
    ).resolve()

    output_path.write_text(
        markdown,
        encoding="utf-8",
    )

    print("-" * 60)

    print(
        f"[SELESAI] Dokumentasi dibuat:"
    )

    print(output_path)

    print("=" * 60)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
```

### 10. `src/app/globals.css`

- **Path:** `src/app/globals.css`
- **Bahasa:** `css`
- **Ukuran:** `1.69 KB`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #09090b;
  --foreground: #f4f4f5;
  --surface: #111113;
  --surface-hover: #18181b;
  --border: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(255, 255, 255, 0.18);
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono: "JetBrains Mono", "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

html {
  background-color: #09090b;
  color: #f4f4f5;
  color-scheme: dark;
  scroll-behavior: auto;
}

body {
  background-color: #09090b;
  color: #f4f4f5;
  overflow-x: hidden;
  font-family: var(--font-sans);
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Lenis smooth scrolling standard classes */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}

/* Subtle modern scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #09090b;
}

::-webkit-scrollbar-thumb {
  background: #27272a;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #3f3f46;
}

/* Custom text selection */
::selection {
  background-color: #27272a;
  color: #fafafa;
}

/* Anti-aliasing and precision layout helpers */
.hairline-border {
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.hairline-border:hover {
  border-color: rgba(255, 255, 255, 0.18);
}
```

### 11. `src/app/layout.tsx`

- **Path:** `src/app/layout.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `1.12 KB`

```tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sultan Faiz Ar Rasyid // Systems Builder & TKJ Network Engineer",
  description:
    "Portfolio of Sultan Faiz Ar Rasyid. Grade 12 SMK TKJ. High-performance Minecraft server architecture (20.0 TPS), WireGuard VPN, DoH DNS, Rust systems, Node.js runtimes, autonomous LLM agents, and quantitative market telemetry.",
  keywords: [
    "Sultan Faiz Ar Rasyid",
    "zorafaiz",
    "SMK TKJ",
    "Minecraft Server Specialist",
    "WireGuard VPN",
    "Unbound DNS",
    "Systems Builder",
    "Rust",
    "Node.js",
  ],
  authors: [{ name: "Sultan Faiz Ar Rasyid" }],
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="bg-background text-foreground min-h-screen antialiased selection:bg-zinc-800 selection:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
```

### 12. `src/app/page.tsx`

- **Path:** `src/app/page.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `1.68 KB`

```tsx
import React from "react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "@/components/sections/Navbar";
import { CreatureFollower } from "@/components/canvas/CreatureFollower";
import { LandoRevealHero } from "@/components/canvas/LandoRevealHero";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { KineticManifesto } from "@/components/sections/KineticManifesto";
import { TechArsenalSection } from "@/components/sections/TechArsenalSection";
import { StickyDomains } from "@/components/sections/StickyDomains";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-[#09090b] text-[#f4f4f5] selection:bg-zinc-800 selection:text-zinc-100 overflow-x-hidden">
        {/* Floating Navbar with Creature Switcher and Telemetry */}
        <Navbar />

        {/* Procedural Canvas Overlay: Mecha-Dragon & Cyber-Spider Follower */}
        <CreatureFollower />

        {/* Interactive Feature #1: Lando Norris Fluid Trail Reveal Hero */}
        <LandoRevealHero />

        {/* Dynamic Velocity-Skew Marquee Band */}
        <VelocityMarquee />

        {/* Scroll-Scrubbed Kinetic Typography Manifesto */}
        <KineticManifesto />

        {/* 3D Tech Arsenal (Three.js WebGL + 3D Tilt Cards) */}
        <TechArsenalSection />

        {/* Velocity-Skew Marquee Mid Ribbon */}
        <VelocityMarquee />

        {/* Pinned Sticky Architecture Split-Screen: 4 Domains + Interactive Tools */}
        <StickyDomains />

        {/* Comprehensive System Spec Footer */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
```

### 13. `src/components/canvas/CreatureFollower.tsx`

- **Path:** `src/components/canvas/CreatureFollower.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `17.93 KB`

```tsx
"use client";

import React, { useEffect, useRef, useState } from "react";

export type CreatureMode = "dragon" | "spider" | "off";

interface Point2D {
  x: number;
  y: number;
}

interface SpiderLeg {
  id: number;
  side: "left" | "right";
  index: number;
  baseOffset: Point2D;
  currentFoot: Point2D;
  targetFoot: Point2D;
  liftFoot: Point2D;
  stepProgress: number; // 0 to 1
  isStepping: boolean;
  stepLength: number;
}

export function CreatureFollower() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<CreatureMode>("dragon");
  const modeRef = useRef<CreatureMode>("dragon");

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    // Listen for global creature mode change events from Navbar
    const handleModeChange = (e: Event) => {
      const customEvent = e as CustomEvent<CreatureMode>;
      if (customEvent.detail) {
        setMode(customEvent.detail);
      }
    };

    window.addEventListener("creature-mode-change", handleModeChange);
    return () => {
      window.removeEventListener("creature-mode-change", handleModeChange);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Pointer state
    const pointer: Point2D = { x: width * 0.5, y: height * 0.35 };
    const target: Point2D = { x: pointer.x, y: pointer.y };
    let hasPointerActivity = false;
    let lastActivityTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      hasPointerActivity = true;
      lastActivityTime = performance.now();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        target.x = e.touches[0].clientX;
        target.y = e.touches[0].clientY;
        hasPointerActivity = true;
        lastActivityTime = performance.now();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // --- MECHA-DRAGON KINEMATICS DATA ---
    const DRAGON_SEGMENTS = 24;
    const SEGMENT_DISTANCE = 18;
    const dragonSpine: Point2D[] = [];
    const dragonAngles: number[] = [];
    for (let i = 0; i < DRAGON_SEGMENTS; i++) {
      dragonSpine.push({ x: pointer.x - i * SEGMENT_DISTANCE, y: pointer.y });
      dragonAngles.push(0);
    }
    let dragonVel: Point2D = { x: 0, y: 0 };

    // --- CYBER-SPIDER KINEMATICS DATA ---
    const spiderPos: Point2D = { x: pointer.x, y: pointer.y };
    let spiderAngle = 0;
    const spiderLegs: SpiderLeg[] = [];
    const LEG_COUNT = 8;
    for (let i = 0; i < LEG_COUNT; i++) {
      const isLeft = i < 4;
      const legIndex = isLeft ? i : i - 4;
      const angleOffset = isLeft
        ? -Math.PI * 0.5 - (legIndex - 1.5) * 0.35
        : Math.PI * 0.5 + (legIndex - 1.5) * 0.35;
      const radius = 60 + legIndex * 12;
      const initialPos = {
        x: spiderPos.x + Math.cos(angleOffset) * radius,
        y: spiderPos.y + Math.sin(angleOffset) * radius,
      };

      spiderLegs.push({
        id: i,
        side: isLeft ? "left" : "right",
        index: legIndex,
        baseOffset: {
          x: isLeft ? -12 : 12,
          y: (legIndex - 1.5) * 10,
        },
        currentFoot: { ...initialPos },
        targetFoot: { ...initialPos },
        liftFoot: { ...initialPos },
        stepProgress: 1,
        isStepping: false,
        stepLength: radius,
      });
    }

    let isVisible = true;
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let prevTime = performance.now();

    // ----------------------------------------------------
    // MAIN PROCEDURAL RENDER LOOP
    // ----------------------------------------------------
    const renderLoop = (time: number) => {
      animFrame = requestAnimationFrame(renderLoop);
      if (!isVisible) return;

      const dt = Math.min((time - prevTime) / 1000, 0.1);
      prevTime = time;

      ctx.clearRect(0, 0, width, height);

      const currentMode = modeRef.current;
      if (currentMode === "off") return;

      // Ambient wandering when idle
      const idleTime = time - lastActivityTime;
      let effectiveTarget = { ...target };
      if (!hasPointerActivity || idleTime > 3500) {
        const tSec = time * 0.001;
        effectiveTarget.x =
          width * 0.5 + Math.sin(tSec * 0.7) * (width * 0.32) + Math.cos(tSec * 1.3) * 60;
        effectiveTarget.y =
          height * 0.5 + Math.cos(tSec * 0.5) * (height * 0.28) + Math.sin(tSec * 1.1) * 40;
      }

      if (currentMode === "dragon") {
        // --------------------------------------------------
        // RENDER: PROCEDURAL MECHA-DRAGON
        // --------------------------------------------------
        // Smooth spring physics for head
        const headTargetDistX = effectiveTarget.x - dragonSpine[0].x;
        const headTargetDistY = effectiveTarget.y - dragonSpine[0].y;
        const headDist = Math.hypot(headTargetDistX, headTargetDistY);

        const speedFactor = Math.min(headDist * 0.08, 14);
        dragonVel.x += (headTargetDistX * 0.05 - dragonVel.x) * 0.15;
        dragonVel.y += (headTargetDistY * 0.05 - dragonVel.y) * 0.15;

        dragonSpine[0].x += dragonVel.x;
        dragonSpine[0].y += dragonVel.y;

        // Slithering sine wave
        const slither = Math.sin(time * 0.006) * 1.8;

        // Inverse Kinematics / Distance constraints along the 24 vertebrae
        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          const prev = dragonSpine[i - 1];
          const curr = dragonSpine[i];

          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          let angle = Math.atan2(dy, dx);

          // Add subtle dynamic undulation
          angle += (Math.sin(time * 0.005 - i * 0.35) * slither * (i / DRAGON_SEGMENTS)) * 0.12;

          curr.x = prev.x + Math.cos(angle) * SEGMENT_DISTANCE;
          curr.y = prev.y + Math.sin(angle) * SEGMENT_DISTANCE;

          dragonAngles[i] = angle;
        }
        dragonAngles[0] = Math.atan2(dragonVel.y, dragonVel.x);

        // Draw mechanical wings around segments 4 & 5
        const wingPivot = dragonSpine[4];
        const wingAngle = dragonAngles[4];
        const flapCycle = Math.sin(time * 0.008) * 0.5;

        ctx.save();
        ctx.translate(wingPivot.x, wingPivot.y);
        ctx.rotate(wingAngle);

        // Left mechanical wing
        ctx.save();
        ctx.rotate(-Math.PI * 0.5 + flapCycle);
        ctx.strokeStyle = "rgba(228, 228, 231, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(35, -20);
        ctx.lineTo(70, -10);
        ctx.lineTo(85, 15);
        ctx.lineTo(50, 20);
        ctx.lineTo(25, 12);
        ctx.closePath();
        ctx.fillStyle = "rgba(16, 185, 129, 0.06)";
        ctx.fill();
        ctx.stroke();

        // Wing rib spars
        ctx.beginPath();
        ctx.moveTo(35, -20);
        ctx.lineTo(50, 20);
        ctx.moveTo(70, -10);
        ctx.lineTo(85, 15);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();
        ctx.restore();

        // Right mechanical wing
        ctx.save();
        ctx.rotate(Math.PI * 0.5 - flapCycle);
        ctx.strokeStyle = "rgba(228, 228, 231, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(35, 20);
        ctx.lineTo(70, 10);
        ctx.lineTo(85, -15);
        ctx.lineTo(50, -20);
        ctx.lineTo(25, -12);
        ctx.closePath();
        ctx.fillStyle = "rgba(16, 185, 129, 0.06)";
        ctx.fill();
        ctx.stroke();

        // Wing rib spars
        ctx.beginPath();
        ctx.moveTo(35, 20);
        ctx.lineTo(50, -20);
        ctx.moveTo(70, 10);
        ctx.lineTo(85, -15);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();
        ctx.restore();

        ctx.restore();

        // Draw articulated spine ribs and carapace
        for (let i = DRAGON_SEGMENTS - 1; i >= 1; i--) {
          const pt = dragonSpine[i];
          const ang = dragonAngles[i];
          const segRadius = Math.max(2, 14 * (1 - i / DRAGON_SEGMENTS));

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(ang);

          // Vertebra ring
          ctx.strokeStyle =
            i % 2 === 0 ? "rgba(228, 228, 231, 0.5)" : "rgba(161, 161, 170, 0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(0, 0, segRadius * 0.6, 0, Math.PI * 2);
          ctx.stroke();

          // Ribs extending perpendicularly
          if (i >= 2 && i <= 16) {
            const ribWidth = segRadius * 1.8;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
            ctx.beginPath();
            ctx.moveTo(-segRadius * 0.3, -ribWidth);
            ctx.lineTo(0, -segRadius * 0.5);
            ctx.lineTo(segRadius * 0.3, -ribWidth);

            ctx.moveTo(-segRadius * 0.3, ribWidth);
            ctx.lineTo(0, segRadius * 0.5);
            ctx.lineTo(segRadius * 0.3, ribWidth);
            ctx.stroke();
          }

          // Dorsal fin vanes on tail (segments 14 to 22)
          if (i > 13 && i < 22) {
            ctx.strokeStyle = "rgba(16, 185, 129, 0.5)";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(segRadius * 2.2, 0);
            ctx.stroke();
          }

          ctx.restore();
        }

        // Spine central neural link cable
        ctx.beginPath();
        ctx.moveTo(dragonSpine[0].x, dragonSpine[0].y);
        for (let i = 1; i < DRAGON_SEGMENTS; i++) {
          ctx.lineTo(dragonSpine[i].x, dragonSpine[i].y);
        }
        ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Mecha-Dragon Head (sharp angular geometry)
        const head = dragonSpine[0];
        const headAngle = dragonAngles[0];

        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(headAngle + Math.PI); // Facing forward along velocity

        // Main geometric armored skull
        ctx.beginPath();
        ctx.moveTo(22, 0); // Snout
        ctx.lineTo(10, -9);
        ctx.lineTo(-12, -14); // Horn left
        ctx.lineTo(-8, -6);
        ctx.lineTo(-16, 0); // Neck joint
        ctx.lineTo(-8, 6);
        ctx.lineTo(-12, 14); // Horn right
        ctx.lineTo(10, 9);
        ctx.closePath();
        ctx.fillStyle = "#111113";
        ctx.fill();
        ctx.strokeStyle = "#e4e4e7";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Dual emerald optic sensors
        ctx.fillStyle = "#10b981";
        ctx.beginPath();
        ctx.arc(6, -4, 2, 0, Math.PI * 2);
        ctx.arc(6, 4, 2, 0, Math.PI * 2);
        ctx.fill();

        // Subtle optic telemetry crosshair
        ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(6, -10);
        ctx.lineTo(6, 10);
        ctx.moveTo(-2, 0);
        ctx.lineTo(16, 0);
        ctx.stroke();

        ctx.restore();
      } else if (currentMode === "spider") {
        // --------------------------------------------------
        // RENDER: PROCEDURAL CYBER-SPIDER
        // --------------------------------------------------
        // Chassis smoothly lerps toward target
        const dx = effectiveTarget.x - spiderPos.x;
        const dy = effectiveTarget.y - spiderPos.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 2) {
          spiderPos.x += dx * 0.06;
          spiderPos.y += dy * 0.06;
          const targetAngle = Math.atan2(dy, dx);
          // Angle lerp
          const angleDiff = Math.atan2(
            Math.sin(targetAngle - spiderAngle),
            Math.cos(targetAngle - spiderAngle)
          );
          spiderAngle += angleDiff * 0.08;
        }

        // Update legs with step-target IK
        const cosA = Math.cos(spiderAngle);
        const sinA = Math.sin(spiderAngle);

        spiderLegs.forEach((leg) => {
          // World position of leg base on body
          const baseWorld = {
            x: spiderPos.x + leg.baseOffset.x * cosA - leg.baseOffset.y * sinA,
            y: spiderPos.y + leg.baseOffset.x * sinA + leg.baseOffset.y * cosA,
          };

          // Ideal foot position relative to body direction
          const legReach = 55 + leg.index * 14;
          const sideAngle = leg.side === "left" ? -Math.PI * 0.5 : Math.PI * 0.5;
          const fwdBias = (1.5 - leg.index) * 0.35;
          const idealAngle = spiderAngle + sideAngle + fwdBias;

          const idealFoot = {
            x: spiderPos.x + Math.cos(idealAngle) * legReach,
            y: spiderPos.y + Math.sin(idealAngle) * legReach,
          };

          // Check if foot is too far from ideal position
          const stretch = Math.hypot(
            leg.currentFoot.x - idealFoot.x,
            leg.currentFoot.y - idealFoot.y
          );

          // Alternating phase step: odd legs step together, even legs step together
          const groupCanStep = (leg.id % 2 === 0 && Math.floor(time / 200) % 2 === 0) ||
            (leg.id % 2 !== 0 && Math.floor(time / 200) % 2 !== 0);

          if (!leg.isStepping && stretch > 32 && groupCanStep) {
            leg.isStepping = true;
            leg.stepProgress = 0;
            leg.liftFoot = { ...leg.currentFoot };
            // Predict ahead based on velocity
            leg.targetFoot = {
              x: idealFoot.x + (dx > 0 ? 12 : -12),
              y: idealFoot.y + (dy > 0 ? 12 : -12),
            };
          }

          if (leg.isStepping) {
            leg.stepProgress += dt * 4.5;
            if (leg.stepProgress >= 1) {
              leg.stepProgress = 1;
              leg.isStepping = false;
              leg.currentFoot = { ...leg.targetFoot };
            } else {
              // Interpolate with parabolic lift
              const p = leg.stepProgress;
              const lift = Math.sin(p * Math.PI) * 16;
              leg.currentFoot.x = leg.liftFoot.x + (leg.targetFoot.x - leg.liftFoot.x) * p;
              leg.currentFoot.y =
                leg.liftFoot.y + (leg.targetFoot.y - leg.liftFoot.y) * p - lift;
            }
          }

          // 2-Bone Analytical IK Solver for Knee Joint
          const femurLength = 40 + leg.index * 4;
          const tibiaLength = 48 + leg.index * 4;

          const legDx = leg.currentFoot.x - baseWorld.x;
          const legDy = leg.currentFoot.y - baseWorld.y;
          const legDist = Math.hypot(legDx, legDy);
          const clampedDist = Math.min(Math.max(legDist, 10), femurLength + tibiaLength - 2);

          const baseToFootAngle = Math.atan2(legDy, legDx);
          // Law of cosines for knee angle
          const cosFemur =
            (femurLength * femurLength + clampedDist * clampedDist - tibiaLength * tibiaLength) /
            (2 * femurLength * clampedDist);
          const femurAngleOffset = Math.acos(Math.min(Math.max(cosFemur, -1), 1));

          const kneeBendDirection = leg.side === "left" ? -1 : 1;
          const kneeAngle = baseToFootAngle + kneeBendDirection * femurAngleOffset;

          const kneeWorld = {
            x: baseWorld.x + Math.cos(kneeAngle) * femurLength,
            y: baseWorld.y + Math.sin(kneeAngle) * femurLength,
          };

          // Draw Leg Femur & Tibia
          ctx.strokeStyle = "rgba(228, 228, 231, 0.4)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(baseWorld.x, baseWorld.y);
          ctx.lineTo(kneeWorld.x, kneeWorld.y);
          ctx.lineTo(leg.currentFoot.x, leg.currentFoot.y);
          ctx.stroke();

          // Joint nodes
          ctx.fillStyle = "#10b981";
          ctx.beginPath();
          ctx.arc(kneeWorld.x, kneeWorld.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#e4e4e7";
          ctx.beginPath();
          ctx.arc(leg.currentFoot.x, leg.currentFoot.y, 2, 0, Math.PI * 2);
          ctx.fill();
        });

        // Draw Central Chassis (Thorax & Abdomen)
        ctx.save();
        ctx.translate(spiderPos.x, spiderPos.y);
        ctx.rotate(spiderAngle);

        // Abdomen (rear mechanical capsule)
        ctx.beginPath();
        ctx.ellipse(-18, 0, 16, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#111113";
        ctx.fill();
        ctx.strokeStyle = "rgba(228, 228, 231, 0.5)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Thorax (front cephalothorax)
        ctx.beginPath();
        ctx.rect(-6, -8, 16, 16);
        ctx.fillStyle = "#18181b";
        ctx.fill();
        ctx.strokeStyle = "#e4e4e7";
        ctx.stroke();

        // 4 Sensor eyes
        ctx.fillStyle = "#10b981";
        ctx.fillRect(8, -5, 2.5, 2.5);
        ctx.fillRect(8, 2.5, 2.5, 2.5);
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(5, -7, 2, 2);
        ctx.fillRect(5, 5, 2, 2);

        ctx.restore();
      }
    };

    animFrame = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40 select-none"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
```

### 14. `src/components/canvas/Icon3DCard.tsx`

- **Path:** `src/components/canvas/Icon3DCard.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `8.18 KB`

```tsx
"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { TechItem } from "@/lib/portfolio-data";
import { Cpu, CheckCircle2 } from "lucide-react";

interface Icon3DCardProps {
  item: TechItem;
  index: number;
}

export function Icon3DCard({ item, index }: Icon3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({});
  const [transformStyle, setTransformStyle] = useState<string>("none");

  // Three.js Procedural 3D Mesh setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animFrame: number;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let meshGroup: THREE.Group | null = null;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 3.6;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(120, 120, false);

      meshGroup = new THREE.Group();
      scene.add(meshGroup);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
      dirLight.position.set(5, 5, 5);
      scene.add(dirLight);

      const pointLight = new THREE.PointLight(
        new THREE.Color(item.color || "#10b981"),
        3.0,
        10
      );
      pointLight.position.set(-2, -2, 2);
      scene.add(pointLight);

      // Procedural metallic geometry based on tech item
      let geom: THREE.BufferGeometry;
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.color || "#e4e4e7"),
        metalness: 0.85,
        roughness: 0.25,
        wireframe: false,
      });

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      });

      switch (item.id) {
        case "javascript":
          geom = new THREE.IcosahedronGeometry(1.05, 0);
          break;
        case "nodejs":
          geom = new THREE.CylinderGeometry(0.9, 0.9, 0.8, 6);
          break;
        case "rust":
          geom = new THREE.TorusKnotGeometry(0.7, 0.22, 64, 8, 2, 3);
          break;
        case "java":
          geom = new THREE.OctahedronGeometry(1.0, 0);
          break;
        case "python":
          geom = new THREE.TorusGeometry(0.8, 0.28, 16, 32);
          break;
        default:
          geom = new THREE.DodecahedronGeometry(1.0, 0);
          break;
      }

      const mainMesh = new THREE.Mesh(geom, mat);
      const wireMesh = new THREE.Mesh(geom, wireMat);
      meshGroup.add(mainMesh);
      meshGroup.add(wireMesh);

      let isVisible = true;
      const onVisibility = () => {
        isVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);

      const render = (time: number) => {
        animFrame = requestAnimationFrame(render);
        if (!isVisible || !meshGroup || !renderer || !scene || !camera) return;

        const t = time * 0.001;
        meshGroup.rotation.x = t * 0.6 + index * 0.3;
        meshGroup.rotation.y = t * 0.8 + index * 0.2;

        renderer.render(scene, camera);
      };

      animFrame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrame);
        document.removeEventListener("visibilitychange", onVisibility);
        if (geom) geom.dispose();
        if (mat) mat.dispose();
        if (wireMat) wireMat.dispose();
        if (renderer) renderer.dispose();
      };
    } catch {
      // Graceful fallback if WebGL context creation fails
    }
  }, [item, index]);

  // Interactive 3D Perspective Tilt & Specular Glare
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
    );

    setGlareStyle({
      opacity: 0.15,
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.8), transparent 70%)`,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setGlareStyle({ opacity: 0 });
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        transition: "transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      className="relative group rounded-lg border border-white/[0.08] hover:border-white/[0.22] bg-[#111113] p-5 flex flex-col justify-between overflow-hidden shadow-sm transition-colors duration-200 select-none"
    >
      {/* Dynamic Specular Glare */}
      <div
        style={glareStyle}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-20 rounded-lg"
      />

      {/* Card Header & 3D WebGL Icon */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] uppercase text-zinc-500 border border-white/[0.06] px-2 py-0.5 rounded bg-zinc-900/80">
              <Cpu className="w-3 h-3 text-zinc-400" strokeWidth={1.5} />
              <span>{item.category}</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-100 mt-2">
              {item.name}
            </h3>
            <p className="font-mono text-xs text-zinc-400 mt-0.5">{item.spec}</p>
          </div>

          {/* Three.js Interactive 3D Geometry Canvas */}
          <div className="w-[84px] h-[84px] rounded border border-white/[0.06] bg-zinc-950/60 flex items-center justify-center overflow-hidden flex-shrink-0">
            <canvas ref={canvasRef} className="w-[80px] h-[80px]" />
          </div>
        </div>

        {/* Technical Details List */}
        <div className="mt-4 space-y-2">
          {item.details.map((detail, dIdx) => (
            <div key={dIdx} className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500/80 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Metrics & Proficiency Bar */}
      <div className="mt-6 pt-4 border-t border-white/[0.06]">
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px] mb-3">
          {item.metrics.map((metric, mIdx) => (
            <div key={mIdx} className="bg-zinc-900/50 p-1.5 rounded border border-white/[0.04]">
              <span className="text-zinc-500 block truncate">{metric.label}</span>
              <span className="text-zinc-200 font-medium block truncate">{metric.value}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center text-[11px] font-mono mb-1">
            <span className="text-zinc-500">INDEXED_PROFICIENCY</span>
            <span className="text-zinc-300 font-medium">{item.proficiency}%</span>
          </div>
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-zinc-300 transition-all duration-500 rounded-full"
              style={{ width: `${item.proficiency}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 15. `src/components/canvas/LandoRevealHero.tsx`

- **Path:** `src/components/canvas/LandoRevealHero.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `14.74 KB`

```tsx
"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Terminal, Shield, Cpu, Activity, ArrowDownRight } from "lucide-react";

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  maxAlpha: number;
}

export function LandoRevealHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // References for fluid trail points and pointer
  const pointsRef = useRef<TrailPoint[]>([]);
  const pointerRef = useRef<{ x: number; y: number; prevX: number; prevY: number; active: boolean }>({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    active: false,
  });

  // Preload images into memory for canvas rendering
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const tpImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let loadedCount = 0;
    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount >= 2) {
        setImagesLoaded(true);
      }
    };

    const bgImg = new window.Image();
    bgImg.src = "/bg.jpg";
    bgImg.onload = checkAllLoaded;
    bgImg.onerror = checkAllLoaded;
    bgImgRef.current = bgImg;

    const tpImg = new window.Image();
    tpImg.src = "/tp.png";
    tpImg.onload = checkAllLoaded;
    tpImg.onerror = checkAllLoaded;
    tpImgRef.current = tpImg;
  }, []);

  const addPoint = useCallback((x: number, y: number, velocity: number) => {
    // Dynamic brush radius scaling based on cursor speed
    const baseRadius = window.innerWidth < 768 ? 55 : 85;
    const dynamicRadius = Math.min(baseRadius + velocity * 2.8, 220);

    // Limit point pool to prevent memory bloat
    if (pointsRef.current.length > 50) {
      pointsRef.current.shift();
    }

    pointsRef.current.push({
      x,
      y,
      radius: dynamicRadius,
      alpha: 1.0,
      maxAlpha: 1.0,
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    // Offscreen mask canvas for compositing the fluid mask
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    let animFrame: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      maskCanvas.width = width * dpr;
      maskCanvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Pointer event listeners
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      const p = pointerRef.current;
      const vx = clientX - p.prevX;
      const vy = clientY - p.prevY;
      const velocity = Math.hypot(vx, vy);

      p.prevX = p.x;
      p.prevY = p.y;
      p.x = clientX;
      p.y = clientY;
      p.active = true;

      addPoint(clientX, clientY, velocity);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = container.getBoundingClientRect();
        const clientX = e.touches[0].clientX - rect.left;
        const clientY = e.touches[0].clientY - rect.top;

        const p = pointerRef.current;
        const vx = clientX - p.prevX;
        const vy = clientY - p.prevY;
        const velocity = Math.hypot(vx, vy);

        p.prevX = p.x;
        p.prevY = p.y;
        p.x = clientX;
        p.y = clientY;
        p.active = true;

        addPoint(clientX, clientY, velocity);
      }
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Initial ambient fluid teaser reveal
    let ambientAngle = 0;
    const startTime = performance.now();

    // Main animation loop
    const render = (time: number) => {
      animFrame = requestAnimationFrame(render);

      // Ambient teaser circle when user hasn't interacted yet
      if (!pointerRef.current.active && time - startTime < 4000) {
        ambientAngle += 0.04;
        const ambX = width * 0.5 + Math.cos(ambientAngle) * (width * 0.22);
        const ambY = height * 0.45 + Math.sin(ambientAngle * 1.5) * (height * 0.15);
        addPoint(ambX, ambY, 15);
      }

      // Step 1: Render Fluid Trail on Mask Canvas
      maskCtx.clearRect(0, 0, width, height);

      // Decay points and draw soft radial gradients
      for (let i = pointsRef.current.length - 1; i >= 0; i--) {
        const pt = pointsRef.current[i];
        pt.alpha *= 0.95; // Smooth alpha decay
        pt.radius *= 0.99;

        if (pt.alpha <= 0.01 || pt.radius <= 5) {
          pointsRef.current.splice(i, 1);
          continue;
        }

        // Draw soft liquid metaball
        const grad = maskCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${pt.alpha})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${pt.alpha * 0.7})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        maskCtx.fill();
      }

      // Step 2: Render Layer 2 (Hidden Technical Blueprint) on Main Canvas
      ctx.clearRect(0, 0, width, height);

      // If no points, skip heavy compositing
      if (pointsRef.current.length === 0) return;

      // Draw Blueprint Grid & Wireframe
      ctx.save();

      // Background tint of blueprint layer
      ctx.fillStyle = "#0c1117";
      ctx.fillRect(0, 0, width, height);

      // High-precision blueprint coordinate grid
      ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Diagnostic wireframe circles
      ctx.strokeStyle = "rgba(228, 228, 231, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      // Render Cutout Portrait (tp.png) inside the blueprint layer if available
      const tpImg = tpImgRef.current;
      if (tpImg && tpImg.complete && tpImg.naturalWidth > 0) {
        const aspect = tpImg.naturalWidth / tpImg.naturalHeight;
        let drawH = height * 0.95;
        let drawW = drawH * aspect;
        if (drawW > width * 0.8) {
          drawW = width * 0.8;
          drawH = drawW / aspect;
        }
        const drawX = (width - drawW) * 0.5;
        const drawY = height - drawH;

        // Draw portrait with cyan/emerald holographic filter
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(tpImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      // Schematic telemetry annotations on Layer 2
      ctx.font = "10px JetBrains Mono, monospace";
      ctx.fillStyle = "rgba(16, 185, 129, 0.8)";
      ctx.fillText("X-RAY // SCHEMATIC TOPOLOGY OVERLAY", 24, 60);
      ctx.fillText("MEM_ADDR: 0x7FFEED42A000 [OK]", 24, 76);
      ctx.fillText("WIREGUARD_INTERFACE: wg0 [ESTABLISHED]", 24, 92);
      ctx.fillText("MINECRAFT_CORE_TICK: 20.000 TPS", 24, 108);

      ctx.fillStyle = "rgba(245, 158, 11, 0.8)";
      ctx.fillText("AI_ROUTER: 9ROUTER_ROUNDROBIN_READY", width - 260, 60);
      ctx.fillText("SMC_ALGO: LIQUIDITY_SWEEP_TRACKER", width - 260, 76);
      ctx.fillText("KERNEL: 6.8.0-GENERIC HARDENED", width - 260, 92);

      // Step 3: Composite Mask onto Layer 2 via destination-in
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0, width, height);

      // Restore composite mode
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [addPoint]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[92vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#09090b] select-none touch-none"
    >
      {/* ---------------------------------------------------- */}
      {/* LAYER 1: DEFAULT MONOCHROME SURFACE */}
      {/* ---------------------------------------------------- */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        {/* Subtle background photo overlay (bg.jpg) */}
        <div className="absolute inset-0 opacity-20 filter grayscale contrast-125 mix-blend-luminosity">
          <Image
            src="/bg.jpg"
            alt="Hardware and Architecture Silhouette"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Ambient Dark Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-[#09090b]/80" />

        {/* Central Geometric Compass Wireframe */}
        <div className="absolute w-[600px] h-[600px] rounded-full border border-white/[0.05] pointer-events-none flex items-center justify-center">
          <div className="w-[450px] h-[450px] rounded-full border border-white/[0.04] border-dashed" />
          <div className="w-[280px] h-[280px] rounded-full border border-white/[0.06]" />
        </div>
      </div>

      {/* Hero Header Telemetry Bar */}
      <div className="relative z-10 w-full px-6 pt-24 pb-4 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-xs text-zinc-400">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 animate-pulse" />
            {PORTFOLIO_DATA.identity.telemetry.status}
          </span>
          <span className="text-zinc-600">//</span>
          <span className="text-zinc-300">
            <ScrambleText text={PORTFOLIO_DATA.identity.education.fieldCode} />
          </span>
        </div>

        <div className="flex items-center space-x-6 text-[11px] text-zinc-500">
          <div className="flex items-center space-x-2">
            <Activity className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>TPS: <strong className="text-zinc-200">{PORTFOLIO_DATA.identity.telemetry.currentTPS}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>CLEARANCE: <strong className="text-zinc-200">LVL-4 ROOT</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>UPTIME: <strong className="text-zinc-200">{PORTFOLIO_DATA.identity.telemetry.uptime}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Kinetic Typography Display */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col justify-center flex-grow">
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-wider uppercase text-zinc-400 border border-white/[0.08] px-3 py-1 rounded bg-zinc-900/60 backdrop-blur-sm">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>{PORTFOLIO_DATA.identity.education.status}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200 font-medium">TKJ (TEKNIK KOMPUTER & JARINGAN)</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-zinc-100 leading-[0.92] select-none">
            SULTAN FAIZ
            <br />
            <span className="text-zinc-400 font-normal">AR RASYID</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed pt-2 font-normal">
            {PORTFOLIO_DATA.identity.positioningStatement}
          </p>
        </div>
      </div>

      {/* Bottom Telemetry & Fluid Reveal Prompt */}
      <div className="relative z-10 w-full border-t border-white/[0.08] bg-zinc-950/60 backdrop-blur-sm px-6 py-4 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500">
        <div className="flex items-center space-x-2 text-zinc-400">
          <ArrowDownRight className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span className="text-zinc-300">LANDO REVEAL HERO:</span>
          <span className="text-zinc-500 hidden md:inline">
            Arahkan kursor atau sentuh layar untuk mengungkap cetak biru arsitektur teknis
          </span>
        </div>

        <div className="flex items-center space-x-4 text-zinc-400 text-[11px]">
          <span>HOST: <span className="text-zinc-200">LINUX x86_64</span></span>
          <span className="text-zinc-600">|</span>
          <span>LOCATION: <span className="text-zinc-200">JAKARTA, ID</span></span>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* LAYER 2: INTERACTIVE FLUID TRAIL CANVAS MASK */}
      {/* ---------------------------------------------------- */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-20 pointer-events-none w-full h-full"
      />
    </div>
  );
}
```

### 16. `src/components/motion/ScrambleText.tsx`

- **Path:** `src/components/motion/ScrambleText.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `2.33 KB`

```tsx
"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  autoplay?: boolean;
  delay?: number;
  duration?: number;
}

const CHARS = "ABCDEF0123456789_#*+<>~-[]{}";

export function ScrambleText({
  text,
  className = "",
  triggerOnHover = true,
  autoplay = true,
  delay = 0,
  duration = 800,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState<string>(text);
  const isScramblingRef = useRef<boolean>(false);
  const frameRef = useRef<number | null>(null);

  const startScramble = useCallback(() => {
    if (isScramblingRef.current) return;
    isScramblingRef.current = true;

    const startTime = performance.now();
    const length = text.length;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const revealedLength = Math.floor(progress * length);

      let scrambled = "";
      for (let i = 0; i < length; i++) {
        if (text[i] === " ") {
          scrambled += " ";
        } else if (i < revealedLength) {
          scrambled += text[i];
        } else {
          scrambled += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(scrambled);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
        isScramblingRef.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, duration]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;
    if (autoplay) {
      if (delay > 0) {
        timeoutId = setTimeout(() => {
          startScramble();
        }, delay);
      } else {
        startScramble();
      }
    } else {
      setDisplayText(text);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      isScramblingRef.current = false;
    };
  }, [autoplay, delay, startScramble, text]);

  return (
    <span
      className={`font-mono select-none transition-colors duration-150 ${className}`}
      onMouseEnter={() => {
        if (triggerOnHover) startScramble();
      }}
      title={text}
    >
      {displayText}
    </span>
  );
}
```

### 17. `src/components/motion/SmoothScroll.tsx`

- **Path:** `src/components/motion/SmoothScroll.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `1.08 KB`

```tsx
"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
```

### 18. `src/components/motion/VelocityMarquee.tsx`

- **Path:** `src/components/motion/VelocityMarquee.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `2.88 KB`

```tsx
"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export function VelocityMarquee() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const skewRef = useRef<{ value: number }>({ value: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    if (!track) return;

    let xPos = 0;
    const baseSpeed = 0.8;
    let currentSpeed = baseSpeed;
    let targetSpeed = baseSpeed;
    let animFrame: number;

    // Track scroll velocity via ScrollTrigger
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        // Clamp skew between -15 and 15 degrees
        const targetSkew = gsap.utils.clamp(-12, 12, velocity / 180);
        gsap.to(skewRef.current, {
          value: targetSkew,
          duration: 0.3,
          ease: "power2.out",
        });

        // Boost speed with scroll velocity
        targetSpeed = baseSpeed + Math.abs(velocity) * 0.003;
      },
    });

    const loop = () => {
      // Lerp speed back to baseSpeed
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      targetSpeed += (baseSpeed - targetSpeed) * 0.04;

      // Decay skew when scroll stops
      skewRef.current.value *= 0.95;

      xPos -= currentSpeed;
      // Single repetition wrap
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(xPos) >= halfWidth) {
        xPos = 0;
      }

      track.style.transform = `translate3d(${xPos}px, 0, 0) skewX(${skewRef.current.value}deg)`;

      animFrame = requestAnimationFrame(loop);
    };

    animFrame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrame);
      st.kill();
    };
  }, []);

  const items = PORTFOLIO_DATA.marqueeItems;
  // Double list for infinite loop
  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-y border-white/[0.08] bg-zinc-950/80 py-4 select-none"
    >
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        ref={trackRef}
        className="flex whitespace-nowrap will-change-transform font-mono text-xs tracking-widest text-zinc-400"
      >
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 mx-3">
            <span className="text-zinc-200 uppercase font-medium">{item}</span>
            <span className="text-zinc-600">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 19. `src/components/sections/FinancialTerminal.tsx`

- **Path:** `src/components/sections/FinancialTerminal.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `15.71 KB`

```tsx
"use client";

import React, { useState, useMemo } from "react";
import {
  TrendingUp,
  Activity,
  DollarSign,
  Percent,
  Sliders,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  BarChart3,
} from "lucide-react";

export function FinancialTerminal() {
  const [activeTab, setActiveTab] = useState<"smc" | "crypto" | "calculator">("smc");

  // Interactive Risk Calculator State
  const [accountBalance, setAccountBalance] = useState<number>(10000);
  const [riskPercent, setRiskPercent] = useState<number>(1.0);
  const [stopLossPips, setStopLossPips] = useState<number>(25);
  const [takeProfitPips, setTakeProfitPips] = useState<number>(75);

  const riskAnalysis = useMemo(() => {
    const riskAmount = (accountBalance * riskPercent) / 100;
    const rewardAmount = stopLossPips > 0 ? (riskAmount / stopLossPips) * takeProfitPips : 0;
    const rrRatio = stopLossPips > 0 ? takeProfitPips / stopLossPips : 0;
    // Pip value standard for 1 lot EURUSD = $10 / pip
    const lotSize = stopLossPips > 0 ? riskAmount / (stopLossPips * 10) : 0;
    const isApproved = rrRatio >= 2.5;

    return {
      riskAmount: riskAmount.toFixed(2),
      rewardAmount: rewardAmount.toFixed(2),
      rrRatio: rrRatio.toFixed(2),
      lotSize: lotSize.toFixed(2),
      isApproved,
    };
  }, [accountBalance, riskPercent, stopLossPips, takeProfitPips]);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0e] overflow-hidden text-zinc-100 shadow-xl">
      {/* Terminal Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-zinc-950/80 gap-3">
        <div className="flex items-center space-x-3">
          <Activity className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-semibold tracking-wider text-zinc-200">
                QUANTITATIVE RISK & SMC ENGINE
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                DISCIPLINE_LOCKED
              </span>
            </div>
            <p className="font-mono text-[11px] text-zinc-500">
              Institutional Orderflow, Liquidity Sweeps & Strict Position Sizing Matrix
            </p>
          </div>
        </div>

        {/* Live Ticker Strip */}
        <div className="flex items-center space-x-3 font-mono text-[11px]">
          <div className="flex items-center space-x-1.5 px-2 py-1 rounded bg-zinc-900 border border-white/[0.06]">
            <span className="text-zinc-400">XAUUSD</span>
            <span className="text-emerald-400 font-medium">2,748.20</span>
          </div>
          <div className="flex items-center space-x-1.5 px-2 py-1 rounded bg-zinc-900 border border-white/[0.06]">
            <span className="text-zinc-400">BTCUSD</span>
            <span className="text-emerald-400 font-medium">68,420</span>
          </div>
          <div className="flex items-center space-x-1.5 px-2 py-1 rounded bg-zinc-900 border border-white/[0.06]">
            <span className="text-zinc-400">EURUSD</span>
            <span className="text-zinc-200 font-medium">1.0824</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.08] bg-zinc-950/40 px-6 overflow-x-auto text-xs font-mono">
        <button
          onClick={() => setActiveTab("smc")}
          className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
            activeTab === "smc"
              ? "border-emerald-400 text-emerald-400"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>SMC LIQUIDITY MAPPING</span>
        </button>
        <button
          onClick={() => setActiveTab("calculator")}
          className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
            activeTab === "calculator"
              ? "border-emerald-400 text-emerald-400"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Sliders className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>INTERACTIVE RISK SIZING CALCULATOR</span>
        </button>
        <button
          onClick={() => setActiveTab("crypto")}
          className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
            activeTab === "crypto"
              ? "border-emerald-400 text-emerald-400"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>CRYPTO ON-CHAIN METRICS</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-6">
        {/* TAB 1: SMC LIQUIDITY MAPPING */}
        {activeTab === "smc" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-white/[0.08] bg-zinc-900/50 space-y-2">
                <span className="font-mono text-xs text-emerald-400 font-semibold block">
                  1. ASIAN SESSION LIQUIDITY SWEEP
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Pasar London Open sering merekayasa penembusan palsu (Judas Swing) di atas Asian High atau di bawah Asian Low untuk mengambil likuiditas pending stop orders sebelum ekspansi sebenarnya.
                </p>
                <div className="pt-2 font-mono text-[10px] text-zinc-500 border-t border-white/[0.04]">
                  TRIGGER: Rejection wick + MSS (Market Structure Shift) M5
                </div>
              </div>

              <div className="p-4 rounded-lg border border-white/[0.08] bg-zinc-900/50 space-y-2">
                <span className="font-mono text-xs text-emerald-400 font-semibold block">
                  2. FAIR VALUE GAP (FVG) MITIGATION
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Ketidakseimbangan harga (imbalance 3-candle) yang ditinggalkan oleh order institusional. Titik masuk presisi dieksekusi saat harga kembali mengisi 50% Consequent Encroachment (CE).
                </p>
                <div className="pt-2 font-mono text-[10px] text-zinc-500 border-t border-white/[0.04]">
                  ENTRY: 50% CE level with limit order
                </div>
              </div>

              <div className="p-4 rounded-lg border border-white/[0.08] bg-zinc-900/50 space-y-2">
                <span className="font-mono text-xs text-emerald-400 font-semibold block">
                  3. STRICT ASYMMETRICAL RR
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Tidak pernah mengeksekusi perdagangan dengan rasio potensi keuntungan berbanding risiko di bawah 1:2.5. Keuntungan diukur secara matematis, bukan harapan emosional.
                </p>
                <div className="pt-2 font-mono text-[10px] text-zinc-500 border-t border-white/[0.04]">
                  MIN RR: 1:2.5 | TARGET: 1:3.5+
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-white/[0.08] bg-zinc-950 font-mono text-xs text-zinc-400 space-y-2">
              <div className="flex items-center space-x-2 text-zinc-200 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span>ATURAN INVALIDASI (ZERO HOPE TRADING):</span>
              </div>
              <p>• Jika penutupan candle menembus Swing Invalidation Point, posisi otomatis ditutup via hard Stop Loss tanpa campur tangan manual.</p>
              <p>• Dilarang membuka posisi baru 15 menit menjelang rilis data high-impact: US CPI, Core PCE, Non-Farm Payrolls (NFP), dan keputusan FOMC.</p>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE CALCULATOR */}
        {activeTab === "calculator" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Calculator Inputs */}
              <div className="space-y-4 font-mono text-xs">
                <div>
                  <label className="text-zinc-400 block mb-1.5 flex items-center justify-between">
                    <span>ACCOUNT BALANCE (USD)</span>
                    <span className="text-zinc-200 font-semibold">${accountBalance.toLocaleString()}</span>
                  </label>
                  <input
                    type="range"
                    min="1000"
                    max="100000"
                    step="1000"
                    value={accountBalance}
                    onChange={(e) => setAccountBalance(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 block mb-1.5 flex items-center justify-between">
                    <span>RISK PERCENTAGE PER TRADE</span>
                    <span className="text-emerald-400 font-semibold">{riskPercent.toFixed(1)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0.25"
                    max="2.0"
                    step="0.25"
                    value={riskPercent}
                    onChange={(e) => setRiskPercent(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
                  />
                  <span className="text-[10px] text-zinc-500">Maksimum batas disiplin aman: 1.0%</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="text-zinc-400 block mb-1">STOP LOSS (PIPS)</label>
                    <input
                      type="number"
                      min="5"
                      max="200"
                      value={stopLossPips}
                      onChange={(e) => setStopLossPips(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-zinc-900 border border-white/[0.08] rounded p-2 text-zinc-100 font-mono text-xs focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-400 block mb-1">TAKE PROFIT (PIPS)</label>
                    <input
                      type="number"
                      min="10"
                      max="600"
                      value={takeProfitPips}
                      onChange={(e) => setTakeProfitPips(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-zinc-900 border border-white/[0.08] rounded p-2 text-zinc-100 font-mono text-xs focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                </div>
              </div>

              {/* Calculator Output Telemetry */}
              <div className="p-5 rounded-lg border border-white/[0.08] bg-zinc-950 font-mono text-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                    <span className="text-zinc-400">TELEMETRI EKSEKUSI POSISI</span>
                    {riskAnalysis.isApproved ? (
                      <span className="inline-flex items-center space-x-1 text-emerald-400 text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" strokeWidth={1.5} />
                        <span>RR VALID (&gt;= 1:2.5)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-amber-400 text-[10px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                        <AlertCircle className="w-3 h-3" strokeWidth={1.5} />
                        <span>RR DI BAWAH STANDAR</span>
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-zinc-500 block">TOTAL RISK AT STAKE:</span>
                      <span className="text-lg font-semibold text-zinc-100">${riskAnalysis.riskAmount}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">POTENTIAL REWARD:</span>
                      <span className="text-lg font-semibold text-emerald-400">${riskAnalysis.rewardAmount}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">RISK-TO-REWARD RATIO:</span>
                      <span className="text-lg font-semibold text-zinc-200">1 : {riskAnalysis.rrRatio}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">CALCULATED LOT SIZE:</span>
                      <span className="text-lg font-semibold text-zinc-200">{riskAnalysis.lotSize} Lots</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] text-[10px] text-zinc-500">
                  Perhitungan posisi lot standar EURUSD (10 USD/pip per 1.0 lot). Sizing otomatis mencegah overleveraging.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CRYPTO ON-CHAIN */}
        {activeTab === "crypto" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/50">
                <span className="text-zinc-500 block">EXCHANGE NETFLOW (7D)</span>
                <span className="text-emerald-400 font-semibold text-base">-14,280 BTC</span>
                <span className="text-zinc-500 text-[10px] block mt-0.5">Outflow / Akumulasi Cold Storage</span>
              </div>
              <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/50">
                <span className="text-zinc-500 block">FUTURES FUNDING RATE</span>
                <span className="text-zinc-200 font-semibold text-base">+0.0082%</span>
                <span className="text-zinc-500 text-[10px] block mt-0.5">Netral / Tidak Terlalu Overheated</span>
              </div>
              <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/50">
                <span className="text-zinc-500 block">SOPR (SPENT OUTPUT PROFIT)</span>
                <span className="text-zinc-200 font-semibold text-base">1.042</span>
                <span className="text-zinc-500 text-[10px] block mt-0.5">Holder dalam posisi profit</span>
              </div>
            </div>

            <div className="p-4 rounded border border-white/[0.08] bg-zinc-950 font-mono text-xs text-zinc-400 space-y-2">
              <span className="text-emerald-400 font-semibold block">Prinsip Analisis Siklus Pasar Aset Digital:</span>
              <p>1. Membedah siklus 4 tahunan pasca-Halving: Akumulasi institusi, ekspansi likuiditas global, dan fase distribusi parabola.</p>
              <p>2. Menghindari chasing pump pada altcoin berkapitalisasi rendah tanpa dasar likuiditas atau metrik on-chain yang terverifikasi.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

### 20. `src/components/sections/Footer.tsx`

- **Path:** `src/components/sections/Footer.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `5.73 KB`

```tsx
"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Terminal, Shield, Copy, Check, Mail, MapPin } from "lucide-react";

export function Footer() {
  const [copied, setCopied] = useState<boolean>(false);

  const copyTelemetrySpec = () => {
    const specString = JSON.stringify(PORTFOLIO_DATA, null, 2);
    navigator.clipboard.writeText(specString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="specs" className="relative w-full py-20 px-6 max-w-7xl mx-auto font-mono text-xs">
      {/* Comprehensive System Specification Grid */}
      <div className="mb-16">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-8">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
            <span className="text-zinc-200 font-semibold uppercase tracking-wider">
              HARDWARE & ARCHITECTURAL SPEC SHEET
            </span>
          </div>
          <button
            onClick={copyTelemetrySpec}
            className="flex items-center space-x-1.5 px-3 py-1 rounded border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
                <span className="text-emerald-400">SPEC_COPIED_TO_CLIPBOARD</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                <span>SALIN FULL JSON SPEC</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.systemSpecs.map((specCat, idx) => (
            <div key={idx} className="p-4 rounded-lg border border-white/[0.06] bg-[#0c0c0e] space-y-3">
              <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wide block border-b border-white/[0.04] pb-2">
                {specCat.category}
              </span>
              <div className="space-y-2 text-[11px]">
                {specCat.items.map((item, iIdx) => (
                  <div key={iIdx}>
                    <span className="text-zinc-500 block text-[10px]">{item.key}:</span>
                    <span className="text-zinc-300 font-medium block truncate">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Summary Strip */}
      <div className="pt-10 border-t border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-zinc-500">
        <div>
          <div className="flex items-center space-x-2 text-zinc-200 text-sm font-semibold">
            <span>SULTAN FAIZ AR RASYID</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400 text-xs font-normal">TKJ VOCATIONAL SYSTEMS</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1 max-w-md font-sans">
            Membangun sistem berkecepatan tinggi, optimasi 20.0 TPS game server, otomasi AI otonom, dan jaringan privat terenkripsi.
          </p>
        </div>

        {/* Links & Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href="https://github.com/zorafaiz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            <span>github.com/zorafaiz</span>
          </a>

          <a
            href="mailto:contact@zorafaiz.dev"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>contact@zorafaiz.dev</span>
          </a>

          <div className="flex items-center space-x-1.5 text-zinc-500 px-2 py-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span>Jakarta, ID (UTC+7)</span>
          </div>
        </div>
      </div>

      {/* Telemetry Status Bar Bottom */}
      <div className="mt-8 pt-4 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-zinc-600">
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1">
            <Shield className="w-3 h-3 text-emerald-500" strokeWidth={1.5} />
            <span className="text-zinc-400">TELEMETRY_INTEGRITY: 100% NOMINAL</span>
          </span>
          <span>•</span>
          <span>GRAALVM / AIKAR / FOLIA COMPLIANT</span>
        </div>
        <div>
          <span>PRODUCED FOR SULTAN FAIZ AR RASYID &copy; 2026</span>
        </div>
      </div>
    </footer>
  );
}
```

### 21. `src/components/sections/KineticManifesto.tsx`

- **Path:** `src/components/sections/KineticManifesto.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `3.82 KB`

```tsx
"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Terminal, Code, Cpu } from "lucide-react";

export function KineticManifesto() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const validWords = textRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (validWords.length === 0 || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        validWords,
        { opacity: 0.15 },
        {
          opacity: 1.0,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 40%",
            scrub: 0.5,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  let wordIndex = 0;

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative w-full py-28 px-6 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      {/* Telemetry Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-10 border-b border-white/[0.06] mb-14 gap-4 font-mono text-xs text-zinc-500">
        <div className="flex items-center space-x-3">
          <span className="text-zinc-200 font-medium">00 // OPERATING MANIFESTO</span>
          <span className="text-zinc-600">/</span>
          <span className="text-emerald-400">CORE ETHOS</span>
        </div>
        <div className="flex items-center space-x-6 text-[11px]">
          <span className="flex items-center space-x-1.5">
            <Terminal className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span className="text-zinc-300">TKJ VOCATIONAL FOUNDATION</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Cpu className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
            <span className="text-zinc-300">FULL-STACK SYSTEMS</span>
          </span>
        </div>
      </div>

      {/* Scrollytelling Large Text */}
      <div className="space-y-10 max-w-5xl">
        {PORTFOLIO_DATA.manifestoParagraphs.map((paragraph, pIdx) => {
          const words = paragraph.split(" ");
          return (
            <p
              key={pIdx}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.25] text-zinc-100 select-none"
            >
              {words.map((word, wIdx) => {
                const currentIndex = wordIndex++;
                return (
                  <span
                    key={wIdx}
                    ref={(el) => {
                      textRefs.current[currentIndex] = el;
                    }}
                    className="inline-block mr-[0.28em] transition-opacity duration-75 text-zinc-100 will-change-transform"
                    style={{ opacity: 0.15 }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          );
        })}
      </div>

      {/* Bottom Technical Footnote */}
      <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-500">
        <div className="flex items-center space-x-2">
          <Code className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
          <span className="text-zinc-300">RELIABILITY OVER NOVELTY:</span>
          <span>Zero memory leak, zero dropped frame, deterministic state execution.</span>
        </div>
        <span className="text-zinc-600 text-[11px]">AUTONOMOUS TELEMETRY LOGGED</span>
      </div>
    </section>
  );
}
```

### 22. `src/components/sections/MinecraftSpecModal.tsx`

- **Path:** `src/components/sections/MinecraftSpecModal.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `19.16 KB`

```tsx
"use client";

import React, { useState } from "react";
import { X, Server, Cpu, Shield, Database, Terminal, CheckCircle2, Sliders } from "lucide-react";

interface MinecraftSpecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MinecraftSpecModal({ isOpen, onClose }: MinecraftSpecModalProps) {
  const [activeTab, setActiveTab] = useState<"smp" | "vanilla" | "oneblock" | "jvm" | "plugins">("vanilla");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl border border-white/[0.12] bg-[#0c0c0e] shadow-2xl text-zinc-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-zinc-950/80">
          <div className="flex items-center space-x-3">
            <Server className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-sm">MINECRAFT SERVER ARCHITECTURE INSPECTOR</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  20.00 TPS CONSTANT
                </span>
              </div>
              <p className="font-mono text-[11px] text-zinc-400">
                Production-grade configuration tuning by Sultan Faiz Ar Rasyid
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-white/[0.08] hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/[0.08] bg-zinc-950/40 px-6 overflow-x-auto text-xs font-mono">
          <button
            onClick={() => setActiveTab("vanilla")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
              activeTab === "vanilla"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>VANILLA 20.0 TPS (PURPUR/FOLIA)</span>
          </button>
          <button
            onClick={() => setActiveTab("smp")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
              activeTab === "smp"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>SMP FULL-CONFIG</span>
          </button>
          <button
            onClick={() => setActiveTab("oneblock")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
              activeTab === "oneblock"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>ONE-BLOCK PROGRESSION</span>
          </button>
          <button
            onClick={() => setActiveTab("jvm")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
              activeTab === "jvm"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>JVM AIKAR FLAGS</span>
          </button>
          <button
            onClick={() => setActiveTab("plugins")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 ${
              activeTab === "plugins"
                ? "border-emerald-400 text-emerald-400"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Database className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>PLUGIN HIERARCHY</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* TAB 1: VANILLA 20 TPS */}
          {activeTab === "vanilla" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/60">
                  <span className="text-zinc-500 block">TICK FREQUENCY</span>
                  <span className="text-emerald-400 font-semibold text-lg">20.00 TPS</span>
                  <span className="text-zinc-400 text-[11px] block mt-1">MSPT: 14.2ms / 50.0ms</span>
                </div>
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/60">
                  <span className="text-zinc-500 block">FORK ENGINE</span>
                  <span className="text-zinc-100 font-semibold text-lg">Purpur / Folia</span>
                  <span className="text-zinc-400 text-[11px] block mt-1">Multi-Threaded Ticks</span>
                </div>
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/60">
                  <span className="text-zinc-500 block">CHUNK PIPELINE</span>
                  <span className="text-zinc-100 font-semibold text-lg">Async I/O</span>
                  <span className="text-zinc-400 text-[11px] block mt-1">Zero Main-Thread Block</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">
                  Penalaan Parameter Kritis (purpur.yml & paper-world-defaults.yml):
                </h4>
                <div className="rounded border border-white/[0.08] bg-zinc-950 p-4 font-mono text-xs text-zinc-300 overflow-x-auto space-y-1">
                  <p className="text-zinc-500"># purpur.yml & paper-world-defaults.yml optimizations</p>
                  <p><span className="text-amber-400">entity-activation-range:</span></p>
                  <p>&nbsp;&nbsp;animals: 16</p>
                  <p>&nbsp;&nbsp;monsters: 24</p>
                  <p>&nbsp;&nbsp;misc: 4</p>
                  <p>&nbsp;&nbsp;water: 8</p>
                  <p>&nbsp;&nbsp;tick-inactive-villagers: false</p>
                  <p><span className="text-amber-400">tick-rates:</span></p>
                  <p>&nbsp;&nbsp;sensor: 4</p>
                  <p>&nbsp;&nbsp;behavior: 4</p>
                  <p><span className="text-emerald-400">redstone-implementation:</span> ALTERNATE_CURRENT</p>
                  <p><span className="text-emerald-400">async-chunks:</span> true</p>
                  <p><span className="text-emerald-400">max-auto-save-chunks-per-tick:</span> 8</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-zinc-400 leading-relaxed">
                <p className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    <strong>Alternate Current Redstone:</strong> Menggantikan algoritma redstone vanilla yang rekursif dengan komputasi diferensial linier, memangkas lag mesin redstone masif hingga 85%.
                  </span>
                </p>
                <p className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    <strong>Despawn Radius Dynamism:</strong> Pembatasan jarak despawn soft (30 blocks) dan hard (56 blocks) saat mob count melebihi ambang batas per-chunk.
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: SMP FULL CONFIG */}
          {activeTab === "smp" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">Arsitektur Modul SMP Skala Komunitas:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded border border-white/[0.08] bg-zinc-900/50 space-y-2">
                    <span className="font-mono text-xs text-emerald-400 font-semibold block">
                      1. SISTEM EKONOMI TERPUSAT
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Integrasi Vault dengan database MariaDB pool. Menyediakan pasar pemain dinamis (ChestShop / QuickShop-Hikari), lelang real-time, dan sistem pajak inflasi terkontrol untuk menjaga kestabilan mata uang game.
                    </p>
                  </div>
                  <div className="p-4 rounded border border-white/[0.08] bg-zinc-900/50 space-y-2">
                    <span className="font-mono text-xs text-emerald-400 font-semibold block">
                      2. PROTEKSI KLAIM & PERANG WILAYAH
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Konfigurasi Lands / Towny Advanced. Pemain dapat membentuk aliansi bangsa, menetapkan izin sub-area, serta mengaktifkan perang terstruktur dengan perlindungan penuh terhadap griefing di luar jam perang.
                    </p>
                  </div>
                  <div className="p-4 rounded border border-white/[0.08] bg-zinc-900/50 space-y-2">
                    <span className="font-mono text-xs text-emerald-400 font-semibold block">
                      3. HEURISTIC ANTI-CHEAT (GRIMAC)
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Implementasi Grim AntiCheat versi modern 100% prediksi paket pergerakan client di thread terpisah. Mendeteksi Killaura, Speed, Fly, dan BadPackets dengan nol false-positive pada koneksi latensi tinggi.
                    </p>
                  </div>
                  <div className="p-4 rounded border border-white/[0.08] bg-zinc-900/50 space-y-2">
                    <span className="font-mono text-xs text-emerald-400 font-semibold block">
                      4. DISCORDSRV TWO-WAY SYNC
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Jembatan webhook live antara in-game chat dan channel Discord. Sinkronisasi role donatur otomatis, audit log eksekusi komando moderator, dan verifikasi akun Minecraft ke ID Discord.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ONE-BLOCK PROGRESSION */}
          {activeTab === "oneblock" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">Struktur Pipeline Fase Progresi Blok:</h4>
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 01: PLAINS & TEMPERATE BIOME</span>
                      <p className="text-[11px] text-zinc-500">Dirt, Oak Wood, Grass, Clay, Friendly Farm Spawners</p>
                    </div>
                    <span className="text-zinc-400">0 - 500 Blocks</span>
                  </div>
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 02: UNDERGROUND CAVERNS</span>
                      <p className="text-[11px] text-zinc-500">Cobblestone, Coal, Iron Ore, Copper, Cave Spiders</p>
                    </div>
                    <span className="text-zinc-400">501 - 1,500 Blocks</span>
                  </div>
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 03: DEEP SLATE & PRECIOUS GEMS</span>
                      <p className="text-[11px] text-zinc-500">Gold, Lapis, Redstone, Diamond Ores, Wardens</p>
                    </div>
                    <span className="text-zinc-400">1,501 - 3,500 Blocks</span>
                  </div>
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 04: NETHER HELLSCAPE & THE END</span>
                      <p className="text-[11px] text-zinc-500">Netherrack, Ancient Debris, End Stone, Shulkers, Elytra</p>
                    </div>
                    <span className="text-zinc-400">3,501 - 7,000+ Blocks</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded border border-white/[0.08] bg-zinc-950 font-mono text-xs text-zinc-400 space-y-1">
                <span className="text-emerald-400 block mb-1">DeluxeMenus Custom GUI Interaction:</span>
                <p>• Modular dynamic menus for island upgrades, size expansion, and minion automation.</p>
                <p>• Conditional requirement checks: [has_permission], [balance &gt; 50000], [blocks_mined &gt; 1000].</p>
              </div>
            </div>
          )}

          {/* TAB 4: JVM AIKAR FLAGS */}
          {activeTab === "jvm" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">Java 21 LTS High-Performance JVM Launch String:</h4>
                <div className="p-4 rounded border border-white/[0.08] bg-zinc-950 font-mono text-xs text-emerald-400 break-all leading-relaxed">
                  java -Xms12G -Xmx12G -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 -Dusing.aikars.flags=https://mcflags.emc.gs -Daikars.new.flags=true -jar purpur.jar --nogui
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40">
                  <span className="text-zinc-200 font-semibold block">-XX:+AlwaysPreTouch</span>
                  <p className="text-zinc-500 mt-1">Mengalokasikan seluruh RAM ke memori fisik sebelum server boot, mencegah lag spike alokasi paging Linux saat pemain baru login bersamaan.</p>
                </div>
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40">
                  <span className="text-zinc-200 font-semibold block">-XX:InitiatingHeapOccupancyPercent=15</span>
                  <p className="text-zinc-500 mt-1">Memulai siklus Garbage Collection lebih awal sebelum heap terisi penuh, memastikan GC pause time selalu di bawah 8ms.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PLUGIN HIERARCHY */}
          {activeTab === "plugins" && (
            <div className="space-y-4">
              <h4 className="font-semibold text-zinc-100">Matriks Dependensi & Hierarki Plugin Inti:</h4>
              <div className="border border-white/[0.08] rounded-lg overflow-hidden font-mono text-xs">
                <table className="w-full text-left">
                  <thead className="bg-zinc-900/80 text-zinc-400 border-b border-white/[0.08]">
                    <tr>
                      <th className="p-3">Plugin</th>
                      <th className="p-3">Peran Arsitektur</th>
                      <th className="p-3">Tipe Storage</th>
                      <th className="p-3">Tuning Khusus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                    <tr>
                      <td className="p-3 text-emerald-400 font-semibold">LuckPerms</td>
                      <td className="p-3">Permission Matrix & Role Inheritance</td>
                      <td className="p-3">MariaDB / Redis Sync</td>
                      <td className="p-3">Contextual world & server scopes</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-emerald-400 font-semibold">Vault</td>
                      <td className="p-3">Central Economy Hooking API</td>
                      <td className="p-3">Memory Cache</td>
                      <td className="p-3">Thread-safe balance reads</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-emerald-400 font-semibold">WorldGuard</td>
                      <td className="p-3">Flag Isolation & Territory Protection</td>
                      <td className="p-3">SQLite Local</td>
                      <td className="p-3">PVP/Build/Explosion event filters</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-emerald-400 font-semibold">DeluxeMenus</td>
                      <td className="p-3">Interactive GUI & Shop Engine</td>
                      <td className="p-3">YAML Configs</td>
                      <td className="p-3">Asynchronous click handling</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-emerald-400 font-semibold">GrimAC</td>
                      <td className="p-3">Movement Packet Simulation Anti-Cheat</td>
                      <td className="p-3">In-Memory Async</td>
                      <td className="p-3">Sub-tick precision verification</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-zinc-950/80 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>STATUS: AUDITED WITH SPARK PROFILER</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-white/[0.12] bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium transition-colors"
          >
            Tutup Inspektor
          </button>
        </div>
      </div>
    </div>
  );
}
```

### 23. `src/components/sections/Navbar.tsx`

- **Path:** `src/components/sections/Navbar.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `5.47 KB`

```tsx
"use client";

import React, { useState, useEffect } from "react";
import { CreatureMode } from "@/components/canvas/CreatureFollower";
import { Terminal, Activity, Compass } from "lucide-react";

export function Navbar() {
  const [creatureMode, setCreatureMode] = useState<CreatureMode>("dragon");
  const [fps, setFps] = useState<number>(60);

  // Live FPS counter
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId: number;

    const measure = (now: number) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(measure);
    };

    animId = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(animId);
  }, []);

  const cycleCreatureMode = (targetMode: CreatureMode) => {
    setCreatureMode(targetMode);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent<CreatureMode>("creature-mode-change", {
          detail: targetMode,
        })
      );
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto max-w-5xl w-full flex items-center justify-between px-4 py-2 rounded-full border border-white/[0.08] bg-zinc-950/80 backdrop-blur-md shadow-lg shadow-black/40 text-xs font-mono">
        {/* Left: Brand Telemetry */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-2 text-zinc-100 hover:text-white transition-colors"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span className="font-semibold tracking-tight">FAIZ.SYS</span>
          </button>
          <span className="text-zinc-600 hidden sm:inline">/</span>
          <span className="text-zinc-500 text-[11px] hidden sm:inline">TKJ-SPEC-012</span>
        </div>

        {/* Center: Section Navigation Links */}
        <div className="hidden md:flex items-center space-x-5 text-zinc-400 text-[11px]">
          <button
            onClick={() => scrollToSection("manifesto")}
            className="hover:text-zinc-100 transition-colors"
          >
            MANIFESTO
          </button>
          <button
            onClick={() => scrollToSection("arsenal")}
            className="hover:text-zinc-100 transition-colors"
          >
            ARSENAL
          </button>
          <button
            onClick={() => scrollToSection("domains")}
            className="hover:text-zinc-100 transition-colors"
          >
            DOMAINS
          </button>
          <button
            onClick={() => scrollToSection("specs")}
            className="hover:text-zinc-100 transition-colors"
          >
            TELEMETRY
          </button>
        </div>

        {/* Right: Creature Switcher & FPS / TPS Indicator */}
        <div className="flex items-center space-x-3">
          {/* Creature Mode Selector */}
          <div className="flex items-center rounded border border-white/[0.08] bg-zinc-900/60 p-0.5 text-[10px]">
            <span className="px-1.5 text-zinc-500 flex items-center space-x-1">
              <Compass className="w-3 h-3 text-zinc-400" strokeWidth={1.5} />
              <span className="hidden lg:inline">IK:</span>
            </span>
            <button
              onClick={() => cycleCreatureMode("dragon")}
              className={`px-2 py-0.5 rounded transition-colors ${
                creatureMode === "dragon"
                  ? "bg-zinc-800 text-emerald-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="Mecha-Dragon Inverse Kinematics"
            >
              DRAGON
            </button>
            <button
              onClick={() => cycleCreatureMode("spider")}
              className={`px-2 py-0.5 rounded transition-colors ${
                creatureMode === "spider"
                  ? "bg-zinc-800 text-amber-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="Cyber-Spider Step-Target IK"
            >
              SPIDER
            </button>
            <button
              onClick={() => cycleCreatureMode("off")}
              className={`px-2 py-0.5 rounded transition-colors ${
                creatureMode === "off"
                  ? "bg-zinc-800 text-zinc-300 font-medium"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
              title="Turn off canvas follower"
            >
              OFF
            </button>
          </div>

          {/* Performance Pill */}
          <div className="hidden sm:flex items-center space-x-2 text-[10px] text-zinc-400 px-2 py-1 rounded border border-white/[0.06] bg-zinc-900/40">
            <Activity className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
            <span>
              <strong className="text-zinc-200">{fps}</strong> FPS
            </span>
            <span className="text-zinc-600">|</span>
            <span>
              <strong className="text-zinc-200">20.0</strong> TPS
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
```

### 24. `src/components/sections/StickyDomains.tsx`

- **Path:** `src/components/sections/StickyDomains.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `12.14 KB`

```tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { PORTFOLIO_DATA, DomainItem } from "@/lib/portfolio-data";
import { MinecraftSpecModal } from "@/components/sections/MinecraftSpecModal";
import { FinancialTerminal } from "@/components/sections/FinancialTerminal";
import {
  Layers,
  Server,
  Bot,
  Network,
  TrendingUp,
  ExternalLink,
  CheckCircle2,
  Cpu,
  ArrowRight,
} from "lucide-react";

export function StickyDomains() {
  const [activeDomainIndex, setActiveDomainIndex] = useState<number>(0);
  const [isMinecraftModalOpen, setIsMinecraftModalOpen] = useState<boolean>(false);
  const domainRefs = useRef<(HTMLDivElement | null)[]>([]);

  const domains = PORTFOLIO_DATA.domains;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveDomainIndex(index);
            }
          }
        });
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.1,
      }
    );

    domainRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentDomain: DomainItem = domains[activeDomainIndex] || domains[0];

  const getDomainIcon = (id: string) => {
    switch (id) {
      case "minecraft-architecture":
        return <Server className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />;
      case "ai-llm-automation":
        return <Bot className="w-5 h-5 text-amber-400" strokeWidth={1.5} />;
      case "network-infrastructure-tkj":
        return <Network className="w-5 h-5 text-zinc-200" strokeWidth={1.5} />;
      case "financial-markets-telemetry":
        return <TrendingUp className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />;
      default:
        return <Layers className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />;
    }
  };

  return (
    <section id="domains" className="relative w-full py-28 px-6 max-w-7xl mx-auto border-b border-white/[0.08]">
      {/* Section Header */}
      <div className="pb-12 border-b border-white/[0.06] mb-16">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-3">
          <span className="text-zinc-300 font-semibold">02</span>
          <span className="text-zinc-600">//</span>
          <span className="text-emerald-400">SPECIALIZED DOMAINS</span>
          <span className="text-zinc-600">//</span>
          <span>PINNED SCROLL ARCHITECTURE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100">
          Four Pillars of Engineering
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
          Eksplorasi mendalam empat bidang spesialisasi: Arsitektur Game Server Minecraft berkapasitas tinggi, Router AI & Agen Otonom, Infrastruktur Jaringan TKJ (WireGuard & DNS), serta Telemetri Kuantitatif Finansial.
        </p>
      </div>

      {/* Split-Screen Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        {/* LEFT COLUMN: PINNED STICKY STATUS & TOPOLOGY */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="sticky top-28 space-y-6">
            {/* Domain Telemetry Badge */}
            <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0e] p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] font-mono text-xs">
                <span className="text-zinc-500">ACTIVE TELEMETRY FOCUS</span>
                <span className="text-emerald-400 font-medium">DOMAIN {currentDomain.number} // 04</span>
              </div>

              {/* Huge Number & Title */}
              <div>
                <div className="font-mono text-6xl font-bold tracking-tighter text-zinc-800 select-none">
                  {currentDomain.number}
                </div>
                <div className="flex items-center space-x-3 mt-2">
                  {getDomainIcon(currentDomain.id)}
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-100">
                    {currentDomain.title}
                  </h3>
                </div>
                <p className="font-mono text-xs text-zinc-400 mt-1">
                  {currentDomain.subtitle}
                </p>
              </div>

              {/* Architecture Layer Stack */}
              <div>
                <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider block mb-3">
                  SYSTEM LAYER TOPOLOGY:
                </span>
                <div className="space-y-2">
                  {currentDomain.architecture.map((layer, lIdx) => (
                    <div
                      key={lIdx}
                      className="p-2.5 rounded border border-white/[0.06] bg-zinc-900/60 font-mono text-xs flex items-center justify-between"
                    >
                      <div>
                        <span className="text-zinc-400 text-[10px] block">{layer.layer}</span>
                        <span className="text-zinc-200 font-medium">{layer.technology}</span>
                      </div>
                      <span className="text-zinc-500 text-[10px] text-right max-w-[140px] truncate">
                        {layer.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons for Specific Domains */}
              {currentDomain.id === "minecraft-architecture" && (
                <button
                  onClick={() => setIsMinecraftModalOpen(true)}
                  className="w-full py-3 px-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-mono text-xs font-medium flex items-center justify-center space-x-2 transition-all duration-150"
                >
                  <Server className="w-4 h-4" strokeWidth={1.5} />
                  <span>BUKA MINECRAFT FULL-CONFIG INSPECTOR</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>

            {/* Quick Navigation Indicators */}
            <div className="flex justify-between items-center px-4 py-3 rounded-lg border border-white/[0.06] bg-zinc-950/60 font-mono text-xs text-zinc-500">
              <span>PROGRESSION:</span>
              <div className="flex space-x-2">
                {domains.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      domainRefs.current[idx]?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-6 h-6 rounded flex items-center justify-center text-[10px] transition-colors ${
                      activeDomainIndex === idx
                        ? "bg-zinc-100 text-zinc-950 font-bold"
                        : "bg-zinc-900 text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SCROLLING IN-DEPTH DOMAIN DETAILS */}
        <div className="lg:col-span-7 space-y-24">
          {domains.map((domain, dIdx) => (
            <div
              key={domain.id}
              ref={(el) => {
                domainRefs.current[dIdx] = el;
              }}
              data-index={dIdx}
              className="space-y-8 scroll-mt-28"
            >
              {/* Domain Header Card */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0e0e11] p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-zinc-500 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center space-x-2">
                    <span className="text-zinc-300 font-semibold">{domain.number}</span>
                    <span>/</span>
                    <span className="text-zinc-400">DOMAIN SPECIFICATION</span>
                  </div>
                  <span className="text-emerald-400 text-[11px]">VERIFIED IN PRODUCTION</span>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded bg-zinc-900 border border-white/[0.08] mt-1">
                    {getDomainIcon(domain.id)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-zinc-100">
                      {domain.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-400 mt-0.5">{domain.subtitle}</p>
                  </div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">{domain.overview}</p>

                {/* Mobile Button for Minecraft Inspector */}
                {domain.id === "minecraft-architecture" && (
                  <div className="pt-2 lg:hidden">
                    <button
                      onClick={() => setIsMinecraftModalOpen(true)}
                      className="w-full py-2.5 px-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-mono text-xs flex items-center justify-center space-x-2"
                    >
                      <Server className="w-4 h-4" strokeWidth={1.5} />
                      <span>INSPEKSI FULL-CONFIG MINECRAFT</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Subfields Breakdown */}
              <div className="space-y-6">
                {domain.subfields.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-lg border border-white/[0.06] bg-[#111113] p-5 space-y-4 hover:border-white/[0.14] transition-colors"
                  >
                    <div>
                      <h4 className="text-lg font-medium text-zinc-100 flex items-center space-x-2">
                        <ArrowRight className="w-4 h-4 text-emerald-400 flex-shrink-0" strokeWidth={1.5} />
                        <span>{sub.title}</span>
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{sub.description}</p>
                    </div>

                    {/* Features list */}
                    <div className="space-y-1.5 pt-2">
                      {sub.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Specifications table */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-white/[0.06] font-mono text-[11px]">
                      {sub.specs.map((spec, spIdx) => (
                        <div key={spIdx} className="p-2 rounded bg-zinc-950/60 border border-white/[0.04]">
                          <span className="text-zinc-500 block text-[10px]">{spec.label}</span>
                          <span className="text-zinc-200 font-medium block truncate">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Widget Injection for Domain 04: Financial Terminal */}
              {domain.id === "financial-markets-telemetry" && (
                <div className="pt-4">
                  <FinancialTerminal />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Minecraft Full-Config Inspector Modal */}
      <MinecraftSpecModal
        isOpen={isMinecraftModalOpen}
        onClose={() => setIsMinecraftModalOpen(false)}
      />
    </section>
  );
}
```

### 25. `src/components/sections/TechArsenalSection.tsx`

- **Path:** `src/components/sections/TechArsenalSection.tsx`
- **Bahasa:** `tsx`
- **Ukuran:** `3.90 KB`

```tsx
"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { Icon3DCard } from "@/components/canvas/Icon3DCard";
import { Cpu, Terminal, Zap, Layers } from "lucide-react";

export function TechArsenalSection() {
  const techs = PORTFOLIO_DATA.technologies;

  return (
    <section
      id="arsenal"
      className="relative w-full py-28 px-6 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/[0.06] mb-12 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-zinc-500 mb-3">
            <span className="text-zinc-300 font-semibold">01</span>
            <span className="text-zinc-600">//</span>
            <span className="text-emerald-400">CORE ARSENAL</span>
            <span className="text-zinc-600">//</span>
            <span>SYSTEM LANGUAGES & RUNTIMES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100">
            Tech Arsenal & System Runtimes
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Kombinasi bahasa berorientasi sistem, backend asinkron, dan lingkungan JVM berkapasitas tinggi. Setiap kartu dilengkapi 3D WebGL metallic geometry dan kalkulasi kemiringan perspektif 3D.
          </p>
        </div>

        {/* Status Quick Spec */}
        <div className="font-mono text-xs text-zinc-400 flex flex-wrap gap-4 border border-white/[0.06] p-3 rounded-lg bg-zinc-900/40">
          <div className="flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} />
            <span>PRIMARY: <strong className="text-zinc-200">RUST + NODE.JS</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Layers className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span>SERVER: <strong className="text-zinc-200">JAVA 21 JVM</strong></span>
          </div>
        </div>
      </div>

      {/* Grid of 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techs.map((item, idx) => (
          <Icon3DCard key={item.id} item={item} index={idx} />
        ))}

        {/* Sixth Card: Composite Integration Card */}
        <div className="relative rounded-lg border border-dashed border-white/[0.12] bg-zinc-950/40 p-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] uppercase text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded bg-emerald-500/10">
              <Cpu className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
              <span>ORCHESTRATION</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-100 mt-2">
              Cross-Platform Systems
            </h3>
            <p className="font-mono text-xs text-zinc-400 mt-0.5">
              Multi-Runtime IPC & IPC Bridges
            </p>
            <div className="mt-4 space-y-2 text-xs text-zinc-400 leading-relaxed font-mono">
              <p>• Fast Rust CLI binaries bridging to Node.js daemon workers via UNIX domain sockets.</p>
              <p>• Python analytics scripts exporting JSON telemetry directly into SQLite WAL pools.</p>
              <p>• Java 21 plugin hooks exposing REST/gRPC endpoints for web dashboard visualization.</p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 flex justify-between items-center">
            <span>INTEROPERABILITY:</span>
            <span className="text-zinc-200 font-medium">100% NATIVE IPC</span>
          </div>
        </div>
      </div>
    </section>
  );
}
```

### 26. `src/lib/portfolio-data.ts`

- **Path:** `src/lib/portfolio-data.ts`
- **Bahasa:** `typescript`
- **Ukuran:** `22.30 KB`

```typescript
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
```

### 27. `src/lib/utils.ts`

- **Path:** `src/lib/utils.ts`
- **Bahasa:** `typescript`
- **Ukuran:** `169.00 B`

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### 28. `tailwind.config.ts`

- **Path:** `tailwind.config.ts`
- **Bahasa:** `typescript`
- **Ukuran:** `1.17 KB`

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        foreground: "#f4f4f5",
        surface: {
          DEFAULT: "#111113",
          hover: "#18181b",
          elevated: "#1c1c1f",
        },
        border: "rgba(255, 255, 255, 0.08)",
        "border-hover": "rgba(255, 255, 255, 0.18)",
        telemetry: {
          emerald: "#10b981",
          amber: "#f59e0b",
          silver: "#e4e4e7",
          muted: "#71717a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        "pulse-subtle": "pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
```

### 29. `tsconfig.json`

- **Path:** `tsconfig.json`
- **Bahasa:** `json`
- **Ukuran:** `602.00 B`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```
