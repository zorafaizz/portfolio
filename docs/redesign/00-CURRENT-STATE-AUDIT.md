# 00 — Current State Audit (`itsfaiz.my.id` / `zorafaizz/portfolio`)

**Branch Baseline:** `main` @ `c62cfb2` | **Safe Rollback Tag:** `v1.0-safe-backup` (`a20961f`)  
**Exploration Branch:** `redesign/human-machine-exploration`  
**Audit Date:** 2026-12-02

---

## 1. Executive Findings (Verified from Live Code + Playwright Inspection)

Visual and DOM inspection of the live production site (`https://itsfaiz.my.id`) across Desktop (`1440×900`) and Mobile (`390×844`, `360×800`) confirms four structural defects that make the current site read as generic AI-generated output while regressing its original touch UX:

1. **Vertical Typography Compression (`Syne` + `leading-[0.86]`) & Hollow Outline Artifacts:**
   - Playwright measured `h1Size: "165.6px"` paired with `h1LineHeight: "142.416px"` (`0.86×` — tighter than the glyph em-box) on Desktop `1440×900`, stacking `"SULTAN / FAIZ / AR / RASYID"` into a `573.6px`-tall block.
   - On Mobile (`390×844` and `360×800`), `h1` (`49.6px` / `42.656px` line-height) wraps onto 4 lines directly over the portrait and X-Ray lens (`docs/redesign/previews/current/current-mobile-390-hero.png`).
   - `.text-stroke-bone-strong` (`-webkit-text-stroke: 1.5px`) exposes internal overlapping polygon seams inside `Syne`'s `A` and `R` counters.
