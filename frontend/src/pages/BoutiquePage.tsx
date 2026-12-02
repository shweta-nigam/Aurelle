import { useMemo, useState } from "react";
import JewelleryArtwork from "../components/jewellery/JewelleryArtwork";
import JewelleryCard from "../components/jewellery/JewelleryCard";
import { useStore } from "../hooks/useStore";
import { formatINR } from "../utils/currency";

type PriceTierId = "everyday" | "signature" | "royal";
type OccasionId = "bridal" | "anniversary" | "gala" | "daily";

const PRICE_TIERS: {
  id: PriceTierId;
  title: string;
  rangeLabel: string;
  subtitle: string;
  min: number;
  max: number;
}[] = [
  {
    id: "everyday",
    title: "Everyday Radiance",
    rangeLabel: "Under ₹1,75,000",
    subtitle: "Delicate tourmaline studs, tanzanite medallions & stackable 22K eternity bands.",
    min: 0,
    max: 174999,
  },
  {
    id: "signature",
    title: "Signature Milestones",
    rangeLabel: "₹1,75,000 – ₹3,25,000",
    subtitle: "Cathedral morganite solitaires, Akoya pearl collars & platinum sapphire rings.",
    min: 175000,
    max: 325000,
  },
  {
    id: "royal",
    title: "Royal Heirlooms",
    rangeLabel: "Above ₹3,25,000",
    subtitle: "Maharani Polki bridal parures, F-VS1 tennis bracelets & imperial crowns.",
    min: 325001,
    max: Number.MAX_SAFE_INTEGER,
  },
];

const OCCASION_EDITS: {
  id: OccasionId;
  label: string;
  headline: string;
  note: string;
  itemIds: string[];
}[] = [
  {
    id: "bridal",
    label: "Bridal Trousseau",
    headline: "Heirlooms for the Phere & Reception",
    note: "Pair 22K uncut Polki gold with luminous seed pearls and platinum eternity bands.",
    itemIds: ["aur-bridal-10", "aur-bridal-20", "aur-bridal-07"],
  },
  {
    id: "anniversary",
    label: "Anniversary & Milestones",
    headline: "Tokens of Enduring Devotion",
    note: "Celebrate unforgettable chapters with blush morganite, cushion amethysts & solitaire diamonds.",
    itemIds: ["aur-ring-01", "aur-brac-05", "aur-neck-16"],
  },
  {
    id: "gala",
    label: "Evening Gala",
    headline: "Candlelight Drama & Statement Fire",
    note: "Sculptural Ceylon sapphire drops and rose-quartz collars engineered to shimmer after dusk.",
    itemIds: ["aur-ear-03", "aur-neck-15", "aur-brac-19"],
  },
  {
    id: "daily",
    label: "Modern Daily Gold",
    headline: "Featherlight Luxury from Desk to Dinner",
    note: "Seamless click-lock hoops, flush-set 22K gold kadas & effortless halo studs.",
    itemIds: ["aur-ear-08", "aur-ear-11", "aur-ring-14"],
  },
];

