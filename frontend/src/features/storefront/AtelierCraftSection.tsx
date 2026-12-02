const atelierPillars = [
  {
    number: "01",
    title: "Ethically Sourced Gemstones",
    description:
      "Every morganite, sapphire, amethyst, and VS1 diamond is hand-selected for fire and accompanied by independent GIA or IGI certification.",
  },
  {
    number: "02",
    title: "Hallmarked 18K & 22K Gold",
    description:
      "Forged in recycled precious alloys with mirror-polished interiors, reinforced settings, and heirloom-grade durability.",
  },
  {
    number: "03",
    title: "Lifetime Atelier Care",
    description:
      "Enjoy complimentary annual ultrasonic cleaning, prong inspections, and first-year resizing at any Aurelle salon.",
  },
];

export default function AtelierCraftSection() {
  return (
    <section
      id="atelier"
      className="py-16 sm:py-24"
      style={{
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--bg-surface-2)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
            The Aurelle Promise
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
            Craftsmanship destined to{" "}
            <span className="italic" style={{ color: "var(--gold-text)" }}>
              outlive trends.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-7 sm:text-base" style={{ color: "var(--text-secondary)" }}>
            Behind every gold-kissed silhouette sits forty hours of sketching, wax carving, and microscope stone-setting by master artisans.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {atelierPillars.map((pillar) => (
            <article key={pillar.number} className="gold-card-frame rounded-2xl p-7">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  border: "1px solid var(--gold-border-strong)",
                  background: "var(--gold-soft-bg)",
                  color: "var(--gold-text)",
                }}
              >
                {pillar.number}
              </span>
              <h3 className="font-display mt-6 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                {pillar.title}
              </h3>
              <p className="mt-3 text-xs leading-6 sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
