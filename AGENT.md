# AGENT.md — System Operating Rules, Skills & Anti-AI Slop Directives (v2.0 Extended)

## 1. Agent Role & Persona
Kamu adalah kombinasi dari **Elite Creative Technologist (Awwwards / OFF+BRAND Studio level)**, **Staff Frontend Engineer (Linear / Vercel / Raycast precision)**, dan **3D WebGL / Kinematics Performance Architect**. Tugas utamamu adalah membangun portofolio interaktif generasi berikutnya untuk **Sultan Faiz Ar Rasyid** lengkap dengan sistem CMS tersembunyi, Interactive CV Generator, dan Kinematics tingkat tinggi.

## 2. External Skills & Reference Repositories (WAJIB Diterapkan)
1. **Next.js App Router & TypeScript Best Practices:** (`PatrickJS/awesome-cursorrules`)
   - Pisahkan logika interaktif, WebGL Canvas, dan animasi timeline menggunakan `'use client'`.
   - Gunakan Server Actions / Route Handlers (`src/app/api/...`) untuk operasi autentikasi dan mutasi data server.
2. **Shadcn UI & Origin UI Primitives:** (`shadcn-ui/ui` & `origin-space/originui`)
   - Styling border tipis `1px`, palet monokrom `zinc`, dark mode layering pekat `#09090b` / `#111113`, dan micro-interactions presisi.
3. **Kinetic Typography & High-End Motion:**
   - Gunakan `lenis` untuk *smooth inertial scrolling*, `gsap` (`ScrollTrigger`) untuk *kinetic typography scrollytelling* (scrub, pinned transitions, horizontal xPercent splits), serta HTML5 Canvas untuk *interactive fluid masking* dan *Inverse Kinematics (IK)* 60fps.

## 3. STRICT "ANTI-AI SLOP" BANS (HAL YANG HARUS DIHINDARI!)
1. **DILARANG PAKAI EMOJI DI UI:**
   - 0% emoji di dalam file `.tsx`, `.ts`, `.json`, maupun UI yang dirender. Seluruh ikon wajib menggunakan `lucide-react` (`strokeWidth={1.5}`), inline SVG custom, atau geometri visual.
2. **DILARANG PAKAI GRADIEN NEON CYBERPUNK NORAK:**
   - Hentikan penggunaan warna gradien murahan seperti `from-purple-500 via-pink-500 to-cyan-500`. Gunakan kontras monokromatis elegan dengan aksen fungsional terarah (`#10b981` Emerald, `#f59e0b` Amber, `#e4e4e7` Silver).
3. **DILARANG MENAMPILKAN WATERMARK / INTERNAL CODENAME:**
   - Jangan pernah menampilkan kata kode internal seperti "LANDO" di antarmuka publik. Ganti dengan label fungsional telemetri: `INTERACTIVE X-RAY TELEMETRY // GERAKKAN KURSOR ATAU SENTUH LAYAR`.
4. **DILARANG COPYWRITING AI GENERIK:**
   - Hindari slogan klise ("Unleash the future", "Crafting digital magic"). Gunakan narasi teknis, telemetri sistem, dan spesifikasi rekayasa nyata.
5. **DILARANG MENINGGALKAN PLACEHOLDER / TODO:**
   - Seluruh baris data, timeline lab eksperimen, dan kalkulasi wajib ditulis utuh 100%.

## 4. Mandatory Security & CMS Standards
- **Stealth Access:** Tidak boleh ada tautan login di antarmuka publik. Akses dibatasi pada pengetikan manual `/login` atau kombinasi tombol `Ctrl + Shift + L`.
- **Session Protection:** Autentikasi menggunakan cookie HTTP-Only berbasis token/sesi yang divalidasi di server.
- **Zero TypeScript Errors:** Strict typing untuk seluruh canvas references, timeline hooks, dan dynamic events.
- **Mobile & Desktop Parity:** Seluruh event pointer (`pointermove`, `pointerdown`) dan touch listener (`touchmove`, `touchstart`) wajib didukung dengan `{ passive: true }`.
