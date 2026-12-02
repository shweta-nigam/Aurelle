import { useStore } from "../../hooks/useStore";
import { formatINR } from "../../utils/currency";
import JewelleryArtwork from "../jewellery/JewelleryArtwork";

export default function WishlistDrawer() {
  const {
    catalog,
    wishlistIds,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    setIsBagOpen,
  } = useStore();

  if (!isWishlistOpen) return null;

  const savedItems = catalog.filter((item) => wishlistIds.includes(item.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Jewellery Wishlist"
      onClick={() => setIsWishlistOpen(false)}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{
          background: "var(--bg-base)",
          borderLeft: "1.5px solid var(--gold-border)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid var(--gold-border)" }}
        >
          <div>
            <h2 className="font-display text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Saved Treasures
            </h2>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {savedItems.length} curated {savedItems.length === 1 ? "piece" : "pieces"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-sm cursor-pointer"
            style={{ border: "1px solid var(--border-mid)", color: "var(--text-primary)" }}
            aria-label="Close wishlist"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {savedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                No saved treasures yet
              </p>
              <p className="mt-2 max-w-xs text-xs leading-6" style={{ color: "var(--text-muted)" }}>
                Tap the heart on any jewellery card to curate your personal collection.
              </p>
            </div>
          ) : (
            savedItems.map((item) => (
              <div key={item.id} className="gold-card-frame flex gap-3.5 rounded-2xl p-3.5">
                <div
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "var(--bg-surface-2)" }}
                >
                  <JewelleryArtwork
                    artwork={item.artwork}
                    metal={item.metal}
                    gemTone={item.gemTone}
                    className="h-16 w-16"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                      {item.name}
                    </h4>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                      aria-label={`Remove ${item.name} from wishlist`}
                    >
                      ✕
                    </button>
                  </div>
                  <p className="mt-0.5 text-[14px]" style={{ color: "var(--text-muted)" }}>
                    {item.metal} · {item.caratWeight}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                      {formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(item);
                        setIsWishlistOpen(false);
                        setIsBagOpen(true);
                      }}
                      className="rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-white cursor-pointer"
                      style={{ background: "var(--accent-primary)" }}
                    >
                      Move to Bag
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
