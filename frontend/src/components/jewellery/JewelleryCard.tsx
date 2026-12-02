import { useStore } from "../../hooks/useStore";
import type { JewelleryItem } from "../../types/jewellery";
import { formatINR } from "../../utils/currency";
import JewelleryArtwork from "./JewelleryArtwork";

interface JewelleryCardProps {
  item: JewelleryItem;
}

export default function JewelleryCard({ item }: JewelleryCardProps) {
  const { wishlistIds, toggleWishlist, addToCart, setQuickViewItem } = useStore();
  const isWishlisted = wishlistIds.includes(item.id);

  return (
    <article className="gold-card-frame group relative flex flex-col overflow-hidden rounded-2xl">
      {/* Subtle gold shimmer sweep on hover */}
      <div
        className="gold-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(246, 227, 168, 0.24), transparent)",
        }}
      />

      {/* Top row: Badge + Wishlist */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-4">
        {item.badge ? (
          <span
            className="rounded-full px-2.5 py-1 text-[13px] font-semibold uppercase tracking-[0.14em]"
            style={{
              border: "1px solid var(--gold-border-strong)",
              background: "var(--gold-soft-bg)",
              color: "var(--gold-text)",
            }}
          >
            ✦ {item.badge}
          </span>
        ) : (
          <span
            className="text-[13px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: "var(--text-muted)" }}
          >
            {item.collection}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(item.id)}
          aria-label={isWishlisted ? `Remove ${item.name} from wishlist` : `Save ${item.name} to wishlist`}
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:scale-110 cursor-pointer"
          style={{
            border: "1px solid var(--gold-border)",
            background: "var(--bg-surface)",
            color: isWishlisted ? "var(--accent-primary)" : "var(--text-muted)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isWishlisted ? "currentColor" : "none"}
            className="h-4 w-4"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 21s-7-4.35-9.33-8.33C.75 9.4 2.4 5.5 6.2 5.1c2.2-.23 4.2.9 5.8 2.7 1.6-1.8 3.6-2.93 5.8-2.7 3.8.4 5.45 4.3 3.53 7.57C19 16.65 12 21 12 21Z" />
          </svg>
        </button>
      </div>

      {/* Studio Visual Showcase */}
      <button
        type="button"
        onClick={() => setQuickViewItem(item)}
        className="relative mx-4 mt-3 flex h-52 items-center justify-center overflow-hidden rounded-xl transition cursor-pointer"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, var(--accent-soft-bg), var(--bg-surface-2) 78%)",
          border: "1px solid var(--border-subtle)",
        }}
        aria-label={`Quick view ${item.name}`}
      >
        <div className="transition-transform duration-500 group-hover:scale-105">
          <JewelleryArtwork artwork={item.artwork} metal={item.metal} gemTone={item.gemTone} />
        </div>

        {/* Gold corner flourish */}
        <span
          className="absolute bottom-2.5 right-3 rounded-full px-2.5 py-0.5 text-[13px] font-medium backdrop-blur-sm"
          style={{
            border: "1px solid var(--gold-border)",
            background: "color-mix(in srgb, var(--bg-surface) 88%, transparent)",
            color: "var(--gold-text)",
          }}
        >
          {item.caratWeight}
        </span>

        <span
          className="absolute bottom-2.5 left-3 rounded-full px-2.5 py-0.5 text-[13px] font-semibold opacity-0 transition group-hover:opacity-100"
          style={{
            background: "var(--accent-primary)",
            color: "#ffffff",
          }}
        >
          Quick View
        </span>
      </button>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-4 pt-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[14px]">
            <span className="font-semibold" style={{ color: "var(--accent-text)" }}>
              {item.metal}
            </span>
            <span className="flex items-center gap-1" style={{ color: "var(--gold-text)" }}>
              ★ {item.rating.toFixed(1)}
              <span style={{ color: "var(--text-muted)" }}>({item.reviewCount})</span>
            </span>
          </div>

          <h3
            className="font-display mt-1.5 text-xl font-semibold leading-snug"
            style={{ color: "var(--text-primary)" }}
          >
            <button
              type="button"
              onClick={() => setQuickViewItem(item)}
              className="text-left transition hover:underline cursor-pointer"
            >
              {item.name}
            </button>
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-5" style={{ color: "var(--text-secondary)" }}>
            {item.gemstone}
          </p>
        </div>

        <div className="mt-4 pt-3" style={{ borderTop: "1px solid var(--border-subtle)" }}>
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                {formatINR(item.price)}
              </span>
              {item.compareAtPrice && (
                <span className="text-xs line-through" style={{ color: "var(--text-muted)" }}>
                  {formatINR(item.compareAtPrice)}
                </span>
              )}
            </div>
            <span className="text-[14px] font-medium" style={{ color: "var(--text-muted)" }}>
              {item.category}
            </span>
          </div>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => addToCart(item)}
              className="flex-1 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                boxShadow: "0 6px 16px var(--accent-shadow)",
              }}
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => setQuickViewItem(item)}
              className="rounded-xl px-3 py-2.5 text-xs font-semibold transition cursor-pointer"
              style={{
                border: "1px solid var(--gold-border)",
                background: "var(--bg-surface-2)",
                color: "var(--gold-text)",
              }}
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
