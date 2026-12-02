# 09 — Phased Implementation Roadmap

**Exploration Branch:** `redesign/human-machine-exploration`  
**Safe Rollback Points:** Tag `v1.0-safe-backup` (`a20961f`) & Production `main` (`c62cfb2`)

---

## Phase 0 — Visual Direction Approval & Helmet Asset Prep (Blocker Before Coding)
1. User reviews Playwright previews in `docs/redesign/previews/directions/` and `docs/redesign/previews/typography/` and selects:
   - Visual Direction (**A: Chassis Monolith**, **B: Optical Aperture**, or **C: Chiaroscuro Stage** + Bone Manifesto spread).
   - Typography winner (**Satoshi** recommended vs **General Sans**).
2. Generate / finalize the bespoke **Futuristic Helmet / Visor layer** (`public/helmet-xray.webp`) matched to `tp.png` proportions + optimize `tp.png` (`1.5 MB` → `< 180 KB` WebP/AVIF).
3. Download official `Satoshi` (`400, 500, 700` `.woff2`) from Fontshare into `src/app/fonts/` under ITF Free Font License.

## Phase 1 — Design Tokens, Fonts & Brand Assets
- Files: `src/app/layout.tsx`, `tailwind.config.ts`, `src/app/globals.css`, `src/components/icons/BrandMark.tsx`, `src/app/icon.svg`, `src/app/apple-icon.tsx`.
- Wire `Satoshi` (`next/font/local`) + `JetBrains Mono` (`tabular-nums`), semantic CSS variables (`--bg-void`, `--bg-surface`, `--bg-light`, `--accent-brand`, `--accent-text-dark`, `--accent-text-light`), `:focus-visible` rings, and re-token `BrandMark`/favicons to **Graphite + Bone + Crimson**.

## Phase 2 — Hero Restoration (`208b5aa` Baseline) & Mobile Dual-Mode Touch
- File: `src/components/canvas/LandoRevealHero.tsx`.
- Restore `touch-none` Playground Mode on the Hero canvas, implement distance-interpolated brush stamping + delta-time normalized decay + `pointercancel`/`touchcancel`/multi-touch guards + `IntersectionObserver` RAF pause.
- Implement **Playground Mode ↔ Exploration Mode** toggle + clear `Explore ↓` CTA (`>= 48px`) + dedicated bottom `touch-pan-y` scroll strip.
- Replace green X-Ray grid & fake terminal text inside canvas with unified **HUMAN / MACHINE** helmet/visor schematic (`Gunmetal` + `Titanium` + `Crimson`).

## Phase 3 — Creature, Preloader & Motion Grammar Harmonization
- Files: `src/components/motion/SmoothScroll.tsx`, `src/components/motion/AnimeIntroPreloader.tsx`, `src/components/canvas/CreatureFollower.tsx`.
- Stop `CreatureFollower` RAF loop completely when `mode === "off"` (eliminating idle background RAF); re-palette IK Dragon, IK Spider, and 4,800-particle 3D Dragon to **Bone / Titanium / Crimson**; allow intentional mobile activation via Navbar toggle.
- Remove `KineticChapterDivider.tsx` from `PortfolioShell.tsx` and streamline `VelocityMarquee.tsx` (or replace with subtle section-to-section continuity transitions).

## Phase 4 — Content Section Editorial Rebuilds (Zero SaaS Card Soup)
- Files: `Navbar.tsx`, `KineticManifesto.tsx`, `TechArsenalSection.tsx`, `Icon3DCard.tsx`, `StickyDomains.tsx`, `EngineeringTimeline.tsx`, `InteractiveCVSection.tsx`, `MinecraftSpecModal.tsx`, `FinancialTerminal.tsx`, `Footer.tsx`.
- Apply alternating **Graphite ↔ Bone** surface rhythm, clean non-repetitive layouts, modal focus trap, accessible contrast across all interactive tabs/calculators/CV templates, and preserve 100% of CMS data bindings (`PortfolioShell.tsx`, `portfolio-data.ts`, `i18n*.ts`).

## Phase 5 — Multi-Viewport Playwright Verification + Physical Device QA
- Run full Playwright verification suite across **`320, 360, 390, 430, 768, 1024, 1440, 1920px`** on Vercel Preview deployment (never `main` first!).
- Validate screenshots of initial load, intermediate GSAP animation states, touch drag in Playground Mode, `Explore ↓` escape, multi-touch/resize/orientation, reduced motion, canvas frame timings, heap snapshot, and Core Web Vitals.
- User performs physical hardware check on real iOS Safari & Android Chrome before sign-off.

## Phase 6 — Merge to `main` & Production Release
- Only after explicit user approval of both visual direction and preview build: fast-forward/squash merge `redesign/human-machine-exploration` → `main` and verify live on `https://itsfaiz.my.id`.
- Rollback safety: `git checkout v1.0-safe-backup` or `vercel rollback` restores prior state within 30 seconds.
