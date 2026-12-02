import { useState, type FormEvent } from "react";
import { useStore } from "../../hooks/useStore";
import type { JewelleryCategory } from "../../types/jewellery";

const categoryLinks: { label: string; category: JewelleryCategory }[] = [
  { label: "Fine Rings", category: "Rings" },
  { label: "Pearl & Gold Necklaces", category: "Necklaces" },
  { label: "Statement Earrings", category: "Earrings" },
  { label: "Tennis Bracelets", category: "Bracelets" },
  { label: "Bridal Maison", category: "Bridal" },
];

export default function StoreFooter() {
  const { setActiveCategory, showToast } = useStore();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Welcome to the Aurelle Private Circle");
    setEmail("");
  };

  return (
    <footer
      style={{
        borderTop: "1px solid var(--gold-border)",
        background: "var(--bg-surface-2)",
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand column */}
        <div>
          <a href="#" className="inline-flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                border: "1px solid var(--gold-border-strong)",
                background: "var(--accent-soft-bg)",
                color: "var(--gold-text)",
              }}
            >
              ✦
            </div>
            <div>
              <p className="font-display text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Aurelle Jewellery
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--gold-text)" }}>
                Maison de Joaillerie
              </p>
            </div>
          </a>
          <p className="mt-4 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
            Ethically sourced gemstones, hallmarked 18K &amp; 22K gold, and timeless silhouettes crafted to become modern heirlooms.
          </p>
        </div>

        {/* Collections */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent-text)" }}>
            Collections
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categoryLinks.map((entry) => (
              <li key={entry.category}>
                <a
                  href="#boutique"
                  onClick={() => setActiveCategory(entry.category)}
                  className="transition hover:underline"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {entry.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Client Care */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent-text)" }}>
            Client Concierge
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
            <li>GIA &amp; IGI Certified Gemstones</li>
            <li>Complimentary Resizing &amp; Polishing</li>
            <li>Insured Worldwide Courier</li>
            <li>concierge@aurellejewellery.com</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent-text)" }}>
            Private Preview List
          </h3>
          <p className="mt-4 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
            Receive invitations to limited-edition gemstone drops and private trunk shows.
          </p>
          <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full rounded-xl px-3.5 py-2.5 text-xs outline-none"
              style={{
                border: "1px solid var(--gold-border)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 cursor-pointer"
              style={{ background: "var(--accent-primary)" }}
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div
        className="px-5 py-5 text-center text-xs"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          color: "var(--text-muted)",
        }}
      >
        © {new Date().getFullYear()} Aurelle Jewellery. Handcrafted Luxury &amp; Hallmarked Fine Gold.
      </div>
    </footer>
  );
}
