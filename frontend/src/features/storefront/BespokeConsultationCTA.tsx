import { useState, type FormEvent } from "react";
import { useStore } from "../../hooks/useStore";

export default function BespokeConsultationCTA() {
  const { showToast, navigateTo } = useStore();
  const [openForm, setOpenForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Engagement Ring");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const apiBase = import.meta.env.VITE_API_URL as string | undefined;
    if (apiBase) {
      try {
        await fetch(`${apiBase}/api/v1/orders/bespoke`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, interest, notes }),
        });
      } catch {
        // graceful offline fallback
      }
    }
    showToast("Bespoke atelier appointment requested");
    setOpenForm(false);
    setName("");
    setEmail("");
    setNotes("");
  };

  return (
    <section id="bespoke" className="px-5 py-16 sm:px-8 sm:py-24" style={{ background: "var(--bg-base)" }}>
      <div
        className="gold-card-frame relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16"
        style={{
          background:
            "linear-gradient(135deg, var(--accent-gradient-from), var(--accent-gradient-via), var(--accent-gradient-to)) padding-box, linear-gradient(135deg, #f6e3a8 0%, #d4af37 45%, #b58c21 100%) border-box",
        }}
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--gold-text)" }}>
              ✦ Private Atelier Service
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
              Commission a{" "}
              <span className="italic" style={{ color: "var(--accent-text)" }}>
                one-of-a-kind heirloom.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 sm:text-base" style={{ color: "var(--text-secondary)" }}>
              Book a complimentary consultation with our master gemologists to design custom engagement rings, bridal parures, or bespoke gemstone pendants.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setOpenForm((prev) => !prev)}
              className="rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-95 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                boxShadow: "0 10px 24px var(--accent-shadow)",
              }}
            >
              {openForm ? "Close Form" : "Book Private Styling ✦"}
            </button>
            <a
              href="/collections"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/collections");
              }}
              className="rounded-full px-6 py-3.5 text-sm font-semibold transition"
              style={{
                border: "1.5px solid var(--gold-border-strong)",
                background: "var(--bg-surface)",
                color: "var(--gold-text)",
              }}
            >
              Explore Collections
            </a>
          </div>
        </div>

        {openForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 grid gap-4 rounded-2xl p-6 sm:grid-cols-2"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
            }}
          >
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Full Name"
              className="rounded-xl px-4 py-2.5 text-xs outline-none"
              style={{ border: "1px solid var(--border-mid)", background: "var(--bg-base)" }}
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="rounded-xl px-4 py-2.5 text-xs outline-none"
              style={{ border: "1px solid var(--border-mid)", background: "var(--bg-base)" }}
            />
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="rounded-xl px-4 py-2.5 text-xs outline-none"
              style={{ border: "1px solid var(--border-mid)", background: "var(--bg-base)" }}
            >
              <option value="Engagement Ring">Custom Engagement Ring</option>
              <option value="Bridal Parure">Bridal Necklace &amp; Earrings Set</option>
              <option value="Heirloom Redesign">Heirloom Gold Redesign</option>
              <option value="Gifting Concierge">Milestone Gifting Concierge</option>
            </select>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferred gemstone (Pink Morganite, Amethyst, Sapphire...)"
              className="rounded-xl px-4 py-2.5 text-xs outline-none"
              style={{ border: "1px solid var(--border-mid)", background: "var(--bg-base)" }}
            />
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="rounded-full px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                style={{ background: "var(--accent-primary)" }}
              >
                Request Consultation
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
