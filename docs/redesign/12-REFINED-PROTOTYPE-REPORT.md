# Refined Prototype Report — HUMAN / MACHINE Exploration

## 1. Live Isolated Preview URLs (No Production Impact)
Running as an isolated compiled production build (`next start -H 127.0.0.1 -p 3049`, `NODE_ENV=production`) behind Cloudflare + Caddy (`preview.itsfaiz.my.id`), completely separate from `main` on Vercel (`https://itsfaiz.my.id`):
- **Refined Hybrid Live App**: `https://preview.itsfaiz.my.id/` (`HTTP 200`)
- **Visual Review Hub**: `https://preview.itsfaiz.my.id/review` (`HTTP 200`)
- **Helmet Registration Calibrator (Pre-Asset Guide)**: `https://preview.itsfaiz.my.id/review/helmet-registration` (`HTTP 200`)
- **Direction A (Chassis Monolith Static)**: `https://preview.itsfaiz.my.id/review-static/direction-a-monolith.html`
- **Direction B (Optical Aperture Static)**: `https://preview.itsfaiz.my.id/review-static/direction-b-aperture.html`
- **Direction C (Chiaroscuro Stage Static)**: `https://preview.itsfaiz.my.id/review-static/direction-c-kinetic-stage.html` (`HTTP 200`)
- **Typography Specimen (`Satoshi` + `JetBrains Mono`)**: `https://preview.itsfaiz.my.id/review-static/typography-specimen.html`

> **Production Safety Verified:**
> - Active branch: `redesign/human-machine-exploration`
> - `main` untouched at `c62cfb2951c8ab00d85934fa4692e906fe5c8ae7`
> - `v1.0-safe-backup` untouched at `a20961f` target (`b5490c0`)
> - `public/tp.png` (`1086x1448` RGBA) & `public/bg.jpg` untouched (0 bytes modified).

---

## 2. Before vs. After Architecture Comparison

| Metric / Capability | `208b5aa` (Original) | `c62cfb2` (Production Prior) | Refined Hybrid (`preview.itsfaiz.my.id`) |
|---|---|---|---|
| **Typography** | Syne + Space Grotesk | Syne (`0.86` squish) + hollow `.text-stroke` | **Self-hosted `Satoshi` (`Regular/Medium/Bold`) + `JetBrains Mono` (`tabular-nums`)**, zero forced uppercase/hollow strokes |
| **Palette & Atmosphere** | `#09090b` + `#10b981` emerald | `#050506` dark + neon accents | **Graphite `#101114`, Gunmetal `#26282D`, Bone `#DEDDD5`, Crimson `#C72E36` (`#E04D55` / `#A32027` AA contrast), Titanium `#A6AFB9`** |
| **Hero Touch Mode** | `touch-none` (stuck scroll risk) | `touch-pan-y` (broke smooth canvas feel) | **Restored `touch-none` Playground Mode** on portrait stage + **Exploration Mode (`touch-pan-y`) toggle** + **dedicated safe-area `Explore Karya ↓` dock** |
| **Hero Brush Physics** | Frame-dependent `alpha *= 0.95` | Broken touch + `touch-pan-y` | **Distance-interpolated stamps + delta-time normalized decay (`Math.pow(0.05, dt / 0.78)`) + EMA velocity modulation + adaptive DPR (`1.5 -> 1.0`)** |
| **Pinned Chapter Bloat** | Unpinned | 5× pinned `100dvh` dividers + `VelocityMarquee` | **Removed `VelocityMarquee` & 5 pinned dividers**; alternating Bone (`#DEDDD5`) & Graphite/Gunmetal spreads |
| **Scroll Height (`1440px`)** | — | `24,469 px` | **`12,396 px` (-49.3%)** |
| **Scroll Height (`390px`)** | — | `31,101 px` | **`19,157 px` (-38.4%)** |
| **Arsenal WebGL Contexts** | 5 simultaneous `Icon3DCard` canvases | 5 simultaneous `Icon3DCard` canvases | **1 consolidated `TechStage3D` WebGL turntable** with disposal on swap & `webglcontextlost` recovery |
| **CreatureFollower RAF** | Ran 60fps even when `off` | Ran 60fps even when `off` | **Halts `requestAnimationFrame` loop and clears canvas when `mode === "off"`** |

