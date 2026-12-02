import { THEME_COLOR_META, THEME_COLOR_ORDER } from "../../context/themeStore";
import { useStore } from "../../hooks/useStore";
import { useTheme } from "../../hooks/useTheme";
import { formatINR } from "../../utils/currency";
import JewelleryArtwork from "../../components/jewellery/JewelleryArtwork";

export default function LuxuryHero() {
  const { themeColor, setThemeColor } = useTheme();
  const { catalog, addToCart, setQuickViewItem, navigateTo } = useStore();

  // Spotlight a signature piece aligned with the active theme color
  const spotlightId =
    themeColor === "pink"
      ? "aur-ring-01"
      : themeColor === "purple"
        ? "aur-ring-04"
        : "aur-ear-03";
  const spotlight = catalog.find((item) => item.id === spotlightId) ?? catalog[0];

  return (
    <section className="relative isolate overflow-hidden">
      {/* Ambient theme + gold aura */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 78% 22%, var(--accent-glow), transparent 46%), radial-gradient(ellipse at 18% 80%, var(--accent-glow-secondary), transparent 42%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
        {/* Left Editorial Column */}
        <div>
          <div
            className="mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
              color: "var(--gold-text)",
              boxShadow: "0 4px 16px var(--gold-glow)",
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--accent-primary)" }} />
            Aurelle Maison · 2026 Collection
          </div>

          <h1
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ color: "var(--text-primary)" }}
          >
            Jewels woven from{" "}
            <span
              className="italic"
              style={{
                background:
                  "linear-gradient(120deg, var(--accent-primary), var(--gold-500), var(--accent-text))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              light &amp; gold.
            </span>
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Discover ethically sourced gemstones, luminous Akoya pearls, and hand-finished 18K &amp;
            22K gold silhouettes designed to celebrate every unforgettable chapter.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="/collections"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/collections");
              }}
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                boxShadow: "0 12px 28px var(--accent-shadow)",
              }}
            >
              Explore Collections <span>→</span>
            </a>
            <a
              href="/bespoke"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/bespoke");
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5"
              style={{
                border: "1.5px solid var(--gold-border-strong)",
                background: "var(--bg-surface)",
                color: "var(--gold-text)",
              }}
            >
              ✦ Bespoke Atelier
            </a>
          </div>

          {/* Interactive 3-Color Theme Palette Bar */}
          <div
            className="mt-9 inline-flex flex-wrap items-center gap-2.5 rounded-2xl px-4 py-3"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
            }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
              Atelier Palette:
            </span>
            {THEME_COLOR_ORDER.map((colorKey) => {
              const meta = THEME_COLOR_META[colorKey];
              const active = themeColor === colorKey;
              return (
                <button
                  key={colorKey}
                  type="button"
                  onClick={() => setThemeColor(colorKey)}
                  className="flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer"
                  style={{
                    background: active ? "var(--accent-soft-bg)" : "transparent",
                    color: active ? "var(--accent-text)" : "var(--text-secondary)",
                    border: active ? "1px solid var(--accent-soft-border)" : "1px solid transparent",
                  }}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      background: meta.swatch,
                      boxShadow: active ? `0 0 0 2px #fff, 0 0 0 3.5px ${meta.ring}` : "none",
                    }}
                  />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          {/* Trust assurances */}
          <div
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="flex items-center gap-1.5">
              <span style={{ color: "var(--gold-text)" }}>✦</span> GIA &amp; IGI Certified
            </span>
            <span className="flex items-center gap-1.5">
              <span style={{ color: "var(--gold-text)" }}>✦</span> Hallmarked 18K &amp; 22K Gold
            </span>
            <span className="flex items-center gap-1.5">
              <span style={{ color: "var(--gold-text)" }}>✦</span> 30-Day Complimentary Returns
            </span>
          </div>
        </div>

        {/* Right Column: Gold-Trimmed Featured Signature Card */}
        {spotlight && (
          <div className="relative mx-auto w-full max-w-md">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] blur-3xl"
              style={{ background: "var(--accent-glow)" }}
            />

            <div className="gold-card-frame relative overflow-hidden rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: "var(--gold-text)" }}
                  >
                    Signature Spotlight
                  </span>
                  <h2 className="font-display mt-0.5 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                    {spotlight.collection}
                  </h2>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{
                    border: "1px solid var(--gold-border)",
                    background: "var(--gold-soft-bg)",
                    color: "var(--gold-text)",
                  }}
                >
                  {spotlight.caratWeight}
                </span>
              </div>

              {/* Studio frame */}
              <div
                className="relative my-5 flex h-64 items-center justify-center rounded-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, var(--accent-soft-bg), var(--bg-surface-2) 80%)",
                  border: "1px solid var(--gold-border)",
                }}
              >
                <div className="animate-float-slow">
                  <JewelleryArtwork
                    artwork={spotlight.artwork}
                    metal={spotlight.metal}
                    gemTone={spotlight.gemTone}
                    className="h-52 w-52"
                  />
                </div>
                <span
                  className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-semibold"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--gold-border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {spotlight.metal}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                    {spotlight.name}
                  </h3>
                  <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                    {spotlight.gemstone}
                  </p>
                </div>
                <span className="font-display text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                  {formatINR(spotlight.price)}
                </span>
              </div>

              <div className="mt-5 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => addToCart(spotlight)}
                  className="flex-1 rounded-xl py-3 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
                  style={{
                    background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                    boxShadow: "0 8px 20px var(--accent-shadow)",
                  }}
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => setQuickViewItem(spotlight)}
                  className="rounded-xl px-4 py-3 text-xs font-semibold transition cursor-pointer"
                  style={{
                    border: "1px solid var(--gold-border-strong)",
                    background: "var(--bg-surface-2)",
                    color: "var(--gold-text)",
                  }}
                >
                  Customize
                </button>
              </div>
            </div>

            {/* Floating gold hallmark pill */}
            <div
              className="gold-card-frame absolute -bottom-4 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--gold-text)" }}>
                Certified Purity
              </p>
              <p className="font-display mt-0.5 text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                18K Gold &amp; VS1 Diamonds
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