export default function BoutiquePage() {
  const { catalog, navigateTo, addToCart, setIsBagOpen, setQuickViewItem, showToast } =
    useStore();
  const [selectedTier, setSelectedTier] = useState<PriceTierId>("signature");
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionId>("bridal");

  const activeTier = PRICE_TIERS.find((t) => t.id === selectedTier) ?? PRICE_TIERS[1];
  const tierItems = useMemo(
    () => catalog.filter((item) => item.price >= activeTier.min && item.price <= activeTier.max),
    [catalog, activeTier]
  );

  const activeEdit =
    OCCASION_EDITS.find((e) => e.id === selectedOccasion) ?? OCCASION_EDITS[0];
  const editPieces = useMemo(
    () =>
      activeEdit.itemIds
        .map((id) => catalog.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [catalog, activeEdit]
  );

  const trioTotal = editPieces.reduce((sum, item) => sum + item.price, 0);
  const trioWithPrivilege = Math.round(trioTotal * 0.9);

  const handleAddFullEdit = () => {
    editPieces.forEach((piece) => addToCart(piece));
    showToast(`Added ${editPieces.length} pieces from ${activeEdit.label} to bag`);
    setIsBagOpen(true);
  };

  return (
    <div style={{ background: "var(--bg-base)" }}>
      {/* Split-Curtain Salon Banner */}
      <section
        className="relative overflow-hidden py-14 sm:py-20"
        style={{
          borderBottom: "1px solid var(--gold-border)",
          background:
            "radial-gradient(circle at 88% 18%, var(--accent-glow), transparent 45%), var(--bg-surface-2)",
        }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.24em]"
              style={{ color: "var(--gold-text)" }}
            >
              ✦ The Curated Salon
            </p>
            <h1
              className="font-display mt-3 text-4xl font-semibold leading-[1.06] sm:text-6xl"
              style={{ color: "var(--text-primary)" }}
            >
              The Aurelle{" "}
              <span className="italic" style={{ color: "var(--accent-text)" }}>
                Boutique Edit
              </span>
            </h1>
            <p
              className="mt-5 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              Thoughtfully curated pairings by occasion and Indian Rupee investment tier. Discover
              ready-to-wear sets styled by our salon directors — each accompanied by insured express
              courier and our signature velvet box.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo("/collections")}
                className="rounded-full px-6 py-3 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                  boxShadow: "0 10px 24px var(--accent-shadow)",
                }}
              >
                Open Full Sortable Collections →
              </button>
              <button
                type="button"
                onClick={() => navigateTo("/bespoke")}
                className="rounded-full px-6 py-3 text-xs font-semibold transition cursor-pointer"
                style={{
                  border: "1.5px solid var(--gold-border-strong)",
                  background: "var(--bg-surface)",
                  color: "var(--gold-text)",
                }}
              >
                Book Private Styling
              </button>
            </div>
          </div>

          {/* Right Jewel Box Styling Trio Preview */}
          <div className="gold-card-frame rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <span
                className="text-[13px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--gold-text)" }}
              >
                Salon Ensemble Preview
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[13px] font-semibold"
                style={{
                  background: "var(--accent-soft-bg)",
                  color: "var(--accent-text)",
                  border: "1px solid var(--accent-soft-border)",
                }}
              >
                Code AURELLE10 Eligible
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {editPieces.map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => setQuickViewItem(piece)}
                  className="group flex flex-col items-center rounded-2xl p-3 text-center transition hover:-translate-y-1 cursor-pointer"
                  style={{
                    background: "var(--bg-surface-2)",
                    border: "1px solid var(--gold-border)",
                  }}
                >
                  <JewelleryArtwork
                    artwork={piece.artwork}
                    metal={piece.metal}
                    gemTone={piece.gemTone}
                    className="h-20 w-20 transition-transform group-hover:scale-105"
                  />
                  <span
                    className="font-display mt-2 line-clamp-1 text-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {piece.category}
                  </span>
                  <span className="text-[14px] font-bold" style={{ color: "var(--gold-text)" }}>
                    {formatINR(piece.price)}
                  </span>
                </button>
              ))}
            </div>

            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4"
              style={{ borderTop: "1px solid var(--border-subtle)" }}
            >
              <div>
                <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
                  Complete 3-Piece Ensemble
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                    {formatINR(trioWithPrivilege)}
                  </span>
                  <span className="text-xs line-through" style={{ color: "var(--text-muted)" }}>
                    {formatINR(trioTotal)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddFullEdit}
                className="rounded-xl px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                style={{ background: "var(--accent-primary)" }}
              >
                Add Ensemble to Bag
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Occasion Lookbook Section */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
              Styled Pairings
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
              Curated by Occasion
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {OCCASION_EDITS.map((occ) => {
              const active = selectedOccasion === occ.id;
              return (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => setSelectedOccasion(occ.id)}
                  className="rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer"
                  style={{
                    background: active
                      ? "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))"
                      : "var(--bg-surface)",
                    color: active ? "#ffffff" : "var(--text-secondary)",
                    border: active ? "1px solid transparent" : "1px solid var(--gold-border)",
                  }}
                >
                  {occ.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="gold-card-frame mt-8 rounded-3xl p-6 sm:p-8"
          style={{ background: "var(--bg-surface-2)" }}
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold sm:text-3xl" style={{ color: "var(--text-primary)" }}>
                {activeEdit.headline}
              </h3>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                {activeEdit.note}
              </p>
            </div>
            <span
              className="self-start rounded-full px-4 py-1.5 text-xs font-semibold"
              style={{
                border: "1px solid var(--gold-border-strong)",
                background: "var(--gold-soft-bg)",
                color: "var(--gold-text)",
              }}
            >
              Combined Value: {formatINR(trioTotal)}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {editPieces.map((item) => (
              <JewelleryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Price-Tier Boutique Edit */}
      <section
        className="py-14 sm:py-20"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          background: "var(--bg-surface-2)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--gold-text)" }}>
              ✦ Shop by Indian Rupee Tier
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
              Treasures by Investment Tier
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRICE_TIERS.map((tier) => {
              const active = selectedTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className="gold-card-frame rounded-2xl p-6 text-left transition cursor-pointer"
                  style={{
                    outline: active ? "2px solid var(--accent-primary)" : "none",
                    outlineOffset: "3px",
                  }}
                >
                  <span
                    className="rounded-full px-3 py-1 text-[14px] font-semibold"
                    style={{
                      background: active ? "var(--accent-primary)" : "var(--gold-soft-bg)",
                      color: active ? "#ffffff" : "var(--gold-text)",
                    }}
                  >
                    {tier.rangeLabel}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                    {tier.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
                    {tier.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tierItems.map((item) => (
              <JewelleryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
