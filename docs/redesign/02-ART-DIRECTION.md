# 02 — Art Direction: `HUMAN / MACHINE`

---

## 1. Conceptual Thesis

**HUMAN / MACHINE** is not a sci-fi cyberpunk skin—it is a literal portrait of **Sultan Faiz Ar Rasyid**: a 12th-grade SMK TKJ student and systems engineer whose craft sits directly on the seam between human discipline (risk management, design judgment, hands-on network lab work) and deterministic machine architecture (Linux kernel space, WireGuard ChaCha20 tunnels, 20.0 TPS JVM threads, multi-LLM failover routers).

Instead of hiding behind generic dark-mode SaaS cards, the entire site embodies that seam:
- **HUMAN** is tactile, warm, focused, imperfect, and photographed (`tp.png` portrait, warm archival **Bone `#DEDDD5`**, organic fluid brush gestures, natural Indonesian voice `"gw"`).
- **MACHINE** is machined, calibrated, structural, and procedural (matte **Graphite `#101114`**, brushed **Gunmetal `#26282D`**, precision **Titanium `#A6AFB9`**, futuristic visor/helmet schematic, 3D Particle Dragon, IK Dragon/Spider companions, 3D WebGL language sculptures).
- **THE SEAM** is **Crimson `#C72E36`**—used sparingly as an optical datum line, active telemetry needle, visor lens highlight, and primary action anchor. Never sprayed everywhere like neon.

---

## 2. Asset Cohesion Plan (One Visual World)

| Visual Element | Current Disjointed State | Unified `HUMAN / MACHINE` Direction |
| --- | --- | --- |
| **Portrait (`tp.png`)** | Formal black suit cutout hidden behind `Syne` text; `bg.jpg` blue passport background dimmed behind it. | `tp.png` (`1517 KB` -> optimized AVIF/WebP + PNG fallback) is lit cleanly on a machined Gunmetal/Graphite studio gradient (or warm Bone daylight studio in Direction B), unobstructed by giant overlapping headlines. |
| **Futuristic Helmet / Visor Layer** | Missing—X-Ray currently reveals only raw `tp.png` + green grid. | **New custom asset required before implementation:** A high-craft dark Gunmetal/Titanium helmet/visor cutout (`public/helmet-xray.webp`) OR precision multi-layer vector/shader visor schematic aligned 1:1 to `tp.png`'s head coordinates so wiping the Hero X-Ray peels back between **Human Portrait** and **Machine Helmet**. |
| **3D Particle Dragon Intro** | `#ffffff` + `#8b5cf6` violet + `#10b981` emerald particles. | Re-palette 4,800 particles to **Bone `#DEDDD5`**, **Titanium `#A6AFB9`**, and **Crimson `#C72E36`** core/eyes so the intro belongs to the exact same visual world. |
| **IK Dragon & IK Spider** | `#e4e4e7` spine + `#10b981` emerald wings/eyes + `#f59e0b` amber accents. | Re-palette membrane, joints, and sensor eyes to **Bone `#DEDDD5`**, **Titanium `#A6AFB9`** (`0.35–0.65` alpha), and **Crimson `#C72E36`** active eyes/shockwaves. |
| **3D Tech Icons (`tech-3d-icons.ts`)** | Saturated language colors (`#f59e0b`, `#10b981`) inside small bordered boxes. | Lit inside subtle Gunmetal studio lighting with machined Titanium metallic edges and subtle semantic accent highlights—no bordered card cages. |

---

## 3. Three Distinct Visual Directions (Tested with Real Assets & Copy)

Three genuinely different structural & atmospheric directions were prototyped in `docs/redesign/prototypes/` and captured at Desktop (`1440×900`) and Mobile (`390×844`, `360×800`) in `docs/redesign/previews/directions/`.

