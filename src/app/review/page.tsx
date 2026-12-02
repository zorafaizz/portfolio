import Link from "next/link";

export const metadata = {
  title: "Visual Review Hub // Sultan Faiz Portfolio Redesign",
  description:
    "Isolated interactive preview hub for Direction A, B, C, Typography Specimen, Refined Hybrid prototype, and Helmet Registration Guide.",
};

const REVIEW_LINKS = [
  {
    code: "00",
    title: "Refined Hybrid (Provisional Hero + Full Flow)",
    href: "/",
    tag: "LIVE INTERACTIVE APP",
    summary:
      "Direction C Chiaroscuro Stage hero with restored 208b5aa touch-none Playground Mode, delta-time 60Hz/120Hz X-Ray brush, Direction A Bone Manifesto & Timeline, consolidated single-WebGL Arsenal, and tight vertical pacing.",
  },
  {
    code: "01",
    title: "Helmet Overlay Registration Calibrator",
    href: "/review/helmet-registration",
    tag: "PRE-ASSET ALIGNMENT TOOL",
    summary:
      "Interactive landmark calibrator over untouched /tp.png (1086x1448). Inspect cranial crown, temple width, eye-line visor axis, and jawline registration before producing final helmet PNG/WebP assets.",
  },
  {
    code: "A",
    title: "Direction A — Chassis Monolith",
    href: "/review-static/direction-a-monolith.html",
    tag: "STATIC CONCEPT PROTOTYPE",
    summary:
      "Editorial manifesto foundation: warm Bone #DEDDD5 contrast plates, precision hairline rules, and structural typographic discipline.",
  },
  {
    code: "B",
    title: "Direction B — Optical Aperture",
    href: "/review-static/direction-b-aperture.html",
    tag: "STATIC CONCEPT PROTOTYPE",
    summary:
      "Optical aperture iris and calibrated crosshairs inspiring HUMAN <-> MACHINE world transitions without generic neon glow.",
  },
  {
    code: "C",
    title: "Direction C — Kinetic Chiaroscuro Stage",
    href: "/review-static/direction-c-kinetic-stage.html",
    tag: "STATIC CONCEPT PROTOTYPE",
    summary:
      "Hero visual foundation: unclipped centered portrait spotlit on Graphite #101114 with unobstructed face clearance and flanking copy.",
  },
  {
    code: "T",
    title: "Typography Specimen — Satoshi + JetBrains Mono",
    href: "/review-static/typography-specimen.html",
    tag: "TYPE SPECIMEN",
    summary:
      "Side-by-side optical balance check with real Indonesian copy across display, body, and tabular monospace metrics.",
  },
];

export default function ReviewHubPage() {
  return (
    <main className="min-h-screen bg-[#101114] text-[#DEDDD5] px-5 sm:px-8 py-16 max-w-6xl mx-auto">
      <div className="border-b border-[rgba(166,175,185,0.2)] pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E04D55] block mb-2">
            ISOLATED PREVIEW ENVIRONMENT // REDUNDANCY SAFE
          </span>
          <h1 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#DEDDD5]">
            HUMAN / MACHINE Visual Review Hub
          </h1>
          <p className="text-[#A6AFB9] text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Environment terpisah buat ngetes langsung interaksi Hero touch Playground Mode, scroll rhythm,
            tipografi Satoshi, kontras Graphite/Bone/Crimson, serta perbandingan Direction A, B, dan C di HP maupun desktop.
          </p>
        </div>
        <Link
          href="/"
          className="min-h-[44px] px-5 py-2.5 bg-[#DEDDD5] text-[#101114] hover:bg-[#C72E36] hover:text-[#DEDDD5] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center shrink-0 transition-colors"
        >
          Open Refined Hybrid →
        </Link>
      </div>

      {/* Palette Swatches Verified Contrast */}
      <section className="mb-12">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6AFB9] mb-4">
          COLOR ARCHITECTURE & WCAG CONTRAST BASELINE
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-[11px]">
          <div className="p-3.5 bg-[#101114] border border-[rgba(166,175,185,0.25)]">
            <div className="h-7 bg-[#101114] border border-[rgba(166,175,185,0.2)] mb-2" />
            <div className="text-[#DEDDD5] font-bold">Graphite</div>
            <div className="text-[#A6AFB9]">#101114</div>
          </div>
          <div className="p-3.5 bg-[#26282D] border border-[rgba(166,175,185,0.25)]">
            <div className="h-7 bg-[#26282D] border border-[rgba(166,175,185,0.2)] mb-2" />
            <div className="text-[#DEDDD5] font-bold">Gunmetal</div>
            <div className="text-[#A6AFB9]">#26282D</div>
          </div>
          <div className="p-3.5 bg-[#DEDDD5] text-[#101114]">
            <div className="h-7 bg-[#DEDDD5] border border-[#101114]/20 mb-2" />
            <div className="font-bold">Bone</div>
            <div className="text-[#26282D]">#DEDDD5</div>
          </div>
          <div className="p-3.5 bg-[#16181D] border border-[#C72E36]">
            <div className="h-7 bg-[#C72E36] mb-2" />
            <div className="text-[#DEDDD5] font-bold">Crimson</div>
            <div className="text-[#E04D55]">#C72E36 / #E04D55</div>
          </div>
          <div className="p-3.5 bg-[#16181D] border border-[#A6AFB9]/40">
            <div className="h-7 bg-[#A6AFB9] mb-2" />
            <div className="text-[#DEDDD5] font-bold">Titanium</div>
            <div className="text-[#A6AFB9]">#A6AFB9 (8.5:1)</div>
          </div>
        </div>
      </section>

      {/* Review Targets Grid */}
      <section className="divide-y divide-[rgba(166,175,185,0.16)] border-y border-[rgba(166,175,185,0.16)]">
        {REVIEW_LINKS.map((item) => (
          <a
            key={item.code}
            href={item.href}
            className="group block py-6 px-3 sm:px-5 hover:bg-[#16181D] transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#E04D55] tabular-mono w-6">
                  [{item.code}]
                </span>
                <h3 className="font-sans text-xl font-bold text-[#DEDDD5] group-hover:text-[#E04D55] transition-colors">
                  {item.title}
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6AFB9]">
                {item.tag} ↗
              </span>
            </div>
            <p className="text-sm text-[#A6AFB9] pl-9 max-w-3xl leading-relaxed">
              {item.summary}
            </p>
          </a>
        ))}
      </section>
    </main>
  );
}
