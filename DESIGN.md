# DESIGN.md — Visual System, Kinetic Typography & Kinematic Specs (v2.0 Extended)

## 1. Aesthetic Direction
- **Konsep:** *"High-Craft Tactical Cyber Boot, Stealth CMS & Engineering Telemetry"* (Perpaduan antarmuka terminal industri, presisi Linear/Raycast, dan estetika mecha sinematik Evangelion/NieR:Automata tanpa gradien norak).
- **Nuansa:** High-Contrast Dark Mode dengan latar `#09090b` (Zinc 950), permukaan terangkat `#111113`, hairline border `1px solid rgba(255, 255, 255, 0.08)`, dan aksen fungsional Emerald `#10b981` serta Amber `#f59e0b`.

## 2. Color & Typography Tokens
- **Background Utama:** `#09090b`
- **Surface Elevation:** `#111113` (Hover: `#18181b`)
- **Hairline Border:** `rgba(255, 255, 255, 0.08)` (Active: `rgba(255, 255, 255, 0.18)`)
- **Teks Utama:** `#f4f4f5` (Zinc 100)
- **Teks Sekunder:** `#a1a1aa` (Zinc 400)
- **Teks Muted / Telemetry:** `#52525b` (Zinc 600)
- **Aksen Emerald (Status Nominal / TPS 20.0 / Highlight):** `#10b981`
- **Aksen Amber (Sistem / Warning):** `#f59e0b`
- **Aksen Tipografi Kanji Industrial:** Elemen grafis kanji teknis tipis (`システム起動`, `構造解析`, `神経接続`) untuk penguatan aksen mecha taktis.

## 3. Kinetic Typography & CV Section Specs
1. **Interactive Scrollytelling CV Reveal (`InteractiveCVSection.tsx`):**
   - Animasi 3D un-tilt saat di-scroll: dari perspektif miring `rotateX(25deg) scale(0.9)` bertransisi halus menjadi tegak lurus `rotateX(0deg) scale(1)`.
   - 3 Pilihan Template CV Real-Time:
     - **ATS Executive Clean:** 1 kolom monokrom kontras tinggi, terstruktur rapi, ramah sistem parsing ATS internasional.
     - **Silicon Valley Dark:** Dark mode Linear/Vercel style dengan metrik badges dan aksen emerald.
     - **TKJ & Systems Spec-Sheet:** Format lembar spesifikasi teknik berfokus pada topologi jaringan, server parameters, dan core technologies.
   - Fitur Cetak / Download PDF: CSS isolasi `@media print` untuk mencetak lembar A4 bersih tanpa navbar dan elemen canvas latar.
2. **Stealth Terminal Login (`/login`):**
   - Tampilan Restricted Root Terminal Authentication dengan keyboard shortcut `Ctrl + Shift + L`.
3. **Live Admin CMS Dashboard (`/admin`):**
   - Tab 1: Live Text & Profile Editor.
   - Tab 2: Live Asset Manager (Hero Background, X-Ray Portrait, Accent Colors).
   - Tab 3: Advanced CV Studio & Generator.
   - Tab 4: Security & Credentials Settings.

## 4. Advanced Procedural Kinematics
1. **Mecha-Dragon (Skeletal Mecha-Leviathan — 45 Segmen):**
   - **Sayap 5-Jari Artikulatif:** Tulang humerus, siku radius/ulna, dan 5 phalanges jari membentang/melipat mengikuti akselerasi terbang dengan membran jaringan karbon semi-transparan.
   - **Articulated Jaw:** Rahang bawah membuka dan menutup dinamis berdasarkan kecepatan gerak.
   - **Spine & Tail Glaive:** 45 segmen meruncing, pelat armor dorsal di tiap ruas, rusuk melengkung, dan bilah pedang ekor (*tail glaive*).
   - **Kaki Cakar 2-Bone IK:** 4 lengan cakar depan dan belakang dengan cakar melengkung adaptif.
2. **Cyber-Spider (Tactical Cyber-Arachnid — 3-Joint IK):**
   - **Anatomi:** Cephalothorax baja heksagonal, abdomen dengan indikator reaktor di punggung, dan capit chelicerae aktif.
   - **8 Kaki 3-Sendi (Coxa, Femur, Tibia, Tarsus):** Rangka pipa ganda dengan hidrolik dalam dan buku-buku sendi bercahaya.
   - **Footstep Shockwave Ripple:** Cincin gelombang kejut memudar di titik setiap kaki berpijak.