2. **Color & Surface Uniformity (SaaS / Linear Cliché):**
   - Uniform `#050506` background and `border-white/[0.08]` hairline tiles across [TechArsenalSection.tsx](file:///root/projects/github-repos/portfolio/src/components/sections/TechArsenalSection.tsx), [Icon3DCard.tsx](file:///root/projects/github-repos/portfolio/src/components/canvas/Icon3DCard.tsx), [EngineeringTimeline.tsx](file:///root/projects/github-repos/portfolio/src/components/sections/EngineeringTimeline.tsx), and [Footer.tsx](file:///root/projects/github-repos/portfolio/src/components/sections/Footer.tsx) read like a dark developer-tool pricing/feature grid rather than a personal creative work.
   - Meanwhile, the canvas layers ([LandoRevealHero.tsx](file:///root/projects/github-repos/portfolio/src/components/canvas/LandoRevealHero.tsx), [CreatureFollower.tsx](file:///root/projects/github-repos/portfolio/src/components/canvas/CreatureFollower.tsx), [AnimeIntroPreloader.tsx](file:///root/projects/github-repos/portfolio/src/components/motion/AnimeIntroPreloader.tsx)) still hardcode `#10b981` emerald + `#8b5cf6` violet/purple + `#f59e0b` amber, visually disconnecting them from the monochrome UI.
3. **Mobile Hero Touch Regression (`208b5aa` → `67606f7` → `c62cfb2`):**
   - In baseline commit `208b5aa`, `LandoRevealHero.tsx` line 294 set `touch-none` on the hero container, allowing mobile users to freely paint and play with the X-Ray reveal without scrolling away.
   - Commit `67606f7` changed `touch-none` to `touch-pan-y`, causing vertical finger sweeps on mobile to immediately scroll the page instead of letting the user explore the X-Ray canvas.
4. **Excessive Page Vertical Length & Pinned Friction:**
   - Live `document.documentElement.scrollHeight` measured **`24,469px`** on Desktop (`1440×900`) and **`31,101px`** on Mobile (`390×844`), driven by 5 separate pinned `100dvh` (`end: "+=100%"`) [KineticChapterDivider.tsx](file:///root/projects/github-repos/portfolio/src/components/motion/KineticChapterDivider.tsx) sections plus pinned [KineticManifesto.tsx](file:///root/projects/github-repos/portfolio/src/components/sections/KineticManifesto.tsx) (`end: "+=130%"`).

---

## 2. Actual Codebase & Asset Inventory

| Asset / File | Lines / Size | Current Role & Observation |
| --- | --- | --- |
| `public/bg.jpg` | `259 KB` | Formal suit photo on solid `#0b63e5`-style blue studio backdrop; currently desaturated at `opacity-20` in Hero (`mix-blend-luminosity`). |
| `public/tp.png` | `1,517 KB` | High-resolution transparent PNG cutout of the same suit portrait. Unoptimized `1.5 MB` PNG causes slow LCP on mobile and is drawn raw inside the X-Ray canvas (`drawImage`). |
| Futuristic Helmet / Visor | *Missing* | Not present in `portfolio/public/`. Required to realize the **HUMAN / MACHINE** X-Ray concept cohesively. |
| `src/components/canvas/CreatureFollower.tsx` | 871 lines | Procedural 2D Canvas IK Mecha-Dragon (45 segments, 5-finger wings) + Cyber-Spider (8 articulated 2-segment IK legs, shockwaves). Auto-disables (`mode="off"`) on `(pointer: coarse)` or `prefers-reduced-motion`. |
| `src/components/canvas/tech-3d-icons.ts` | 589 lines | Custom extruded Three.js geometries for JS, Node.js, Rust, Java, Python. |
| `src/components/motion/AnimeIntroPreloader.tsx` | 565 lines | 4,800-particle 3D WebGL Celestial Dragon + dual mecha shutters + HUD spectrum canvas (`~2.3s` sequence, `sessionStorage` gated). |
| `src/components/canvas/LandoRevealHero.tsx` | 457 lines | Fluid trail X-Ray mask (`destination-in`) + 3D headline perspective tilt + GSAP entrance/scroll parallax. |
| `src/components/sections/InteractiveCVSection.tsx` | 478 lines | 3 interactive CV templates (`ats`, `silicon`, `tkj`) + A4 `@media print` isolation. |
| `src/components/sections/MinecraftSpecModal.tsx` | 369 lines | 5-tab Minecraft architecture inspector modal. |
| `src/components/sections/FinancialTerminal.tsx` | 313 lines | SMC liquidity + interactive position-size calculator + crypto telemetry widget. |
| `src/components/sections/StickyDomains.tsx` | 273 lines | Sticky left index + scrolling right domain breakdown + modal/terminal host. |
| `src/components/sections/Navbar.tsx` | 268 lines | Fixed top bar with `BrandMark`, section links, Dragon/Spider/Off toggle, 5-language switcher, Replay button. |
| `src/components/motion/KineticChapterDivider.tsx` | 244 lines | 5 pinned `100dvh` dividers with 5 disparate GSAP animations. |
| `src/components/canvas/Icon3DCard.tsx` | 217 lines | Three.js canvas card with `IntersectionObserver` + `visibilitychange` RAF gating and CSS pointer tilt. |
| `src/components/sections/KineticManifesto.tsx` | 184 lines | Pinned word-by-word GSAP scroll illumination. |
| `src/components/sections/Footer.tsx` | 185 lines | Spec summary grid + closing wordmark + JSON copy. |
| `src/components/sections/EngineeringTimeline.tsx` | 181 lines | GSAP scrubbed vertical rail + 4 epoch rows. |
| `src/components/motion/VelocityMarquee.tsx` | 121 lines | Scroll-velocity-skewed dual marquee (`requestAnimationFrame` + `ScrollTrigger`). |
| `src/components/motion/ScrambleText.tsx` | 96 lines | Character scramble span (`font-mono`). |
| `src/components/sections/TechArsenalSection.tsx` | 93 lines | Section wrapper + staggered grid for 5 `Icon3DCard`s. |
| `src/components/motion/SmoothScroll.tsx` | 59 lines | Sole smooth-scroll engine (`Lenis` synced to `gsap.ticker`, `lagSmoothing(0)`). |
| `src/lib/cms-server.ts`, `cms-validator.ts`, `src/components/admin/*`, `src/app/api/*` | ~2,700 lines | Stealth CMS, `/login`, `/admin`, `/api/telemetry`, serverless `/tmp` safe fallback. |

---

## 3. Baseline Evidence (`docs/redesign/previews/current/`)

| Capture | Viewport | Measured State |
| --- | --- | --- |
| `current-desktop-1440-hero.png` | `1440×900` | `h1Size: 165.6px`, `h1LineHeight: 142.4px` (squashed), `scrollHeight: 24469px`, `overflowX: false`. |
| `current-desktop-1440-mid.png` | `1440×900` | Scrolled to Manifesto (`scrollY=1650`); `animate-none` words still mid-opacity, emerald keywords clash with monochrome UI. |
| `current-mobile-390-hero.png` | `390×844` | `h1` wraps 4 lines (`49.6px`) directly over face cutout; green X-Ray grid clashes; `touch-pan-y` prevents free play. |
| `current-mobile-360-hero.png` | `360×800` | `scrollHeight: 31211px`; hero copy overlaps illuminated X-Ray patch. |

---

## 4. Complete Component Disposition Matrix

| Component / Module | Verdict | Rationale & Target Action |
| --- | --- | --- |
| `SmoothScroll.tsx` | **Keep (Tune)** | Single Lenis + GSAP ticker setup is architecturally sound; add `prefers-reduced-motion` early bypass and refine `lerp`/touch settings. |
| `CreatureFollower.tsx` | **Keep & Harmonize** | Signature 45-segment IK Dragon & 8-leg IK Spider physics work smoothly; re-skin stroke/fill palette from `#10b981`/`#e4e4e7` to **Bone `#DEDDD5` / Titanium `#A6AFB9` / Crimson `#C72E36`**, and enable intentional mobile toggle support. |
| `AnimeIntroPreloader.tsx` | **Keep & Harmonize** | 4,800-particle 3D Dragon & shutter choreography are strong identity; re-tint particle vertex colors from `#8b5cf6` violet + `#10b981` emerald to **Bone / Titanium / Crimson** (`#DEDDD5`, `#A6AFB9`, `#C72E36`) and match final typeface. |
| `tech-3d-icons.ts` | **Keep** | Custom Three.js extruded logos are high-craft; preserve geometries and match stage lighting to Graphite/Gunmetal. |
| `LandoRevealHero.tsx` | **Restore `208b5aa` + Refactor** | Restore `208b5aa` `touch-none` Playground feel, upgrade with smooth distance-interpolated brush stamping + multi-touch/`pointercancel` safety + explicit **Playground / Exploration** dual-mode UX and **Explore ↓** escape CTA + HUMAN/MACHINE visor reveal. |
| `Navbar.tsx` | **Refactor** | Maintain links, i18n, replay, and creature toggle; simplify visual chrome to match chosen art direction with legible spacing and accessible contrast. |
| `KineticManifesto.tsx` | **Refactor** | Keep GSAP scroll word illumination; adjust scale/line-height (`Satoshi`/`General Sans`), tune pin distance (`+=85%` instead of `+=130%`), replace green keywords with Crimson/Bone contrast. |
| `TechArsenalSection.tsx` & `Icon3DCard.tsx` | **Refactor** | Replace SaaS tile layout with bespoke spatial showcase; preserve 3D WebGL stage + `IntersectionObserver` pausing + pointer tilt. |
| `StickyDomains.tsx` | **Refactor** | Keep sticky index + domain architecture narrative + `MinecraftSpecModal` + `FinancialTerminal`; refine typography, spacing, and palette. |
| `MinecraftSpecModal.tsx` & `FinancialTerminal.tsx` | **Keep & Re-theme** | Preserve 100% of interactive tabs, calculator math, and specs; align colors to Graphite/Gunmetal/Bone/Crimson/Titanium and add modal focus-trap. |
| `EngineeringTimeline.tsx` | **Refactor** | Keep GSAP vertical progress rail; eliminate monotonous horizontal row repetition and align scale/palette. |
| `InteractiveCVSection.tsx` | **Keep & Re-theme** | Keep 3 CV templates and A4 `@media print` isolation; align controls & Silicon/TKJ dark styles to new token system. |
| `Footer.tsx` | **Refactor** | Streamline spec-sheet access (collapsible/compact drawer or clean tabular spread) + cohesive closing interaction. |
| `VelocityMarquee.tsx` | **Refactor or Replace** | Replace oversized `Syne` dual marquee with restrained, well-spaced kinetic ticker or integrated horizontal pacing strip. |
| `KineticChapterDivider.tsx` | **Delete / Replace** | Deleting 5 redundant pinned `100dvh` full-screen curtains cuts total page height by `~8,000px+` and replaces 5 disconnected gimmicks with continuous section-to-section motion transitions. |
| `ScrambleText.tsx` | **Keep (Scope Restricted)** | Use sparingly for subtle interactive micro-feedback only (remove from static headings to avoid terminal cliché). |
| `BrandMark.tsx`, `CustomIcons.tsx`, `icon.svg`, `apple-icon.tsx`, `manifest.ts` | **Keep & Re-token** | Update accent color in `BrandMark` & `icon.svg`/`apple-icon.tsx` from `#10b981` emerald to **Crimson `#C72E36`**. |
| `src/app/admin/*`, `login/*`, `api/*`, `cms-*` | **Keep Untouched** | Backend CMS, auth, and serverless `/tmp` storage already verified on Vercel Hobby. |
