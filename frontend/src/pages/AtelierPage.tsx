import { useMemo, useState } from "react";
import JewelleryArtwork from "../components/jewellery/JewelleryArtwork";
import { useStore } from "../hooks/useStore";
import type { MetalFinish } from "../types/jewellery";
import { formatINR } from "../utils/currency";

const CRAFT_CHAPTERS = [
  {
    roman: "I",
    title: "Gouache Sketch & Wax Carving",
    duration: "12 Hours",
    summary:
      "Every Aurelle creation begins on ivory gouache paper before master carvers sculpt micro-millimetre wax reliefs balanced for finger and collarbone ergonomics.",
    detail:
      "Our signature filigree gallery and comfort-fit inner arcs are shaped by hand so even 6-carat bridal collars rest featherlight.",
  },
  {
    roman: "II",
    title: "Ethical Gemstone Curation",
    duration: "Strict 2% Selection",
    summary:
      "Our gemologists inspect parcels under north-facing daylight — rejecting 98% of stones — to select vivid Ceylon sapphires, blush morganites, and F-VS1 diamonds.",
    detail:
      "Each centerpiece carries independent GIA or IGI grading dossiers alongside traceable origin guarantees.",
  },
  {
    roman: "III",
    title: "Microscope Pavé Stone-Setting",
    duration: "18 Hours",
    summary:
      "Under 40× stereo magnification, artisans hand-raise miniature gold beads to lock pavé halos and French-cut eternity bands with zero visible metal gap.",
    detail:
      "Double-gallery prongs protect delicate gemstone girdles while maximizing light dispersion from every facet.",
  },
  {
    roman: "IV",
    title: "BIS 916/750 Hallmark & Mirror Polish",
    duration: "Lifetime Warranty",
    summary:
      "Before entering our velvet trunks, every piece receives laser BIS hallmarking, ultrasonic purification, and multi-wheel rouge buffing for liquid-gold luster.",
    detail:
      "Complimentary annual prong inspections and ultrasonic spa care are included for life across all Aurelle salons.",
  },
];

const METAL_SHOWCASE: {
  metal: MetalFinish;
  hallmark: string;
  purity: string;
  swatch: string;
  toneNote: string;
  bestFor: string;
  artwork: "celestial-bangle" | "solitaire-ring" | "pearl-necklace" | "eternity-band";
  gemTone: "diamond" | "pink" | "pearl" | "blue";
}[] = [
  {
    metal: "22K Heritage Gold",
    hallmark: "BIS 916",
    purity: "91.6% Pure Gold",
    swatch: "linear-gradient(135deg, #ffe993, #d4a223, #8c6109)",
    toneNote: "Rich, regal saffron-gold glow steeped in centuries of royal Indian craftsmanship.",
    bestFor: "Polki bridal parures, heirloom kadas & traditional keepsakes.",
    artwork: "celestial-bangle",
    gemTone: "diamond",
  },
  {
    metal: "18K Yellow Gold",
    hallmark: "BIS 750",
    purity: "75% Pure Gold Alloy",
    swatch: "linear-gradient(135deg, #fdf0b8, #d9b043, #9e7315)",
    toneNote: "Luminous sunlit champagne warmth balancing strength for prong-set diamonds.",
    bestFor: "Akoya pearl necklaces, tennis bracelets & everyday statement hoops.",
    artwork: "pearl-necklace",
    gemTone: "pearl",
  },
  {
    metal: "18K Rose Gold",
    hallmark: "BIS 750",
    purity: "75% Gold + Copper Blush",
    swatch: "linear-gradient(135deg, #fce0d2, #e09f87, #b66b52)",
    toneNote: "Romantic warm blush tint that flatters pink morganite, tourmaline & amethyst.",
    bestFor: "Cathedral solitaires, rose-quartz collars & delicate pendants.",
    artwork: "solitaire-ring",
    gemTone: "pink",
  },
  {
    metal: "Platinum",
    hallmark: "PT 950",
    purity: "95% Pure Platinum",
    swatch: "linear-gradient(135deg, #f8fafc, #cbd5e1, #78859b)",
    toneNote: "Naturally bright silvery-white, hypoallergenic, and remarkably dense.",
    bestFor: "Eternity bands, Ceylon blue sapphires & crisp E-VVS2 diamonds.",
    artwork: "eternity-band",
    gemTone: "blue",
  },
];

