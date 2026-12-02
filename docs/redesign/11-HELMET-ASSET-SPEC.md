# Futuristic Helmet Overlay Asset Specification

## Status
- **Image generation**: Not fabricated. Untouched original portrait `public/tp.png` (`1086x1448`, RGBA) and `public/bg.jpg` are preserved verbatim.
- **Current Preview Treatment**: An optical vector wireframe + Chiaroscuro X-ray schematic (`LandoRevealHero.tsx` & `/review/helmet-registration`) aligned to verified silhouette coordinates until a final bespoke 3D/painted helmet PNG/WebP overlay is produced or supplied.

## Measured Base Portrait Registration (`public/tp.png`)
Measured directly from non-transparent alpha channel (`alpha > 16`):
- **Master Canvas**: `1086 x 1448 px` (3:4 portrait aspect ratio), transparent RGBA background.
- **Full Silhouette Bounding Box**: `x = 0..1080`, `y = 125..1447` (`w = 1081`, `h = 1323`).
- **Head Crown Apex**: `y = 125 px` (`8.6%`).
- **Hairline / Forehead Transition**: `y = 375..425 px` (`25.9%..29.4%`).
- **Widest Temple / Ear Span**: `y = 350 px` (`24.2%`), `x = 296..776 px` (`w = 481 px`), center `cx = 536 px` (`49.4%`).
- **Eye / Brow Ridge Horizontal Axis**: `y = 450..475 px` (`31.1%..32.8%`), optical visor anchor `y = 460 px`.
- **Nose Bridge / Cheekbone Plane**: `y = 525..550 px` (`36.3%..38.0%`).
- **Chin / Jawline Taper**: `y = 650 px` (`44.9%`, `x = 399..676 px`).
- **Neck Pinch**: `y = 700 px` (`48.3%`, `x = 401..645 px`).
- **Shirt Collar Peak (Lower Clearance Ceiling)**: `y = 760 px` (`52.5%`).

## Production Asset Requirements (For External 3D / Concept Pipeline)
1. **Canvas & Export**:
   - Export at `1086 x 1448 px` (minimum `1x`) and `2172 x 2896 px` (`2x` master), PNG RGBA (lossless) + WebP (quality 90, lossless alpha).
   - **Zero pixel scaling, cropping, or face transformation** relative to `public/tp.png`. Load `tp.png` as the bottom reference layer locked at `(0, 0)`.
2. **Perspective & Head Alignment**:
   - Orthographic-near-telephoto frontal camera (`~85mm` equivalent, zero wide-angle distortion) matching straight-on head tilt (`< 1°` yaw/roll).
   - Shell envelope must maintain `10%–14%` clearance outside ear/temple extremes (`x ~ 240..830`, crown up to `y ~ 55 px`) and taper cleanly onto the lower jaw/neck (`y = 675..755 px`) without clipping the white collar shoulders (`y >= 760 px`).
3. **Material, Palette & Lighting Direction**:
   - Primary finish: Satin anodized **Gunmetal `#26282D`** & brushed dark **Titanium `#A6AFB9`** seams to harmonize with Graphite `#101114` Chiaroscuro studio backdrop.
   - Visor slit / optic channel: Smoked polycarbonate dark amber-charcoal glass with a razor-thin recessed **Crimson `#C72E36` / `#E04D55`** sensor glint aligned strictly along `y = 460 px`. Avoid bright cyber-neon flood glow.
   - Lighting: Diffused top-front Chiaroscuro key light matching the skin luminance falloff on `tp.png` (`top-center -> soft cheek rim`).
4. **Registration Verification**:
   - Drop exported `helmet-overlay.png` into `/review/helmet-registration` and test `0% -> 100%` wipe against `/tp.png` to confirm zero ear/hair bleed outside the helmet shell.
