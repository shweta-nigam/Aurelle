import { useState, type FormEvent } from "react";
import { useStore } from "../../hooks/useStore";
import { formatINR } from "../../utils/currency";
import JewelleryArtwork from "../jewellery/JewelleryArtwork";

export default function ShoppingBagDrawer() {
  const {
    navigateTo,
    cart,
    isBagOpen,
    setIsBagOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    discountAmount,
    totalAmount,
    promoCode,
    applyPromoCode,
    giftWrap,
    setGiftWrap,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  if (!isBagOpen) return null;

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    applyPromoCode(promoInput);
  };

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    const orderRef = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
    const apiBase = import.meta.env.VITE_API_URL as string | undefined;

    if (apiBase) {
      try {
        await fetch(`${apiBase}/api/v1/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName,
            customerEmail,
            giftWrap,
            promoCode: promoCode || undefined,
            items: cart.map((entry) => ({
              jewelleryId: entry.item.id,
              name: entry.item.name,
              metal: entry.selectedMetal,
              size: entry.selectedSize,
              engraving: entry.engraving,
              quantity: entry.quantity,
              unitPrice: entry.item.price,
            })),
          }),
        });
      } catch {
        // Proceed gracefully with local confirmation when backend is offline
      }
    }

    setOrderPlacedId(orderRef);
    clearCart();
    setCheckoutOpen(false);
    showToast(`Order ${orderRef} confirmed`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={() => {
        setIsBagOpen(false);
        setOrderPlacedId(null);
      }}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{
          background: "var(--bg-base)",
          borderLeft: "1.5px solid var(--gold-border)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid var(--gold-border)" }}
        >
          <div>
            <h2 className="font-display text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Your Jewellery Bag
            </h2>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Insured express courier &amp; velvet box included
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsBagOpen(false);
              setOrderPlacedId(null);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full text-sm cursor-pointer"
            style={{
              border: "1px solid var(--border-mid)",
              color: "var(--text-primary)",
            }}
            aria-label="Close shopping bag"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlacedId ? (
            <div
              className="gold-card-frame rounded-2xl p-6 text-center"
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-xl"
                style={{
                  background: "var(--gold-soft-bg)",
                  color: "var(--gold-text)",
                  border: "1px solid var(--gold-border-strong)",
                }}
              >
                ✦
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Thank You, {customerName || "Valued Guest"}
              </h3>
              <p className="mt-2 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
                Your Aurelle Jewellery order <strong style={{ color: "var(--accent-text)" }}>{orderPlacedId}</strong> has been reserved for white-glove preparation.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlacedId(null);
                  setIsBagOpen(false);
                }}
                className="mt-5 w-full rounded-xl px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                style={{ background: "var(--accent-primary)" }}
              >
                Continue Exploring
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl"
                style={{
                  border: "1.5px solid var(--gold-border)",
                  background: "var(--accent-soft-bg)",
                  color: "var(--gold-text)",
                }}
              >
                ◇
              </div>
              <p className="font-display mt-4 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-xs leading-6" style={{ color: "var(--text-muted)" }}>
                Discover radiant 18K gold rings, Akoya pearl collars, and sapphire drops curated in our boutique.
              </p>
              <a
                href="/collections"
                onClick={(e) => {
                  e.preventDefault();
                  setIsBagOpen(false);
                  navigateTo("/collections");
                }}
                className="mt-5 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
                style={{ background: "var(--accent-primary)" }}
              >
                Explore Collections
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((entry) => (
                <div
                  key={entry.key}
                  className="gold-card-frame flex gap-3.5 rounded-2xl p-3.5"
                >
                  <div
                    className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "var(--bg-surface-2)" }}
                  >
                    <JewelleryArtwork
                      artwork={entry.item.artwork}
                      metal={entry.selectedMetal}
                      gemTone={entry.item.gemTone}
                      className="h-16 w-16"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-base font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
                        {entry.item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(entry.key)}
                        className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                        aria-label={`Remove ${entry.item.name}`}
                      >
                        ✕
                      </button>
                    </div>
                    <p className="mt-1 text-[14px]" style={{ color: "var(--text-muted)" }}>
                      {entry.selectedMetal} · {entry.selectedSize}
                    </p>
                    {entry.engraving && (
                      <p className="mt-0.5 text-[14px] italic" style={{ color: "var(--accent-text)" }}>
                        Engraving: “{entry.engraving}”
                      </p>
                    )}

                    <div className="mt-2.5 flex items-center justify-between">
                      <div
                        className="inline-flex items-center rounded-full"
                        style={{ border: "1px solid var(--border-mid)" }}
                      >
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(entry.key, -1)}
                          className="px-2.5 py-0.5 text-xs font-bold cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="px-1.5 text-xs font-semibold">{entry.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(entry.key, 1)}
                          className="px-2.5 py-0.5 text-xs font-bold cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                        {formatINR(entry.item.price * entry.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Gift wrap toggle */}
              <label
                className="flex items-center justify-between rounded-xl px-4 py-3 text-xs cursor-pointer"
                style={{
                  border: "1px solid var(--gold-border)",
                  background: "var(--bg-surface)",
                }}
              >
                <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                  ✦ Complimentary Velvet Box &amp; Ribbon Wrap
                </span>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="accent-pink-600"
                />
              </label>

              {/* Promo Code */}
              <form onSubmit={handlePromoSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Privilege code (try AURELLE10)"
                  className="flex-1 rounded-xl px-3.5 py-2 text-xs outline-none"
                  style={{
                    border: "1px solid var(--border-mid)",
                    background: "var(--bg-surface)",
                    color: "var(--text-primary)",
                  }}
                />
                <button
                  type="submit"
                  className="rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
                  style={{
                    border: "1px solid var(--gold-border)",
                    background: "var(--gold-soft-bg)",
                    color: "var(--gold-text)",
                  }}
                >
                  Apply
                </button>
              </form>

              {checkoutOpen && (
                <form
                  onSubmit={handleCheckout}
                  className="space-y-3 rounded-2xl p-4"
                  style={{
                    border: "1.5px solid var(--gold-border)",
                    background: "var(--bg-surface)",
                  }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--accent-text)" }}>
                    Express Reservation Checkout
                  </p>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl px-3 py-2 text-xs outline-none"
                    style={{ border: "1px solid var(--border-mid)", background: "var(--bg-base)" }}
                  />
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="Email for Insured Tracking"
                    className="w-full rounded-xl px-3 py-2 text-xs outline-none"
                    style={{ border: "1px solid var(--border-mid)", background: "var(--bg-base)" }}
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl py-2.5 text-xs font-semibold text-white cursor-pointer"
                    style={{ background: "var(--accent-primary)" }}
                  >
                    Confirm Order ({formatINR(totalAmount)})
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && !orderPlacedId && (
          <div
            className="space-y-2.5 px-6 py-5"
            style={{
              borderTop: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
            }}
          >
            <div className="flex justify-between text-xs" style={{ color: "var(--text-secondary)" }}>
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-xs font-semibold" style={{ color: "var(--accent-text)" }}>
                <span>Privilege ({promoCode})</span>
                <span>−{formatINR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs" style={{ color: "var(--text-secondary)" }}>
              <span>Insured Courier</span>
              <span style={{ color: "var(--gold-text)" }}>Complimentary</span>
            </div>
            <div
              className="flex items-baseline justify-between pt-2"
              style={{ borderTop: "1px solid var(--border-subtle)" }}
            >
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                Total
              </span>
              <span className="font-display text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                {formatINR(totalAmount)}
              </span>
            </div>

            {!checkoutOpen && (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="mt-2 w-full rounded-xl py-3 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                  boxShadow: "0 8px 20px var(--accent-shadow)",
                }}
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