---

## 3. Playwright Multi-Viewport QA Results (`qa-report.json`)

Executed against `https://preview.itsfaiz.my.id` using headless Chromium (`1255`) with `sessionStorage` preloader bypass for steady-state measurement, plus dedicated clean preloader check:

| Viewport | `scrollWidth` / `innerWidth` | `overflowX` | `scrollHeight` | `#arsenal canvas` | `pageErrors` | `consoleErrors` |
|---|---|---|---|---|---|---|
| `320x640` | `320 / 320` | `false` | `20,887 px` | `1` | `0` | `0` |
| `360x800` | `360 / 360` | `false` | `19,811 px` | `1` | `0` | `0` |
| `390x844` | `390 / 390` | `false` | `19,157 px` | `1` | `0` | `0` |
| `430x932` | `430 / 430` | `false` | `18,485 px` | `1` | `0` | `0` |
| `768x1024` | `768 / 768` | `false` | `14,241 px` | `1` | `0` | `0` |
| `1024x768` | `1024 / 1024` | `false` | `12,951 px` | `1` | `0` | `0` |
| `1440x900` | `1440 / 1440` | `false` | `12,396 px` | `1` | `0` | `0` |
| `1920x1080` | `1920 / 1920` | `false` | `12,576 px` | `1` | `0` | `0` |

### Functional & Behavioral Checks Passed
- **First-Visit Preloader**: `skipButtonDetected: true`, `introSeenAfterWait: "true"`, `errors: []`.
- **Mobile (`390x844`) Playground Mode**:
  - Initial `data-hero-mode="playground"`, computed `touch-action: none`.
  - Dispatched touch swipe painted `507,573` alpha units onto `[data-testid="hero-xray-canvas"]` while `window.scrollY === 0` (zero accidental scroll!).
  - Tapping `[data-testid="hero-explore-btn"]` scrolled cleanly to `#manifesto` (`scrollY = 844`).
  - Tapping `[data-testid="mode-explore-btn"]` switched `data-hero-mode="explore"`, computed `touch-action: pan-y`.
- **Desktop Interactive Suite**:
  - Tech Arsenal switcher (`Node.js`) kept `#arsenal canvas` count strictly at `1`.
  - Minecraft Spec Modal opened (`role="dialog" aria-modal="true"`) and closed via `Escape`.
  - Financial Terminal Risk Calculator updated live (`0.50 Lots`).
  - CV Switcher rendered `TKJ SPEC-SHEET` (`SPEC-SHEET // TKJ-SYS-012`) cleanly.
- **Reduced Motion Fallback**: `reducedMotion: "reduce"` suppressed animated canvas and activated `REDUCED MOTION // SPLIT SCHEMATIC` via keyboard-accessible toggle button.

### 60Hz vs 120Hz Delta-Time Decay Verification & Limits
- **Quantitative Decay Parity (0.50s simulated run)**:
  - `60Hz` (`30` steps, `dt = 1/60s`): `alpha = 0.14655694822171175`, `radius = 61.727141518136044`
  - `120Hz` (`60` steps, `dt = 1/120s`): `alpha = 0.14655694822171186`, `radius = 61.72714151813615`
  - Measured deltas: `alphaDelta = 1.11e-16`, `radiusDelta = 1.07e-13`.
- **Verification Boundary (Playwright vs Physical Hardware)**:
  - Headless Chromium caps virtual `requestAnimationFrame` near `60Hz`; real `120Hz` ProMotion / LTPO OLED touch digitizer feel, OS swipe inertia against browser bottom bars on Android Chrome & iOS Safari, and thermal throttling must be verified directly by Sultan on real HP & desktop.

---

## 4. Visual Captures Inspected
Screenshots saved under `docs/redesign/previews/refined/`:
- `hero-320.png`, `hero-360.png`, `hero-390.png`, `hero-430.png`, `hero-768.png`, `hero-1024.png`, `hero-1440.png`, `hero-1920.png`
- `1440-manifesto-arsenal.png`, `1440-timeline-cv.png`, `390-after-explore.png`
- `review-hub.png`, `helmet-reg.png`, `direction-c-static.png`
