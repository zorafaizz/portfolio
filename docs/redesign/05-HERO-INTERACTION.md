# 05 — Hero Interaction Restoration & Dual-Mode Mobile Architecture

---

## 1. Line-by-Line Forensic Comparison (`208b5aa` vs `c62cfb2`)

Audit of `git show 208b5aa:src/components/canvas/LandoRevealHero.tsx` against current `src/components/canvas/LandoRevealHero.tsx`:

| Aspect | Baseline `208b5aa` | Current `c62cfb2` | Technical Impact & Diagnosis |
| --- | --- | --- | --- |
| **CSS Touch Action** | `touch-none` (line 294) | `touch-pan-y` (line 323) | **Primary regression.** `touch-pan-y` tells the browser compositor to intercept vertical finger movement for native scrolling, killing smooth vertical/diagonal X-Ray exploration on mobile. |
| **Pointer / Touch Listeners** | `pointermove`, `pointerleave`, `touchmove` (`passive: true`) | Added `pointerdown` & `touchstart` (`passive: true`) | Good addition for initial tap feedback, **but** no `pointercancel`, no `touchcancel`, and no multi-touch guard (`e.touches.length > 1` pinch-zoom conflict). |
| **Brush Stroke Continuity** | Discrete single `addPoint(clientX, clientY, velocity)` per event | Same discrete `addPoint` | During fast swipes (especially on `60Hz` mobile touch sampling), points appear as separated circles instead of a continuous fluid stroke. Needs **linear/distance interpolation** every `10px`. |
| **Decay Constants** | `alpha *= 0.95`, `radius *= 0.99`, prune `alpha <= 0.01 \|\| radius <= 5` | Identical | Smooth ~1.3s fade-out at 60fps; **however**, framerate-dependent (`*= 0.95` decays twice as fast on `120Hz` ProMotion screens than `60Hz`!). Must convert to **delta-time (`dt`) normalized decay**. |
| **Idle Ambient Loop** | `ambientAngle += 0.04` for first `4000ms` | `3000ms` + `if (document.hidden) return;` | `document.hidden` guard is a solid improvement; keep idle sweep for `3000ms` so visitors immediately understand the X-Ray mechanic without touching yet. |
| **Canvas Scaling (DPR)** | `Math.min(window.devicePixelRatio \|\| 1, 1.5)` | Identical | Capping DPR at `1.5` protects mobile GPU fill-rate while remaining crisp. |
| **Mask Compositing** | `maskCanvas` radial white gradients → `globalCompositeOperation = "destination-in"` | Identical | Fast, reliable 2D canvas alpha masking; zero WebGL context overhead in Hero. |
| **Revealed Schematic Aesthetics** | `#0c1117` fill + neon `#10b981` grid + hardcoded terminal strings (`MEM_ADDR...`) | Identical inside canvas! | Visual clash: bright green grid & fake terminal text sit on top of `tp.png`. Replace with **Gunmetal `#26282D` / Titanium `#A6AFB9` / Crimson `#C72E36` futuristic visor cutaway + clean `HUMAN // MACHINE` datum**. |
| **3D Headline Tilt** | `perspective(900px) rotateX/Y` on `pointermove` | Identical + GSAP `yPercent` parallax on `heroInnerRef` | Keep subtle `<= 5deg` tilt on desktop pointer; disable on `(pointer: coarse)` so taps don't jitter headline. |

---

## 2. Restoration & Engineering Upgrades

1. **Delta-Time Normalized Decay (60Hz & 120Hz Parity):**
   - Replace `pt.alpha *= 0.95` with `const decay = Math.pow(0.95, dt * 60); pt.alpha *= decay; pt.radius *= Math.pow(0.99, dt * 60);` so 120Hz iPhones/Androids and 60Hz monitors feel identical.
2. **Distance-Interpolated Fluid Brush Stamping:**
   - Inside `addStrokeSegment(fromX, fromY, toX, toY, velocity)`:
     - Compute `dist = Math.hypot(toX - fromX, toY - fromY)`.
     - Stamp interpolated trail points every `Math.max(10, radius * 0.16)` pixels (capped at max 12 sub-steps per frame and max pool size `75` points) so fast finger/mouse whips paint seamless silk trails instead of beads.
3. **Multi-Touch & `pointercancel` Safety:**
   - Track `activeTouchIdRef` or ignore multi-touch (`if (e.touches.length > 1) return;`) so two-finger pinch-zoom never breaks state.
   - Listen to `pointercancel` and `touchcancel` to reset `pointerRef.current.active` cleanly.

---

## 3. Mobile Two-Mode Interaction Architecture (No Trapping)

Mobile users get **both** free tactile X-Ray play AND effortless page navigation:

```
┌───────────────────────────────────────────────┐
│  Top Navbar (touch-pan-y / tap links)         │
├───────────────────────────────────────────────┤
│                                               │
│   PLAYGROUND CANVAS ZONE (Hero Stage)         │
│   • Default: touch-none (Playground Mode)     │
│   • Finger draws fluid X-Ray visor reveal     │
│   • Multi-touch (>1 finger) passes through    │
│   • Can toggle to Exploration Mode anytime    │
│                                               │
├───────────────────────────────────────────────┤
│  DEDICATED BOTTOM DOCK (min-height: 64px)     │
│  • touch-pan-y (always scrolls page if pulled)│
│  • [ Mode: Play / Scroll ] toggle button      │
│  • [ Explore ↓ ] primary CTA (48px target)    │
└───────────────────────────────────────────────┘
```

### Interaction Contract
1. **Playground Mode (Default on Mobile Hero Canvas):**
   - Canvas area (`stageRef`) has `touch-action: none` (`touch-none`). Swiping in any direction paints the X-Ray smoothly without vertical scroll jitter—restoring the exact feel of `208b5aa`.
2. **Exploration Mode (Instant Toggle or Bottom Gesture Zone):**
   - Tapping the mode pill (`Play X-Ray` ↔ `Scroll Mode`) switches `stageRef` to `touch-action: pan-y` so the user can scroll freely from anywhere on the hero.
   - Even while in Playground Mode, **two always-available exits** guarantee the user is NEVER trapped:
     1. **Primary `Explore ↓` button** (`min-h-[48px]`, keyboard focusable, triggers Lenis/smooth scroll to `#manifesto`).
     2. **Dedicated Bottom Gesture Strip** (`min-h-[64px]`, `touch-pan-y`) below/over the dock where dragging vertically always scrolls the page down.
3. **Desktop Behavior (`(pointer: fine)`):**
   - Mouse pointer paints X-Ray smoothly on hover (`pointermove`) with zero click needed; mouse wheel & trackpad always scroll naturally (`touch-action: auto`).
4. **Keyboard & Reduced Motion:**
   - `Tab` reaches Mode Toggle and `Explore ↓`; `ArrowDown` / `PageDown` / `Space` scroll naturally at all times.
   - Under `prefers-reduced-motion: reduce`: fluid trail animation and 3D tilt are bypassed; a clean static dual-layer Human/Machine composition is shown immediately.
