import { useState } from "react";
import { useStore } from "../../hooks/useStore";
import type { JewelleryItem, MetalFinish } from "../../types/jewellery";
import { formatINR } from "../../utils/currency";
import JewelleryArtwork from "./JewelleryArtwork";

function QuickViewContent({
  item,
  onClose,
}: {
  item: JewelleryItem;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, wishlistIds, setIsBagOpen } = useStore();
  const [selectedMetal, setSelectedMetal] = useState<MetalFinish>(item.metal);
  const [selectedSize, setSelectedSize] = useState<string>(item.sizes[0] ?? "One Size");
  const [engraving, setEngraving] = useState("");
  const isWishlisted = wishlistIds.includes(item.id);

  const handleAdd = () => {
    addToCart(item, { metal: selectedMetal, size: selectedSize, engraving });
    onClose();
    setIsBagOpen(true);
  };

  return (
    <div
      className="gold-card-frame relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl md:grid-cols-2"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold cursor-pointer"
        style={{
          border: "1px solid var(--gold-border)",
          background: "var(--bg-surface)",
          color: "var(--text-primary)",
        }}
      >
        ✕
      </button>

      {/* Left visual studio */}
      <div
        className="flex flex-col items-center justify-center p-8"
        style={{
          background: "radial-gradient(circle at 50% 45%, var(--accent-soft-bg), var(--bg-surface-2))",
        }}
      >
        <JewelleryArtwork
          artwork={item.artwork}
          metal={selectedMetal}
          gemTone={item.gemTone}
          className="h-56 w-56"
        />
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px]">
          <span
            className="rounded-full px-3 py-1 font-semibold"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
              color: "var(--gold-text)",
            }}
          >
            ✦ {item.caratWeight}
          </span>
          <span
            className="rounded-full px-3 py-1 font-medium"
            style={{
              border: "1px solid var(--border-mid)",
              background: "var(--bg-surface)",
              color: "var(--text-secondary)",
            }}
          >
            GIA / IGI Certified
          </span>
        </div>
      </div>

      {/* Right customization */}
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent-text)" }}>
            {item.collection} · {item.category}
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
            {item.name}
          </h2>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-display text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              {formatINR(item.price)}
            </span>
            {item.compareAtPrice && (
              <span className="text-sm line-through" style={{ color: "var(--text-muted)" }}>
                {formatINR(item.compareAtPrice)}
              </span>
            )}
            <span className="ml-auto text-xs font-semibold" style={{ color: "var(--gold-text)" }}>
              ★ {item.rating.toFixed(1)} ({item.reviewCount} reviews)
            </span>
          </div>

          <p className="mt-3 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
            {item.description}
          </p>
          <p className="mt-2 text-[11px] italic" style={{ color: "var(--text-muted)" }}>
            {item.craftNote}
          </p>

          {/* Metal selector */}
          <div className="mt-5">
            <label className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
              Metal Finish: <span style={{ color: "var(--accent-text)" }}>{selectedMetal}</span>
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.availableMetals.map((metal) => (
                <button
                  key={metal}
                  type="button"
                  onClick={() => setSelectedMetal(metal)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer"
                  style={{
                    border:
                      selectedMetal === metal
                        ? "1.5px solid var(--gold-border-strong)"
                        : "1px solid var(--border-mid)",
                    background: selectedMetal === metal ? "var(--accent-soft-bg)" : "var(--bg-surface)",
                    color: selectedMetal === metal ? "var(--accent-text)" : "var(--text-secondary)",
                  }}
                >
                  {metal}
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="mt-4">
            <label className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
              Size / Length
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer"
                  style={{
                    border:
                      selectedSize === size
                        ? "1.5px solid var(--accent-primary)"
                        : "1px solid var(--border-mid)",
                    background: selectedSize === size ? "var(--accent-soft-bg)" : "var(--bg-surface)",
                    color: selectedSize === size ? "var(--accent-text)" : "var(--text-secondary)",
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Complimentary engraving */}
          <div className="mt-4">
            <label htmlFor="engraving-input" className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
              Complimentary Engraving (optional)
            </label>
            <input
              id="engraving-input"
              type="text"
              maxLength={24}
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="Initials or special date..."
              className="mt-1.5 w-full rounded-xl px-3 py-2 text-xs outline-none"
              style={{
                border: "1px solid var(--gold-border)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            />
          </div>
        </div>

        <div className="mt-6 flex gap-2.5">
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 rounded-xl px-5 py-3 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
              boxShadow: "0 8px 22px var(--accent-shadow)",
            }}
          >
            Add to Bag — {formatINR(item.price)}
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(item.id)}
            className="rounded-xl px-4 py-3 text-xs font-semibold cursor-pointer"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface-2)",
              color: isWishlisted ? "var(--accent-primary)" : "var(--text-primary)",
            }}
          >
            {isWishlisted ? "♥ Saved" : "♡ Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductQuickViewModal() {
  const { quickViewItem, setQuickViewItem } = useStore();
  if (!quickViewItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewItem.name}`}
      onClick={() => setQuickViewItem(null)}
    >
      <QuickViewContent
        key={quickViewItem.id}
        item={quickViewItem}
        onClose={() => setQuickViewItem(null)}
      />
    </div>
  );
}