### Direction A — **CHASSIS MONOLITH** (Asymmetric Split + Warm Bone Inversion)
- **Prototype:** [direction-a-monolith.html](file:///root/projects/github-repos/portfolio/docs/redesign/prototypes/direction-a-monolith.html)
- **Previews:** `dir-a-desktop-1440.png`, `dir-a-desktop-1440-scroll.png`, `dir-a-mobile-390.png`, `dir-a-mobile-360.png`
- **Composition & Atmosphere:**
  - Asymmetric 12-column architectural split: Left column holds uncluttered `Satoshi` display title, concise copy, Crimson `Explore ↓` button, and explicit `Playground X-Ray Aktif` state toggle. Right column houses an isolated, touch-locked studio portrait plate (`tp.png`) with a radial X-Ray helmet visor aperture and subtle corner scroll strip.
  - Immediately below the fold, the world shifts sharply into an open **warm Bone `#DEDDD5`** Manifesto spread with Crimson highlight and tabular key benchmarks (`20.00 TPS`, `< 250ms`, `ChaCha20`, `1 : 2.5`).
- **Strengths:** Highest text legibility on both desktop and mobile (portrait and headline never collide!); immediate clarity on mobile between Playground (`touch-none` portrait frame) and page scrolling.
- **Trade-offs:** Portrait sits inside a dedicated right-hand stage rather than spanning full viewport width.

### Direction B — **OPTICAL APERTURE** (Daylight Bone Hero → Inverted Graphite Darkroom)
- **Prototype:** [direction-b-aperture.html](file:///root/projects/github-repos/portfolio/docs/redesign/prototypes/direction-b-aperture.html)
- **Previews:** `dir-b-desktop-1440.png`, `dir-b-desktop-1440-scroll.png`, `dir-b-mobile-390.png`, `dir-b-mobile-360.png`
- **Composition & Atmosphere:**
  - Radically rejects dark-mode-first cliché by opening in **warm archival Bone `#DEDDD5`** ("HUMAN IDENTITY"), framing Sultan Faiz's portrait in bright daylight clarity.
  - Moving pointer/finger across the portrait opens a circular **Graphite `#101114` Darkroom Aperture** revealing the Crimson/Bone Machine helmet schematic inside the cutout.
  - Scrolling down inverts the entire site into **Graphite `#101114`** + **Gunmetal `#26282D`** for "MACHINE ARCHITECTURE".
- **Strengths:** Unforgettable contrast against 99% of dark-mode developer sites; expresses HUMAN → MACHINE literally through light-to-dark world inversion.
- **Trade-offs:** Formal dark suit `tp.png` against light Bone reads slightly more editorial/agency-monograph than raw hardware/motorsport energy; IK Dragon/Spider strokes need light/dark theme-aware inversion when over Bone vs Graphite.

### Direction C — **CHIAROSCURO STAGE** (Centered Motorsport Darkroom Theater)
- **Prototype:** [direction-c-kinetic-stage.html](file:///root/projects/github-repos/portfolio/docs/redesign/prototypes/direction-c-kinetic-stage.html)
- **Previews:** `dir-c-desktop-1440.png`, `dir-c-desktop-1440-scroll.png`, `dir-c-mobile-390.png`, `dir-c-mobile-360.png`
- **Composition & Atmosphere:**
  - Full-bleed darkroom theater (`#101114`) with a centered overhead Gunmetal `#26282D` spotlight illuminating `tp.png` along a hairline vertical **Crimson `#C72E36` datum axis**.
  - On Desktop, `Sultan Faiz Ar Rasyid` anchors left and concise role positioning anchors right—leaving the center portrait & X-Ray visor 100% unobstructed. On Mobile, title stacks cleanly above the portrait and copy below it (zero face overlap!).
  - Bottom spans a tactile Gunmetal gesture dock (`PLAYGROUND CANVAS ACTIVE · TARIK AREA INI UNTUK SCROLL`) with a high-contrast Bone `Explore ↓` CTA, leading into an asymmetric exhibition band below.
- **Strengths:** Closest spiritual kin to a Lando-caliber full-bleed center stage while remaining 100% original in palette, geometry, and typography; portrait commands the hero center without crushing text.
- **Trade-offs:** Requires careful vertical height balancing on `320px`/`360px` mobile screens so title + portrait + dock all fit comfortably inside `100svh`.

---

## 4. Recommendation for Final Selection

- **Primary Recommendation: Direction C (`Chiaroscuro Stage`) merged with Direction A's Bone Manifesto contrast spread** — giving the user a dramatic full-bleed centered Human/Machine Hero stage (unobstructed portrait + helmet X-Ray + split editorial framing + tactile bottom dock), followed by a crisp **Bone `#DEDDD5`** Manifesto chapter break before descending back into **Graphite / Gunmetal** interactive Machine exhibits.
- All 3 direction previews are saved for the user's explicit visual approval before implementation begins.
