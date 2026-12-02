# 10 — Visual & Technical Acceptance Criteria

No implementation branch may be merged to `main` until **every gate below passes with recorded evidence** (screenshots + metrics, never HTTP status or `curl` alone).

---

## 1. Multi-Viewport Layout & Typography Gates (`8` Mandatory Widths)

Test via Playwright across **`320×640`, `360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`**:
- [ ] `document.documentElement.scrollWidth <= window.innerWidth` (`overflowX === false`) on all 8 viewports, including during GSAP pinned/scrubbed intermediate states.
- [ ] Hero title, positioning copy, portrait stage, and `Explore ↓` CTA never collide or overlap the subject's face on any viewport.
- [ ] Display `line-height >= 1.04` and body `line-height >= 1.55` everywhere (no squashed lines).
- [ ] Zero console errors, zero uncaught page errors, zero failed local asset/font requests (`status >= 400`).

---

## 2. Hero Touch & Dual-Mode Interaction Gates

- [ ] **Playground Mode (Default Mobile):** Dragging vertically and diagonally across the Hero canvas paints a continuous, interpolated X-Ray trail (`canvas` pixels update) while `window.scrollY` stays `0` (canvas does not get hijacked by accidental page scroll).
- [ ] **Exploration Escape:** Clicking/tapping `Explore ↓` scrolls smoothly to `#manifesto` (`window.scrollY > 300`); toggling Mode Switcher to `Scroll Mode` switches canvas `touch-action` to `pan-y`; dragging inside the bottom gesture dock scrolls the page cleanly.
- [ ] **Pointer Resilience:** Multi-touch (`touches.length > 1`), `pointercancel`, and `orientationchange` reset stroke state cleanly without freezing or leaving stuck strokes.
- [ ] **Desktop Natural Flow:** Mouse hover paints X-Ray immediately; mouse wheel / trackpad scrolls page immediately from anywhere on the Hero.

---

## 3. Motion, Canvas Performance & Memory Gates

- [ ] **Intermediate State Screenshots Captured:** Intro Preloader mid-flight (~1.0s), Hero initial load, Hero active X-Ray trail mid-stroke, Manifesto mid-scrub, Tech Arsenal visible, Core Systems mid-scroll, Financial Terminal calculator active, Minecraft Spec Modal open, Timeline mid-scroll, CV (`ats` / `silicon` / `tkj`), and Footer.
- [ ] **60fps Frame Budget:** Hero X-Ray canvas and IK Creature loop maintain `<= 16.6ms` frame interval on desktop (`<= 33ms` floor under CPU/mobile throttle) and **pause completely** when `document.hidden === true` or `mode === "off"`.
- [ ] **Memory Stability:** Repeatedly opening/closing `MinecraftSpecModal`, replaying intro, and scrolling full page 3× shows zero unbounded Three.js WebGL context leaks (`canvas` count stable) or detached DOM growth in `performance.memory`.
- [ ] **Reduced Motion:** With `emulateMedia({ reducedMotion: "reduce" })`, Intro Preloader is skipped, Lenis smooth scroll is bypassed, Hero renders complete static composition immediately, and all text is `opacity: 1`.

---

## 4. Accessibility & Core Web Vitals Gates

- [ ] All text/background pairs pass WCAG 2.1 AA (`>= 4.5:1` body, `>= 3.0:1` large display/UI).
- [ ] All interactive controls on mobile meet `>= 44×44px` (`Explore ↓ >= 48px`).
- [ ] Keyboard-only traversal (`Tab` / `Shift+Tab` / `Enter` / `Escape`) reaches Navbar, Mode Toggle, `Explore ↓`, `MinecraftSpecModal` (focus trapped while open), `FinancialTerminal`, and `InteractiveCVSection` with visible `:focus-visible` indicator.
- [ ] Optimized portrait LCP `< 2.5s` (measured in Lighthouse / Performance API), CLS `< 0.05`.

---

## 5. Physical Hardware Sign-Off (`Mandatory Separation`)

*Playwright simulation never substitutes for real hardware.* Before production merge, the following physical checks must be verified and updated from `Pending Physical Device Test` to `Verified`:
- [ ] **iOS Safari (Physical iPhone):** `Pending Physical Device Test` — verify `100svh` URL bar stability, 120Hz touch painting smoothness, `destination-in` compositing FPS, and `Explore ↓` scroll exit.
- [ ] **Android Chrome (Physical Android):** `Pending Physical Device Test` — verify `touch-none` Playground vs bottom dock scroll escape, thermal behavior across 5 Three.js icons + IK creature, and font rendering.
