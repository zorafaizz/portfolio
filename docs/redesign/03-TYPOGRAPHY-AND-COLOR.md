# 03 — Typography & Color System

---

## 1. Typography Specimen Audit & Licensing

Interactive specimen tested at **`docs/redesign/prototypes/typography-specimen.html`** with real Indonesian + English portfolio text across `320×640`, `360×800`, `390×844`, `768×1024`, and `1440×900` (`docs/redesign/previews/typography/specimen-*.png`).

### Font Candidates Evaluated

| Family | Source & License | Measured Behavior (320px–1440px) | Visual Assessment |
| --- | --- | --- | --- |
| **Satoshi** | Indian Type Foundry (Fontshare) — **ITF Free Font License** (free commercial web/app use, self-hostable via `@font-face` / `next/font/local`, no file resale) | `0` horizontal overflow at all 5 viewports; Hero `66.24px` (`68.89px` LH) desktop / `34px` (`35.36px` LH) mobile; `"Teknik Komputer dan Jaringan"` wraps cleanly into 3–4 balanced lines at `320px`. | Geometric precision with warm humanist curves (`a`, `e`, `g`), crisp legibility on both Graphite (`#101114`) and Bone (`#DEDDD5`), strong technical personality without looking robotic or compressed. |
| **General Sans** | Indian Type Foundry (Fontshare) — **ITF Free Font License** | `0` overflow; slightly wider horizontal set width causes headings on `360px` (`h2Height: 137px` vs Satoshi `109px`) to wrap 1 extra line. | Clean, steady grotesque; very strong on Bone light surfaces, slightly flatter at display sizes than Satoshi. |
| **Switzer** | Indian Type Foundry (Fontshare) — **ITF Free Font License** | `0` overflow; `h2Height: 137px` at `360px`/`390px`. | Classic Swiss neo-grotesque; reliable neutral workhorse, though less distinctive identity in Hero display. |
| **DM Sans** | Google Fonts — **SIL OFL 1.1** | `0` overflow; compact set width (`h1Height: 35px` single-line at `390px`—Wait: wrapped 2 lines at `360px`). | Safe open-source baseline, slightly soft/SaaS-familiar terminals compared to Satoshi. |

### Final Typography Decision
- **Primary Sans (Display + Body): `Satoshi`** (weights `400, 500, 700`), self-hosted inside `src/app/fonts/` via `next/font/local` (permitted by ITF Free Font License; guarantees zero Fontshare CDN latency and eliminates FOUT/CLS).
- **Mono (Strictly Tabular Metrics, Coordinates & Code Blocks Only): `JetBrains Mono`** (`400, 500` via `next/font/google`) with `font-variant-numeric: tabular-nums`.
- **Hard Rules:**
  - **NO forced `uppercase`** on display names or long Indonesian headlines.
  - **NO `-webkit-text-stroke` hollow outline text** (eliminates glyph seam artifacts).
  - **NO extreme negative tracking** (`-0.025em` maximum on large display; `0` on body).
  - **NO `clamp()`-only scaling:** Every heading container enforces explicit `overflow-wrap: break-word` / natural word breaks and is Playwright-verified at `320px`–`1920px`.

### Exact Type Scale Tokens

| Role | Token | Desktop Size | Mobile Size | Unitless Line-Height | Tracking | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| Hero Name / Display | `--text-display` | `68px` (`4.25rem`) | `38px` (`2.375rem`) | `1.04` | `-0.022em` | `700` |
| Section Heading | `--text-h2` | `44px` (`2.75rem`) | `28px` (`1.75rem`) | `1.12` | `-0.018em` | `700` |
| Manifesto Lead | `--text-lead` | `32px` (`2rem`) | `21px` (`1.3125rem`) | `1.32` | `-0.012em` | `500` |
| Subsection / Card Title | `--text-h3` | `22px` (`1.375rem`) | `19px` (`1.1875rem`) | `1.25` | `-0.01em` | `600` |
| Body Copy (60–68ch cap) | `--text-body` | `16px` (`1rem`) | `16px` (`1rem`) | `1.62` | `0` | `400` |
| Secondary / Caption | `--text-sm` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `1.5` | `0` | `400` |
| Telemetry / Mono Label | `--text-mono` | `11px`–`12px` | `11px`–`12px` | `1.4` | `0.08em` | `500` |

---

## 2. Color System & Measured WCAG 2.1 Contrast Audit

Starting palette: **Graphite `#101114`**, **Gunmetal `#26282D`**, **Bone `#DEDDD5`**, **Crimson `#C72E36`**, **Titanium `#A6AFB9`**.

### Exact Measured Contrast Ratios (Computed via Python Relative Luminance)

| Foreground | Background | Ratio | WCAG 2.1 AA Verdict | Semantic Usage Rule |
| --- | --- | --- | --- | --- |
| Bone `#DEDDD5` | Graphite `#101114` | **13.85:1** | PASS (AAA) | Primary text & headlines on dark surfaces |
| Titanium `#A6AFB9` | Graphite `#101114` | **8.50:1** | PASS (AAA) | Secondary prose & metadata on dark surfaces |
| Bone `#DEDDD5` | Gunmetal `#26282D` | **10.82:1** | PASS (AAA) | Primary text inside Gunmetal panels/docks |
| Titanium `#A6AFB9` | Gunmetal `#26282D` | **6.64:1** | PASS (AA) | Secondary text inside Gunmetal surfaces |
| Crimson `#C72E36` | Graphite `#101114` | **3.48:1** | **LARGE_ONLY (>=3:1)** | Borders, active datum rules, icons, `>=18px bold` display highlights ONLY — never `11px–14px` body copy |
| **Crimson Bright `#E04D55`** | Graphite `#101114` | **4.82:1** | **PASS (AA)** | Accessible small crimson labels/kickers on Graphite |
| Crimson `#C72E36` | Gunmetal `#26282D` | **2.72:1** | **FAIL** | **BANNED** as text on Gunmetal (use `#E04D55` large/UI or Bone `#DEDDD5` text) |
| Graphite `#101114` | Bone `#DEDDD5` | **13.85:1** | PASS (AAA) | Primary text on warm Bone chapters |
| Charcoal `#363940` | Bone `#DEDDD5` | **8.48:1** | PASS (AAA) | Secondary prose on Bone chapters |
| **Crimson Deep `#A32027`** | Bone `#DEDDD5` | **5.52:1** | **PASS (AA)** | Crimson text & highlights on Bone surfaces |
| Bone `#DEDDD5` | **Crimson Deep `#A32027`** | **5.52:1** | **PASS (AA)** | Primary CTA buttons (`Explore ↓`, `Print PDF`) |

### Semantic Token Map
- `--bg-void`: `#101114` (Graphite)
- `--bg-surface`: `#26282D` (Gunmetal)
- `--bg-surface-subtle`: `#181A1F` (Machined intermediate step between Graphite and Gunmetal)
- `--bg-light`: `#DEDDD5` (Warm Archival Bone for contrasting HUMAN chapters)
- `--text-primary`: `#DEDDD5`
- `--text-secondary`: `#A6AFB9` (Titanium)
- `--accent-brand`: `#C72E36` (Crimson datum, visor, active particle/IK eyes, large highlights)
- `--accent-text-dark`: `#E04D55` (Accessible small Crimson label on `#101114`)
- `--accent-text-light`: `#A32027` (Accessible Crimson text & button fill on `#DEDDD5`)
- `--border-hairline`: `rgba(166, 175, 185, 0.16)`
