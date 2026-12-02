# 04 — Layout & Composition Architecture

---

## 1. Anti-AI-Slop Structural Laws

To permanently break away from SaaS/template design:
1. **Ban Uniform Section Headers:** No repeating `01 // EYEBROW` + `Title` + `1-line description` header block across 5 consecutive sections. Each section enters through a distinct spatial transition and uses a composition dictated by its content.
2. **Ban Card Soup & Nested Borders:** Never wrap a card inside a bordered container inside a bordered section (`rounded-xl border` + `bg-zinc-950/40` + `border-white/[0.04]` chips). Use open negative space, single typographic anchors, and architectural rules (`1px` Titanium `0.16` alpha) only where separating data rows.
3. **Ban Decorative Badges & Blinking Dots:** Zero `animate-pulse` status dots, zero `ONLINE` / `SYS_READY` cosplay pills, zero rounded-pill tag clouds.
4. **Surface Alternation & Pacing:** Alternate **Graphite (`#101114`)** and **Bone (`#DEDDD5`)** worlds across the page narrative so scroll feels like turning chapters in a physical exhibition, cutting total vertical length from `24,469px` down to a tight, potent **`~9,000–11,500px`** on desktop.

---

## 2. Section-by-Section Compositional Blueprint

### Section 0 — Navigation (`Navbar.tsx`)
- **Role:** Quiet utility perimeter, never a floating SaaS pill bar.
- **Desktop (`>= 768px`):** Transparent top gradient bar (`h-16`) with `<BrandMark />` + `"Sultan Faiz"` on left; 4–5 calm links (`Manifesto`, `Arsenal`, `Systems`, `CV`) centered; right utility cluster (`Dragon / Spider / Off`, Language switcher `ID`, Replay Intro glyph).
- **Mobile (`< 768px`):** Compact top bar (`BrandMark` + `ID` + Menu toggle); creature toggle accessible inside clean slide-down drawer.

### Section 1 — Hero Stage (`LandoRevealHero.tsx`)
- **Target Composition (Direction C Chiaroscuro Stage or Direction A Chassis Monolith, pending user sign-off):**
  - Full `100svh` viewport with zero clutter.
  - Portrait (`tp.png`) never overlapped by multi-line display text.
  - Clear visual hierarchy: Role kicker (`Systems & Network Builder`) → Name (`Sultan Faiz Ar Rasyid` in `Satoshi`, natural case) → 1-sentence positioning → Bottom tactile dock (`Explore ↓` button + Playground/Scroll mode indicator).

### Section 2 — Human Manifesto Spread (`KineticManifesto.tsx`, Bone `#DEDDD5` Surface)
- **Why Bone Here:** Immediately breaks dark monotony after the Hero and shifts into the **HUMAN** chapter.
- **Composition:** Asymmetric 3:9 editorial spread on desktop (`01 / HUMAN` index sticky/anchored left; 3 crisp `gw` paragraphs right with Crimson `#A32027` key technical emphasis). Compact GSAP pin (`end: "+=75%"` instead of `+=130%`) or smooth scroll-scrub reveal without forcing excessive scroll distance.

### Section 3 — 3D Tech Arsenal (`TechArsenalSection.tsx` + `Icon3DCard.tsx`, Graphite `#101114`)
- **Problem Solved:** Previous 3-column grid of 5 `rounded-lg` cards + 1 dashed filler card felt like a pricing table.
- **New Composition:** Asymmetric **featured row + open horizontal showcase** (or interactive split selector where clicking/hovering any of the 5 runtimes — `JavaScript`, `Node.js`, `Rust`, `Java`, `Python` — enlarges its real-time Three.js 3D sculpture on a dedicated Gunmetal turntable stage alongside its metrics & `tabular-nums` benchmarks, OR 2-column spacious open exhibits with large `140×140` WebGL canvases and zero card borders).

### Section 4 — Core Production Systems (`StickyDomains.tsx`, Gunmetal/Graphite Split)
- **Why Sticky Split Works Here:** 4 deep technical domains (`Minecraft 20.0 TPS`, `AI LLM Router`, `TKJ WireGuard & DoH`, `Quant SMC Telemetry`) genuinely benefit from persistent left topology context while reading details on the right.
- **Improvements:** Remove 3-layer nested boxes (`bg-[#0c0c0e]` → `bg-[#0e0e11]` → `bg-[#111113]`); let the left sticky column show the active domain's sculptural numeral (`01`–`04` in `Satoshi`), clean topology list, and a single crisp **Crimson Deep `#A32027`** CTA button for `MinecraftSpecModal`; render `FinancialTerminal` cleanly inside Domain 04 with matched Graphite/Bone/Crimson tokens.

### Section 5 — Engineering Timeline (`EngineeringTimeline.tsx`, Bone `#DEDDD5` or Warm Surface Shift)
- **Composition:** Sleek vertical Crimson/Graphite progress rail paired with crisp chronological rows (`2022` → `2026`), large solid years (no hollow outline strokes), concise 1-line summary + 2–3 key deliverables, and inline stack tags (slash-separated text, no pill boxes).

### Section 6 — Interactive CV & Closing Spec (`InteractiveCVSection.tsx` + `Footer.tsx`, Graphite `#101114`)
- **CV Section:** Keep all 3 printable templates (`ATS Clean`, `Silicon Dark`, `TKJ Spec-Sheet`) and A4 `@media print` CSS intact; update controls to crisp rectangular Bone/Crimson toggles (`>= 44px` touch target).
- **Footer:** Compact collapsible or clean 4-column tabular Spec Sheet (`JSON Copy` button) + understated signature closing band (`Sultan Faiz Ar Rasyid`, GitHub, Email, Jakarta UTC+7) without bloated `12vw` wordmark spam.

---

## 3. Breakpoint Architecture (`320px` to `1920px`)

| Breakpoint | Grid / Container Rule | Hero & Section Padding |
| --- | --- | --- |
| `320px`–`430px` (Mobile) | Single column stack; `max-w-full`, explicit `16px–20px` side padding | `px-4 sm:px-5`, zero horizontal scroll (`scrollWidth === innerWidth`) |
| `768px` (Tablet) | 2-column transitional grid; sticky left column disabled or compact | `px-8`, comfortable `16px` body with `62ch` max measure |
| `1024px`–`1440px` (Desktop) | 12-column asymmetric architectural grid (`max-w-[1380px]`) | `px-12`, generous vertical negative space (`py-24`–`py-32`) |
| `1920px` (Ultrawide) | Content anchored cleanly inside `max-w-[1440px]` while background surfaces (`Graphite`/`Bone`) bleed full `100vw` | Never stretches prose beyond `68ch` |
