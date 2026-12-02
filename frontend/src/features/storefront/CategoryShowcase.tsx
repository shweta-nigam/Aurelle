import JewelleryArtwork from "../../components/jewellery/JewelleryArtwork";
import { useStore } from "../../hooks/useStore";
import type { ArtworkKind, JewelleryCategory, JewelleryItem, MetalFinish } from "../../types/jewellery";

const CATEGORIES: {
  category: Exclude<JewelleryCategory, "All">;
  subtitle: string;
  artwork: ArtworkKind;
  metal: MetalFinish;
  gemTone: JewelleryItem["gemTone"];
}[] = [
  {
    category: "Rings",
    subtitle: "Solitaires & Halos",
    artwork: "solitaire-ring",
    metal: "18K Rose Gold",
    gemTone: "pink",
  },
  {
    category: "Necklaces",
    subtitle: "Pearls & Pendants",
    artwork: "pearl-necklace",
    metal: "18K Yellow Gold",
    gemTone: "pearl",
  },
  {
    category: "Earrings",
    subtitle: "Drops, Studs & Hoops",
    artwork: "drop-earrings",
    metal: "Platinum",
    gemTone: "blue",
  },
  {
    category: "Bracelets",
    subtitle: "Tennis & Bangles",
    artwork: "tennis-bracelet",
    metal: "18K Yellow Gold",
    gemTone: "diamond",
  },
  {
    category: "Bridal",
    subtitle: "Heirloom Sets & Tiaras",
    artwork: "bridal-tiara",
    metal: "22K Heritage Gold",
    gemTone: "purple",
  },
];

export default function CategoryShowcase() {
  const { activeCategory, setActiveCategory, catalog } = useStore();

  const handleSelect = (category: Exclude<JewelleryCategory, "All">) => {
    setActiveCategory(category);
    document.getElementById("boutique")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="collections"
      className="py-14 sm:py-20"
      style={{
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--bg-surface-2)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
              Curated Categories
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-4xl" style={{ color: "var(--text-primary)" }}>
              Explore by Silhouette
            </h2>
          </div>
          <p className="max-w-md text-xs leading-6 sm:text-sm" style={{ color: "var(--text-secondary)" }}>
            Select a silhouette to filter the boutique below — every piece framed in our signature champagne-gold finish.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((entry) => {
            const count = catalog.filter((item) => item.category === entry.category).length;
            const isSelected = activeCategory === entry.category;
            return (
              <button
                key={entry.category}
                type="button"
                onClick={() => handleSelect(entry.category)}
                className="gold-card-frame group flex flex-col items-center rounded-2xl p-4 text-center cursor-pointer"
                style={{
                  outline: isSelected ? "2px solid var(--accent-primary)" : "none",
                  outlineOffset: "3px",
                }}
              >
                <div
                  className="flex h-24 w-24 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: "radial-gradient(circle, var(--accent-soft-bg), transparent 72%)",
                  }}
                >
                  <JewelleryArtwork
                    artwork={entry.artwork}
                    metal={entry.metal}
                    gemTone={entry.gemTone}
                    className="h-20 w-20"
                  />
                </div>
                <h3 className="font-display mt-3 text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                  {entry.category}
                </h3>
                <p className="mt-0.5 text-[11px]" style={{ color: "var(--text-secondary)" }}>
                  {entry.subtitle}
                </p>
                <span
                  className="mt-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                  style={{
                    background: "var(--gold-soft-bg)",
                    color: "var(--gold-text)",
                    border: "1px solid var(--gold-border)",
                  }}
                >
                  {count} {count === 1 ? "Piece" : "Pieces"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
