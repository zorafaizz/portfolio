# 08 — Performance & Accessibility Blueprint

---

## 1. Core Web Vitals & Asset Optimization Budgets

| Metric / Asset | Current Measured / Audited State | Redesign Target |
| --- | --- | --- |
| **LCP (`public/tp.png`)** | `1,517,457 bytes` (~1.48 MB raw PNG!) loaded in Hero canvas & DOM | Convert `tp.png` to **WebP (`< 180 KB`) / AVIF (`< 120 KB`)** + crisp resized variant (`1200px` height max) while preserving alpha channel for `destination-in` X-Ray reveal; `< 2.2s` mobile LCP. |
| **INP (Interaction to Next Paint)** | Good on desktop; unthrottled discrete `addPoint` & 7 active `<canvas>` tags on page | `< 150ms` INP via `IntersectionObserver` pausing offscreen WebGL, passive/throttled pointer listeners, and delta-time capped canvas loops. |
| **CLS (Cumulative Layout Shift)** | `0` overflow; `next/font/google` swaps clean | `< 0.02` CLS via self-hosted `Satoshi` (`next/font/local`, `display: "swap"`), explicit portrait aspect ratios, and avoiding layout-shifting GSAP properties. |
| **Total Page Vertical Height** | `24,469px` desktop / `31,101px` mobile (from 5 pinned chapter dividers) | `~9,500–11,500px` desktop by removing redundant chapter dividers. |
| **Vercel Hobby Quota Discipline** | Static ISR (`revalidate: 3600`), `minimumCacheTTL: 2678400`, `sin1` region | Maintain 100% ISR Edge cache `HIT`/`PRERENDER` and self-hosted fonts so external CDN/serverless invocations remain minimal. |

---

## 2. Canvas & Three.js Lifecycle Hygiene

1. **WebGL Context Count (Currently 6 Simultaneous WebGL Contexts!):**
   - `AnimeIntroPreloader` spawns 1 WebGL context (disposed on intro complete).
   - 5 × `Icon3DCard` each spawn a separate `THREE.WebGLRenderer` context (total 5 persistent WebGL contexts; Safari iOS & older Android cap simultaneous WebGL contexts at `8`–`16`, risking context loss!).
   - **Upgrade Plan:** Keep `IntersectionObserver` gating (`isInViewport`) AND add `webglcontextlost` / `webglcontextrestored` event handlers on every Three.js canvas—or consolidate the 5 tech icons into 1–2 shared WebGL stages with CSS/scissor viewports if mobile GPU testing reveals context pressure.
   - Verify full disposal on unmount (`geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `renderer.dispose()` — already implemented in `tech-3d-icons.ts` and `Icon3DCard.tsx`, enforce during refactor).
2. **Hero 2D Canvas (`LandoRevealHero.tsx`) Memory Safety:**
   - Avoid per-frame heap allocations inside `render()`: pre-allocate reusable trail point pool (`max 75` objects) or update in-place instead of `pointsRef.current.push({...})` + `.splice()` every frame.
   - Pause `requestAnimationFrame` cleanly when `document.hidden === true` OR when Hero is scrolled completely out of the viewport (`IntersectionObserver`).
3. **Creature Canvas (`CreatureFollower.tsx`):**
   - Pause RAF automatically when `mode === "off"` (currently `renderLoop` STILL calls `requestAnimationFrame(renderLoop)` infinitely even when `mode === "off"` — check line 206 vs 853! Stopping the RAF loop completely when `mode === "off"` saves 100% idle CPU/battery on mobile and laptop!).

---

## 3. Accessibility Contract (WCAG 2.1 AA)

1. **Color Contrast:** Enforce all verified ratios from `03-TYPOGRAPHY-AND-COLOR.md`:
   - `Bone #DEDDD5` on `Graphite #101114` (`13.85:1`)
   - `Titanium #A6AFB9` on `Graphite #101114` (`8.50:1`)
   - `Crimson Bright #E04D55` for small accent text on Graphite (`4.82:1`)
   - `Crimson Deep #A32027` for accent text & buttons on Bone (`5.52:1`)
2. **Screen Readers & Split Text:**
   - In `KineticManifesto.tsx` and Hero entrance animations, preserve a single semantic `<h1>` / `<p>` accessible name (`aria-label` on parent + `aria-hidden="true"` on decorative split `<span>` tokens if split) so VoiceOver/NVDA never reads word-by-word fragments as separate elements.
3. **Keyboard Navigation & Focus Management:**
   - Global `:focus-visible` outline (`2px solid #DEDDD5`, `outline-offset: 3px`) on all buttons, links, and CV/Calculator inputs.
   - Add proper `role="dialog"`, `aria-modal="true"`, Escape key closing, and focus trap/return inside `MinecraftSpecModal.tsx` and Navbar mobile drawer.
   - Hero `Explore ↓` button and Mode Toggle (`Play X-Ray` / `Scroll Mode`) fully reachable via `Tab` and activated via `Enter` / `Space`.
4. **Reduced Motion (`prefers-reduced-motion: reduce`):**
   - Immediate bypass in `SmoothScroll.tsx` (native scroll), `AnimeIntroPreloader.tsx` (skip straight to Hero), `LandoRevealHero.tsx` (static Human/Machine split portrait, no tilt/trail), `CreatureFollower.tsx` (static/off), and all GSAP timelines (render final state immediately).
