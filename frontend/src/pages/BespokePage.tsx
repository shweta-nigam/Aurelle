import { useMemo, useState, type FormEvent } from "react";
import JewelleryArtwork from "../components/jewellery/JewelleryArtwork";
import { useStore } from "../hooks/useStore";
import type { ArtworkKind, JewelleryItem, MetalFinish } from "../types/jewellery";
import { formatINR } from "../utils/currency";

const SILHOUETTES: {
  id: string;
  label: string;
  artwork: ArtworkKind;
  basePrice: number;
  weeks: string;
}[] = [
  { id: "Engagement Ring", label: "Solitaire Engagement Ring", artwork: "solitaire-ring", basePrice: 145000, weeks: "3–4 Weeks" },
  { id: "Bridal Parure", label: "Royal Polki Necklace Set", artwork: "choker-set", basePrice: 410000, weeks: "6–8 Weeks" },
  { id: "Chandelier Drops", label: "Chandelier Drop Earrings", artwork: "drop-earrings", basePrice: 175000, weeks: "3–5 Weeks" },
  { id: "Heritage Kada", label: "22K Celestial Kada / Bangle", artwork: "celestial-bangle", basePrice: 195000, weeks: "4–5 Weeks" },
  { id: "Heirloom Redesign", label: "Eternity / Halo Redesign", artwork: "halo-ring", basePrice: 125000, weeks: "3–4 Weeks" },
];

const METALS: { metal: MetalFinish; multiplier: number }[] = [
  { metal: "18K Rose Gold", multiplier: 1.0 },
  { metal: "18K Yellow Gold", multiplier: 1.04 },
  { metal: "22K Heritage Gold", multiplier: 1.18 },
  { metal: "Platinum", multiplier: 1.24 },
];

const GEM_CHOICES: {
  label: string;
  gemTone: JewelleryItem["gemTone"];
  premium: number;
}[] = [
  { label: "Pink Morganite & Diamonds", gemTone: "pink", premium: 35000 },
  { label: "F-VS1 Certified Diamond", gemTone: "diamond", premium: 95000 },
  { label: "Ceylon Blue Sapphire", gemTone: "blue", premium: 75000 },
  { label: "Royal Amethyst / Tanzanite", gemTone: "purple", premium: 45000 },
  { label: "Akoya & South Sea Pearls", gemTone: "pearl", premium: 40000 },
];

const CARAT_TIERS: { label: string; factor: number }[] = [
  { label: "1.0 – 1.5 ct (Delicate)", factor: 1.0 },
  { label: "2.0 – 3.0 ct (Signature)", factor: 1.38 },
  { label: "4.0+ ct (Imperial)", factor: 1.85 },
];

const CLIENT_NOTES = [
  {
    quote:
      "My fiancé and I designed a blush morganite ring in 18K rose gold with Aurelle's gemologist over video — the wax model and final diamond gallery took our breath away.",
    author: "Ananya & Rohan M.",
    city: "Mumbai",
  },
  {
    quote:
      "They transformed my grandmother's antique 22K gold bangles into a Polki reception choker set while preserving every original hallmark.",
    author: "Meera K.",
    city: "Jaipur",
  },
  {
    quote:
      "Transparent INR pricing, GIA certificates in hand, and insured white-glove delivery right to our doorstep.",
    author: "Kavya S.",
    city: "Bengaluru",
  },
];

