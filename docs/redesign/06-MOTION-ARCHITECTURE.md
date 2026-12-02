# 06 — Motion Architecture & Audit

---

## 1. Complete Animation Inventory & Classification

Every motion system in the codebase has been audited and classified by architectural purpose:

| Component / Effect | Classification | Current Behavior | Verdict & Action |
| --- | --- | --- | --- |
| `AnimeIntroPreloader.tsx` (4,800-pt 3D Dragon + shutters) | **Identity** | Plays ~2.3s on first session (`sessionStorage` gated); purple/green particles. | **Keep & Harmonize:** Retint particles to Bone (`#DEDDD5`), Titanium (`#A6AFB9`), Crimson (`#C72E36`); match `Satoshi` typography. |
| `CreatureFollower.tsx` (IK Dragon & Spider) | **Identity + Interaction Feedback** | 45-seg Dragon + 8-leg IK Spider follow pointer (`requestAnimationFrame`). | **Keep & Harmonize:** Preserve kinematics 100%; replace `#10b981`/`#f59e0b` strokes with Bone/Titanium/Crimson; allow explicit mobile toggle. |
| `LandoRevealHero.tsx` (Fluid X-Ray Mask + Tilt) | **Identity + Interaction Feedback** | Radial trail mask + `7.5deg` headline tilt + GSAP entrance/parallax. | **Restore `208b5aa` & Upgrade:** Smooth interpolated trail, delta-time decay, calm `<= 4deg` tilt (desktop only), clean GSAP entrance. |
| `SmoothScroll.tsx` (`Lenis` + `gsap.ticker`) | **Navigation** | Sole smooth-scroll engine (`duration: 1.2`, `lagSmoothing(0)`). | **Keep:** Add `prefers-reduced-motion: reduce` early return so reduced-motion users get native instant scroll. |
| `KineticManifesto.tsx` (Word-by-word scrub) | **Storytelling** | Pinned `+=130%` scrub rotating each word `rotateX(-38deg)`. | **Simplify:** Shorten pin (`+=75%`) and scrub opacity/color (`rgba(16,17,20,0.2)` → `#101114` / `#A32027` on Bone) without dizzying `rotateX` tilt on every word. |
| `KineticChapterDivider.tsx` (5 disparate pinned screens) | **Decorative (Bloated)** | 5 full `100dvh` screens with 5 unrelated animations (`bounce`/glide/zoom/shear/blur), adding ~8,000px empty scroll. | **Remove:** Replace with natural alternating Graphite ↔ Bone world transitions and one restrained scroll-linked header/parallax grammar. |
| `VelocityMarquee.tsx` | **Decorative / Pacing** | Continuous RAF loop calculating `scrollWidth/2` + velocity skew. | **Simplify or Optional:** Keep only as a sleek, restrained horizontal transition seam (`py-4`) if needed, OR remove to let negative space breathe. |
| `Icon3DCard.tsx` (Three.js 3D tech spin + tilt) | **Identity + Interaction Feedback** | Turntable 3D extruded logos + `IntersectionObserver` pause + CSS card tilt. | **Keep:** Ensure all Three.js geometries/materials/renderers dispose cleanly and stay paused when offscreen. |
| `TechArsenalSection.tsx` (Card stagger) | **Navigation / Storytelling** | ScrollTrigger `y: 32 -> 0` stagger on grid tiles. | **Keep (Restrained):** Clean single fade-slide entrance (`y: 20 -> 0`, `0.6s power3.out`, `once: true`). |
| `EngineeringTimeline.tsx` (Vertical rail scrub) | **Storytelling** | Scroll-scrubbed vertical line + per-row scrub fade/slide. | **Simplify:** Keep crisp vertical Crimson/Titanium datum rail scrub; remove heavy per-row scrub lag (`once: true` reveal instead). |
| `InteractiveCVSection.tsx` (3D sheet rotateX) | **Decorative** | Scrubbed `rotateX(25deg -> 0)` on the entire A4 resume container. | **Remove `rotateX`:** Tilting readable A4 text in 3D makes scanning awkward; replace with clean subtle `y: 24 -> 0` entrance. |
| `Footer.tsx` (Wordmark scrub) | **Decorative** | `yPercent: 25 -> 0` giant wordmark scrub. | **Simplify:** Clean closing band reveal without giant SaaS footer wordmark. |
| `ScrambleText.tsx` | **Decorative** | Random character scramble on mount/hover (`requestAnimationFrame`). | **Restrict:** Use solely on interactive micro-hover telemetry coordinates, never on primary titles or readable copy. |

---

## 2. Unified Motion Grammar & Tokens

- **One Smooth-Scroll Engine:** `Lenis` (`lerp: 0.085`, `smoothWheel: true`) bridged exclusively to `gsap.ticker` with `ScrollTrigger.update`. Never install Locomotive Scroll.
- **Easing Language:**
  - *Entrances:* `power3.out` (`cubic-bezier(0.22, 1, 0.36, 1)`), `0.65s–0.85s` — crisp, machined deceleration with zero `bounce` or `elastic` overshoot.
  - *Scrubbed Depth:* `ease: "none"` with `scrub: 0.6`–`0.8` for direct tactile coupling to the user's thumb/wheel.
- **Compositor-Only Rule:** All scroll and hover animations mutate `transform` and `opacity` (plus `clipPath` where masked) exclusively — **never** `filter: blur()`, `width`, `height`, `top`, `left`, or `letter-spacing`.
- **Single Reduced-Motion Contract:** When `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is true, `SmoothScroll`, `AnimeIntroPreloader`, `CreatureFollower`, `LandoRevealHero` trail/tilt, and all `ScrollTrigger` timelines immediately bypass animation and render final legible states.
