# PLAN.md — Version 2.0 Extended Execution Plan

## 1. Information Architecture & Chapters
- **Intro Preloader:** 5-Second Anime/Mecha Tactical Boot Sequence (`AnimeIntroPreloader.tsx`).
- **Hero:** Interactive Dual-Layer X-Ray Telemetry (`LandoRevealHero.tsx` — tanpa watermark "LANDO").
- **Kinetic Ribbon:** Velocity-Skew Marquee (`VelocityMarquee.tsx`).
- **Chapter 00:** 3D Perspective Kinetic Manifesto (`KineticManifesto.tsx`).
- **Transition 01:** Kinetic Chapter Divider `01 // ARSENAL`.
- **Chapter 01:** 3D Tech Arsenal & Runtimes (`TechArsenalSection.tsx`).
- **Transition 02:** Kinetic Chapter Divider `02 // DOMAINS`.
- **Chapter 02:** 4 Specialized Domains (`StickyDomains.tsx` + `MinecraftSpecModal.tsx` + `FinancialTerminal.tsx`).
- **Transition 03:** Kinetic Chapter Divider `03 // ARCHITECTURAL TIMELINE`.
- **Chapter 03:** Chronological Lab Milestones & Experiments (`EngineeringTimeline.tsx`).
- **Transition 04:** Kinetic Chapter Divider `04 // CURRICULUM VITAE`.
- **Chapter 04:** Scrollytelling Interactive CV & Multi-Template Generator (`InteractiveCVSection.tsx`).
- **Transition 05:** Kinetic Chapter Divider `05 // SPECIFICATIONS & TELEMETRY`.
- **Chapter 05 / Footer:** Comprehensive Hardware/System Spec Sheet & Contact (`Footer.tsx`).

## 2. Dynamic CMS & Authentication Architecture
- **Data Store (`src/data/cms-store.json`):** Single source of truth untuk profil, teks, aset, dan kredensial root.
- **Server Library (`src/lib/cms-server.ts`):** Handler pembacaan/penulisan file JSON di server, verifikasi session cookie, dan hashing.
- **API Endpoints:**
  - `POST /api/auth` (login, logout, verifikasi).
  - `GET & POST /api/cms` (membaca data CMS publik & mutasi data admin).
  - `POST /api/upload` (penggantian aset gambar bg.jpg dan tp.png).
- **Stealth Access:** Akses tersembunyi `/login` dengan shortcut `Ctrl + Shift + L`.
- **Admin Dashboard (`/admin`):** 4 Tab Editor interaktif untuk teks, aset, CV, dan keamanan.