export default function BespokePage() {
  const { showToast, navigateTo } = useStore();

  // Interactive studio state
  const [silhouetteId, setSilhouetteId] = useState(SILHOUETTES[0].id);
  const [selectedMetal, setSelectedMetal] = useState<MetalFinish>("18K Rose Gold");
  const [selectedGemIdx, setSelectedGemIdx] = useState(0);
  const [caratIdx, setCaratIdx] = useState(1);

  // Consultation form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeSilhouette = SILHOUETTES.find((s) => s.id === silhouetteId) ?? SILHOUETTES[0];
  const activeMetalObj = METALS.find((m) => m.metal === selectedMetal) ?? METALS[0];
  const activeGem = GEM_CHOICES[selectedGemIdx];
  const activeCarat = CARAT_TIERS[caratIdx];

  const { estimateMin, estimateMax } = useMemo(() => {
    const raw =
      (activeSilhouette.basePrice + activeGem.premium) *
      activeMetalObj.multiplier *
      activeCarat.factor;
    const rounded = Math.round(raw / 5000) * 5000;
    return {
      estimateMin: rounded,
      estimateMax: Math.round((rounded * 1.15) / 5000) * 5000,
    };
  }, [activeSilhouette, activeGem, activeMetalObj, activeCarat]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const refCode = `BSP-${Math.floor(10000 + Math.random() * 90000)}`;
    const summaryNote = `${activeSilhouette.label} · ${selectedMetal} · ${activeGem.label} · ${activeCarat.label}${notes ? ` | ${notes}` : ""}`;
    const apiBase = import.meta.env.VITE_API_URL as string | undefined;

    if (apiBase) {
      try {
        await fetch(`${apiBase}/api/v1/orders/bespoke`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            interest: silhouetteId,
            notes: `${phone ? `Phone: ${phone} | ` : ""}${summaryNote}`,
          }),
        });
      } catch {
        // graceful offline fallback
      }
    }

    setSubmittedRef(refCode);
    showToast(`Bespoke consultation ${refCode} confirmed`);
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
  };

  return (
    <div style={{ background: "var(--bg-base)" }}>
      {/* Framed Invitation Banner */}
      <section className="px-5 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div
          className="gold-card-frame mx-auto max-w-7xl rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
          style={{
            background:
              "linear-gradient(135deg, var(--accent-gradient-from), var(--accent-gradient-via), var(--accent-gradient-to)) padding-box, linear-gradient(135deg, #f6e3a8 0%, #d4af37 48%, #b58c21 100%) border-box",
          }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.26em]"
            style={{ color: "var(--gold-text)" }}
          >
            ✦ Private Commissioning Salon
          </p>
          <h1
            className="font-display mx-auto mt-3 max-w-3xl text-4xl font-semibold leading-[1.06] sm:text-6xl"
            style={{ color: "var(--text-primary)" }}
          >
            Design a{" "}
            <span className="italic" style={{ color: "var(--accent-text)" }}>
              one-of-a-kind heirloom
            </span>
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Co-create bespoke engagement solitaires, bridal Polki parures, or heirloom gold
            redesigns with our master gemologists. Preview your silhouette and Indian Rupee
            investment below before reserving a private salon appointment.
          </p>
        </div>
      </section>

      {/* Interactive Bespoke Studio + Live INR Estimator */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Configurator Controls */}
          <div className="gold-card-frame rounded-3xl p-6 sm:p-8">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent-text)" }}
            >
              Step 1 · Configure Your Vision
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Bespoke Estimate Studio
            </h2>

            {/* Silhouette */}
            <div className="mt-6">
              <label className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                Jewellery Silhouette
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {SILHOUETTES.map((item) => {
                  const active = item.id === silhouetteId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSilhouetteId(item.id)}
                      className="rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition cursor-pointer"
                      style={{
                        border: active
                          ? "1.5px solid var(--gold-border-strong)"
                          : "1px solid var(--border-mid)",
                        background: active ? "var(--accent-soft-bg)" : "var(--bg-surface-2)",
                        color: active ? "var(--accent-text)" : "var(--text-secondary)",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Metal */}
            <div className="mt-6">
              <label className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                Precious Metal
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {METALS.map((m) => {
                  const active = m.metal === selectedMetal;
                  return (
                    <button
                      key={m.metal}
                      type="button"
                      onClick={() => setSelectedMetal(m.metal)}
                      className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer"
                      style={{
                        background: active ? "var(--gold-soft-bg)" : "var(--bg-surface-2)",
                        color: active ? "var(--gold-text)" : "var(--text-secondary)",
                        border: active
                          ? "1.5px solid var(--gold-border-strong)"
                          : "1px solid var(--border-mid)",
                      }}
                    >
                      {m.metal}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Gemstone */}
            <div className="mt-6">
              <label className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                Center Gemstone
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {GEM_CHOICES.map((gem, idx) => {
                  const active = idx === selectedGemIdx;
                  return (
                    <button
                      key={gem.label}
                      type="button"
                      onClick={() => setSelectedGemIdx(idx)}
                      className="rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer"
                      style={{
                        background: active ? "var(--accent-primary)" : "var(--bg-surface-2)",
                        color: active ? "#ffffff" : "var(--text-secondary)",
                        border: active ? "1px solid transparent" : "1px solid var(--border-mid)",
                      }}
                    >
                      {gem.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Carat Tier */}
            <div className="mt-6">
              <label className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                Carat Presence
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {CARAT_TIERS.map((tier, idx) => {
                  const active = idx === caratIdx;
                  return (
                    <button
                      key={tier.label}
                      type="button"
                      onClick={() => setCaratIdx(idx)}
                      className="rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer"
                      style={{
                        border: active
                          ? "1.5px solid var(--accent-primary)"
                          : "1px solid var(--border-mid)",
                        background: active ? "var(--accent-soft-bg)" : "var(--bg-surface-2)",
                        color: active ? "var(--accent-text)" : "var(--text-secondary)",
                      }}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Studio Preview Box */}
            <div
              className="mt-7 flex flex-col items-center gap-4 rounded-2xl p-5 sm:flex-row"
              style={{
                border: "1px solid var(--gold-border)",
                background: "radial-gradient(circle at 20% 50%, var(--accent-soft-bg), var(--bg-surface-2))",
              }}
            >
              <JewelleryArtwork
                artwork={activeSilhouette.artwork}
                metal={selectedMetal}
                gemTone={activeGem.gemTone}
                className="h-32 w-32 shrink-0"
              />
              <div className="flex-1 text-center sm:text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--gold-text)" }}>
                  Estimated Commission Investment
                </p>
                <p className="font-display mt-1 text-2xl font-bold sm:text-3xl" style={{ color: "var(--text-primary)" }}>
                  {formatINR(estimateMin)} – {formatINR(estimateMax)}
                </p>
                <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                  Crafting Timeline: <strong>{activeSilhouette.weeks}</strong> · Includes 3D CAD &amp; Wax Proof
                </p>
              </div>
            </div>
          </div>

          {/* Right Private Appointment Form */}
          <div className="gold-card-frame flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--gold-text)" }}
              >
                Step 2 · Reserve Your Consultation
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Book a Private Gemologist
              </h2>
              <p className="mt-2 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
                Available in-salon across Mumbai, New Delhi &amp; Bengaluru, or via private video
                appointment worldwide.
              </p>

              {submittedRef ? (
                <div
                  className="mt-6 rounded-2xl p-6 text-center"
                  style={{
                    border: "1.5px solid var(--gold-border-strong)",
                    background: "var(--bg-surface-2)",
                  }}
                >
                  <p className="text-2xl" style={{ color: "var(--gold-text)" }}>
                    ✦
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                    Appointment Reserved
                  </h3>
                  <p className="mt-2 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
                    Reference <strong style={{ color: "var(--accent-text)" }}>{submittedRef}</strong> has been logged
                    for your custom {activeSilhouette.label} in {selectedMetal}. Our senior salon
                    director will reach out within 24 hours.
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-full px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                      style={{ background: "var(--accent-primary)" }}
                    >
                      New Request
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo("/collections")}
                      className="rounded-full px-5 py-2 text-xs font-semibold cursor-pointer"
                      style={{
                        border: "1px solid var(--gold-border)",
                        color: "var(--gold-text)",
                      }}
                    >
                      Explore Vault
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div
                    className="rounded-xl p-3 text-xs"
                    style={{
                      background: "var(--bg-surface-2)",
                      border: "1px solid var(--gold-border)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span className="font-semibold" style={{ color: "var(--accent-text)" }}>
                      Selected Brief:
                    </span>{" "}
                    {activeSilhouette.label} in {selectedMetal} with {activeGem.label} ({activeCarat.label})
                  </div>

                  <div>
                    <label htmlFor="bespoke-name" className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                      Full Name
                    </label>
                    <input
                      id="bespoke-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav & Diya Sharma"
                      className="mt-1.5 w-full rounded-xl px-4 py-2.5 text-xs outline-none"
                      style={{
                        border: "1px solid var(--border-mid)",
                        background: "var(--bg-base)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bespoke-email" className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                        Email Address
                      </label>
                      <input
                        id="bespoke-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl px-4 py-2.5 text-xs outline-none"
                        style={{
                          border: "1px solid var(--border-mid)",
                          background: "var(--bg-base)",
                          color: "var(--text-primary)",
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="bespoke-phone" className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                        WhatsApp / Phone (Optional)
                      </label>
                      <input
                        id="bespoke-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-xl px-4 py-2.5 text-xs outline-none"
                        style={{
                          border: "1px solid var(--border-mid)",
                          background: "var(--bg-base)",
                          color: "var(--text-primary)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bespoke-notes" className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                      Celebration Date, Engraving or Inspiration
                    </label>
                    <textarea
                      id="bespoke-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share preferred ring size, heirloom stones to reset, or target wedding date..."
                      className="mt-1.5 w-full rounded-xl px-4 py-2.5 text-xs outline-none"
                      style={{
                        border: "1px solid var(--border-mid)",
                        background: "var(--bg-base)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl py-3.5 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                      boxShadow: "0 10px 24px var(--accent-shadow)",
                    }}
                  >
                    Request Private Consultation ✦
                  </button>
                </form>
              )}
            </div>

            <div
              className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-4 text-[11px]"
              style={{ borderTop: "1px solid var(--border-subtle)", color: "var(--text-muted)" }}
            >
              <span>✦ Complimentary CAD Render</span>
              <span>✦ Zero Consultation Fee</span>
              <span>✦ Insured Pan-India Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section
        className="py-14 sm:py-20"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          background: "var(--bg-surface-2)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
              Salon Stories
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-4xl" style={{ color: "var(--text-primary)" }}>
              Cherished Commissions
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CLIENT_NOTES.map((item) => (
              <blockquote key={item.author} className="gold-card-frame rounded-2xl p-6">
                <p className="text-xs" style={{ color: "var(--gold-text)" }}>
                  ★★★★★
                </p>
                <p className="mt-3 text-xs leading-6 italic sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                  “{item.quote}”
                </p>
                <footer className="mt-4 text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                  {item.author} · <span style={{ color: "var(--accent-text)" }}>{item.city}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