const GEMSTONES = [
  {
    name: "Pink Morganite & Tourmaline",
    origin: "Brazil & Madagascar",
    hardness: "7.5 – 8 Mohs",
    color: "#f472b6",
    note: "Prized for warm peach-rose brilliance that pairs effortlessly with 18K rose gold.",
  },
  {
    name: "Ceylon Blue Sapphire",
    origin: "Ratnapura, Sri Lanka",
    hardness: "9 Mohs",
    color: "#3b82f6",
    note: "Velvety cornflower-to-royal blue saturation renowned for vivid candlelight fire.",
  },
  {
    name: "Akoya & South Sea Pearls",
    origin: "Japan & Australian Seas",
    hardness: "Organic Nacre",
    color: "#f5ebe0",
    note: "Mirror-like orient with subtle rose overtones, hand-knotted on pure silk thread.",
  },
  {
    name: "F-VS1 & Uncut Polki Diamonds",
    origin: "GIA / IGI Traceable",
    hardness: "10 Mohs",
    color: "#e2e8f0",
    note: "From precision-calibrated round brilliants to regal flat table-cut Polki stones.",
  },
];

export default function AtelierPage() {
  const { catalog, setQuickViewItem, navigateTo } = useStore();
  const [activeStage, setActiveStage] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState<MetalFinish>("22K Heritage Gold");

  const activeChapter = CRAFT_CHAPTERS[activeStage];
  const activeMetalMeta =
    METAL_SHOWCASE.find((m) => m.metal === selectedMetal) ?? METAL_SHOWCASE[0];

  const matchingMetalItems = useMemo(
    () => catalog.filter((item) => item.metal === selectedMetal).slice(0, 3),
    [catalog, selectedMetal]
  );

  return (
    <div style={{ background: "var(--bg-base)" }}>
      {/* Museum Editorial Header */}
      <section
        className="py-14 sm:py-20"
        style={{
          borderBottom: "1px solid var(--gold-border)",
          background:
            "linear-gradient(135deg, var(--bg-surface-2) 0%, var(--bg-base) 55%, var(--accent-gradient-via) 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.26em]"
                style={{ color: "var(--gold-text)" }}
              >
                ✦ Maison Savoir-Faire
              </p>
              <h1
                className="font-display mt-3 text-4xl font-semibold leading-[1.06] sm:text-6xl"
                style={{ color: "var(--text-primary)" }}
              >
                Inside the{" "}
                <span className="gold-text-gradient italic">Aurelle Atelier</span>
              </h1>
              <p
                className="mt-5 max-w-2xl text-sm leading-7 sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                Every Aurelle creation represents forty hours of hand-carving, microscope
                stone-setting, and certified Indian hallmarking — uniting Paris-inspired lightness
                with royal heritage artistry.
              </p>
            </div>

            <div className="gold-card-frame grid grid-cols-3 gap-3 rounded-2xl p-5 text-center">
              <div>
                <p className="font-display text-2xl font-bold sm:text-3xl" style={{ color: "var(--accent-text)" }}>
                  40+ hrs
                </p>
                <p className="mt-1 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  Artisan Crafting
                </p>
              </div>
              <div style={{ borderLeft: "1px solid var(--border-subtle)", borderRight: "1px solid var(--border-subtle)" }}>
                <p className="font-display text-2xl font-bold sm:text-3xl" style={{ color: "var(--gold-text)" }}>
                  100%
                </p>
                <p className="mt-1 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  BIS &amp; GIA Certified
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold sm:text-3xl" style={{ color: "var(--text-primary)" }}>
                  Lifetime
                </p>
                <p className="mt-1 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  Salon Care
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Stage Craftsmanship Timeline */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
            The Making of an Heirloom
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
            Four Chapters of Perfection
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Chapter Selector */}
          <div className="space-y-3">
            {CRAFT_CHAPTERS.map((chapter, idx) => {
              const active = idx === activeStage;
              return (
                <button
                  key={chapter.roman}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className="gold-card-frame flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left transition cursor-pointer"
                  style={{
                    outline: active ? "2px solid var(--accent-primary)" : "none",
                    outlineOffset: "2px",
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold"
                      style={{
                        background: active ? "var(--accent-primary)" : "var(--gold-soft-bg)",
                        color: active ? "#ffffff" : "var(--gold-text)",
                        border: "1px solid var(--gold-border)",
                      }}
                    >
                      {chapter.roman}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                        {chapter.title}
                      </h3>
                      <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
                        {chapter.duration}
                      </p>
                    </div>
                  </div>
                  <span style={{ color: "var(--gold-text)" }}>→</span>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Detail Plaque */}
          <div
            className="gold-card-frame flex flex-col justify-between rounded-3xl p-8 sm:p-10"
            style={{
              background:
                "linear-gradient(145deg, var(--accent-gradient-from), var(--bg-surface)) padding-box, linear-gradient(135deg, #f6e3a8, #d4af37, #b58c21) border-box",
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-3.5 py-1 text-[14px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--gold-border)",
                    color: "var(--gold-text)",
                  }}
                >
                  Chapter {activeChapter.roman} · {activeChapter.duration}
                </span>
                <span className="font-display text-4xl font-bold opacity-25" style={{ color: "var(--gold-text)" }}>
                  {activeChapter.roman}
                </span>
              </div>

              <h3 className="font-display mt-6 text-3xl font-semibold sm:text-4xl" style={{ color: "var(--text-primary)" }}>
                {activeChapter.title}
              </h3>
              <p className="mt-4 text-sm leading-7 sm:text-base" style={{ color: "var(--text-secondary)" }}>
                {activeChapter.summary}
              </p>
              <p
                className="mt-5 rounded-2xl p-4 text-xs leading-6 italic"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--gold-border)",
                  color: "var(--text-secondary)",
                }}
              >
                ✦ Atelier Standard: {activeChapter.detail}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo("/bespoke")}
                className="rounded-full px-6 py-3 text-xs font-semibold text-white cursor-pointer"
                style={{ background: "var(--accent-primary)" }}
              >
                Commission Your Piece
              </button>
              <button
                type="button"
                onClick={() => navigateTo("/collections")}
                className="rounded-full px-6 py-3 text-xs font-semibold cursor-pointer"
                style={{
                  border: "1px solid var(--gold-border-strong)",
                  background: "var(--bg-surface)",
                  color: "var(--gold-text)",
                }}
              >
                Browse Finished Vault
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Precious Metal & Hallmark Explorer */}
      <section
        className="py-14 sm:py-20"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-surface-2)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--gold-text)" }}>
                Precious Alloys
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
                Hallmarked Gold &amp; Platinum
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {METAL_SHOWCASE.map((entry) => {
                const active = entry.metal === selectedMetal;
                return (
                  <button
                    key={entry.metal}
                    type="button"
                    onClick={() => setSelectedMetal(entry.metal)}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer"
                    style={{
                      background: active ? "var(--accent-primary)" : "var(--bg-surface)",
                      color: active ? "#ffffff" : "var(--text-secondary)",
                      border: active ? "1px solid transparent" : "1px solid var(--gold-border)",
                    }}
                  >
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: entry.swatch, border: "1px solid rgba(0,0,0,0.15)" }}
                    />
                    {entry.metal}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="gold-card-frame mt-8 grid items-center gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div
              className="flex flex-col items-center justify-center rounded-2xl p-6 text-center"
              style={{
                background: "radial-gradient(circle, var(--accent-soft-bg), var(--bg-surface-2))",
                border: "1px solid var(--gold-border)",
              }}
            >
              <JewelleryArtwork
                artwork={activeMetalMeta.artwork}
                metal={activeMetalMeta.metal}
                gemTone={activeMetalMeta.gemTone}
                className="h-44 w-44"
              />
              <span
                className="mt-3 rounded-full px-3.5 py-1 text-[14px] font-bold tracking-wider"
                style={{
                  background: "var(--gold-soft-bg)",
                  color: "var(--gold-text)",
                  border: "1px solid var(--gold-border-strong)",
                }}
              >
                {activeMetalMeta.hallmark} · {activeMetalMeta.purity}
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
                {activeMetalMeta.metal}
              </h3>
              <p className="mt-2 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                {activeMetalMeta.toneNote}
              </p>
              <p className="mt-2 text-xs" style={{ color: "var(--accent-text)" }}>
                <strong>Ideal For:</strong> {activeMetalMeta.bestFor}
              </p>

              <div className="mt-6">
                <p className="text-[14px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
                  Featured Pieces in {activeMetalMeta.metal}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {matchingMetalItems.map((piece) => (
                    <button
                      key={piece.id}
                      type="button"
                      onClick={() => setQuickViewItem(piece)}
                      className="rounded-2xl p-3 text-left transition hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        border: "1px solid var(--gold-border)",
                        background: "var(--bg-surface)",
                      }}
                    >
                      <p className="font-display line-clamp-1 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                        {piece.name}
                      </p>
                      <p className="mt-1 text-xs font-bold" style={{ color: "var(--gold-text)" }}>
                        {formatINR(piece.price)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gemstone Encyclopedia */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
            Gemology Vault
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
            Rare Stones &amp; Origins
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GEMSTONES.map((gem) => (
            <article key={gem.name} className="gold-card-frame rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span
                  className="h-6 w-6 rounded-full shadow-inner"
                  style={{ background: gem.color, border: "2px solid var(--gold-border-strong)" }}
                />
                <span className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: "var(--gold-text)" }}>
                  {gem.hardness}
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                {gem.name}
              </h3>
              <p className="mt-1 text-[14px] font-medium" style={{ color: "var(--accent-text)" }}>
                Origin: {gem.origin}
              </p>
              <p className="mt-3 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
                {gem.note}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
