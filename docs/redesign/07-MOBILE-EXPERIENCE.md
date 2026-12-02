# 07 — Mobile Experience & Touch Architecture

---

## 1. Target Mobile & Tablet Viewport Matrix

| Width | Device Class | Layout & Spatial Rules |
| --- | --- | --- |
| `320px` (`320×640`) | Small Android / iPhone SE (1st gen) | Minimum `16px` horizontal padding (`px-4`), hero title `34px–38px`, zero text truncation on nav controls (`FAIZ`, `ID`, Menu), zero `overflow-x`. |
| `360px` (`360×800`) | Common Indonesian Android (Redmi / Samsung A-series) | Portrait stage + headline + Explore dock must all fit comfortably inside `100svh` without clipping the `Explore ↓` CTA. |
| `390px` (`390×844`) | iPhone 13/14/15/16 | Generous breathing room around portrait; `48px` minimum hit targets for Mode Toggle, Explore CTA, and CV controls. |
| `430px` (`430×932`) | iPhone Pro Max / Large Android | Scales fluidly without over-stretching line measure (`max-w-[38ch]` on hero description). |
| `768px` (`768×1024`) | iPad / Tablet Portrait | Transitions cleanly into 2-column content layouts; disable awkward narrow sticky sidebars until `1024px+`. |

---

## 2. Mobile Ergonomics & Touch Controls

1. **Dual-Mode Hero Touch Control (See `05-HERO-INTERACTION.md`):**
   - **Playground Mode (Default):** Portrait/X-Ray canvas locks touch (`touch-none`), allowing circular, diagonal, and vertical finger wipes to paint fluid reveals cleanly.
   - **Exploration Mode:** Mode pill toggles canvas to `touch-pan-y`; plus a fixed bottom `Explore ↓` button (`min-h-[48px]`) and bottom `64px` scroll-escape strip (`touch-pan-y`) ensure zero scroll trapping.
2. **Minimum Touch Targets (`>= 44×44px`, primary CTAs `>= 48px`):**
   - Audit and upgrade small mobile buttons found in current code (`Navbar` `px-2.5 py-1.5`, `StickyDomains` `w-7 h-7` index buttons, `InteractiveCVSection` template buttons) so touch targets meet or exceed `44×44px` on coarse pointers.
3. **Safe Area & Dynamic Viewport Stability:**
   - Use `min-h-[100svh]` (Small Viewport Height) for the Hero first frame so Chrome/Safari URL bars appearing/hiding never push the bottom `Explore ↓` dock off-screen.
   - Pad bottom fixed/docked elements with `pb-[max(1rem,env(safe-area-inset-bottom))]` for iPhone Home Indicator clearance.
4. **Input & Touch Resilience:**
   - **Multi-touch:** If `e.touches.length > 1`, ignore brush painting so pinch-zoom gestures never draw erratic streaks across the screen.
   - **`pointercancel` / `touchcancel` / `orientationchange`:** Reset active stroke state, debounce canvas `resize()` via `requestAnimationFrame`, and call `ScrollTrigger.refresh()` after orientation changes.
5. **Thermal & GPU Budget on Mobile:**
   - Cap DPR at `1.5` (`Math.min(window.devicePixelRatio || 1, 1.5)`) on Hero 2D canvas and Three.js canvases.
   - Pause `Icon3DCard` WebGL rendering when offscreen (`IntersectionObserver`) and pause all RAF loops when `document.hidden === true`.
   - On mobile, if the user explicitly enables `DRAGON` or `SPIDER` from the menu drawer, allow it intentionally (instead of silently locking them out), while keeping it `off` by default on coarse pointers to save battery and keep touch painting clean.

---

## 3. Simulation vs. Real Physical Device Verification Policy

- **What Playwright Browser Emulation Verifies:** Layout overflow (`scrollWidth <= innerWidth`), responsive typography wrapping, CSS `touch-action` rules, synthetic touch coordinate painting (`page.touchscreen`), `Explore ↓` scroll transitions, orientation resize (`390×844` ↔ `844×390`), reduced motion media queries, and JS console/heap health.
- **What Playwright CANNOT Guarantee:** Actual iOS Safari `100svh` rubber-band bounce physics, iOS WebKit canvas `destination-in` composite latency, hardware 120Hz ProMotion touch-sampling jitter, Android Chrome address-bar collapse timing, or real thermal throttling over 60+ seconds of 3D WebGL play.
- **Strict Reporting Rule:** No document or final handoff may claim *"mobile is 100% verified/perfect"* based on Playwright alone. All physical iOS Safari & Android Chrome checks must be listed explicitly as **`Pending Physical Device Test`** until tested by the user on real hardware.
