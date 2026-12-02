import { useMemo } from "react";
import JewelleryCard from "../../components/jewellery/JewelleryCard";
import { useStore } from "../../hooks/useStore";
import type { JewelleryCategory, MetalFinish, SortOption } from "../../types/jewellery";

const CATEGORY_TABS: JewelleryCategory[] = [
  "All",
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Bridal",
];

const METAL_FILTERS: ("All" | MetalFinish)[] = [
  "All",
  "18K Rose Gold",
  "18K Yellow Gold",
  "22K Heritage Gold",
  "Platinum",
];

export default function JewelleryCatalog({ previewLimit }: { previewLimit?: number }) {
  const {
    catalog,
    activeCategory,
    setActiveCategory,
    activeMetal,
    setActiveMetal,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    navigateTo,
  } = useStore();

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = catalog.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const matchesMetal =
        activeMetal === "All" ||
        item.metal === activeMetal ||
        item.availableMetals.includes(activeMetal);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.gemstone.toLowerCase().includes(query) ||
        item.collection.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCat && matchesMetal && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating-desc") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [catalog, activeCategory, activeMetal, searchQuery, sortBy]);

  return (
    <section id="boutique" className="py-16 sm:py-24" style={{ background: "var(--bg-base)" }}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-text)" }}>
              The Aurelle Boutique
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl" style={{ color: "var(--text-primary)" }}>
              Fine Jewellery Collection
            </h2>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gemstone, ring, pearl..."
              aria-label="Filter boutique items"
              className="w-full rounded-full px-4 py-2 text-xs outline-none sm:w-60"
              style={{
                border: "1px solid var(--gold-border)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort jewellery"
              className="rounded-full px-4 py-2 text-xs font-medium outline-none cursor-pointer"
              style={{
                border: "1px solid var(--gold-border)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High (₹)</option>
              <option value="price-desc">Price: High to Low (₹)</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORY_TABS.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className="rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer"
                style={{
                  background: active
                    ? "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))"
                    : "var(--bg-surface)",
                  color: active ? "#ffffff" : "var(--text-secondary)",
                  border: active ? "1px solid transparent" : "1px solid var(--gold-border)",
                  boxShadow: active ? "0 6px 16px var(--accent-shadow)" : "none",
                }}
              >
                {category === "All" ? "All Pieces" : category}
              </button>
            );
          })}
        </div>

        {/* Metal Filter Row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
              Metal:
            </span>
            {METAL_FILTERS.map((metal) => {
              const active = activeMetal === metal;
              return (
                <button
                  key={metal}
                  type="button"
                  onClick={() => setActiveMetal(metal)}
                  className="rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer"
                  style={{
                    background: active ? "var(--gold-soft-bg)" : "transparent",
                    color: active ? "var(--gold-text)" : "var(--text-secondary)",
                    border: active ? "1px solid var(--gold-border-strong)" : "1px solid var(--border-subtle)",
                  }}
                >
                  {metal}
                </button>
              );
            })}
          </div>

          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Showing <strong style={{ color: "var(--text-primary)" }}>{filteredItems.length}</strong>{" "}
            {filteredItems.length === 1 ? "treasure" : "treasures"}
          </p>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div
            className="gold-card-frame mt-10 rounded-3xl p-12 text-center"
          >
            <p className="font-display text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
              No matching pieces found
            </p>
            <p className="mt-2 text-xs" style={{ color: "var(--text-secondary)" }}>
              Try clearing your search or selecting another metal finish.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setActiveMetal("All");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              style={{ background: "var(--accent-primary)" }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {(previewLimit ? filteredItems.slice(0, previewLimit) : filteredItems).map((item) => (
                <JewelleryCard key={item.id} item={item} />
              ))}
            </div>
            {previewLimit && filteredItems.length > previewLimit && (
              <div className="mt-10 text-center">
                <a
                  href="/collections"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo("/collections");
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold text-white transition hover:-translate-y-0.5"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                    boxShadow: "0 10px 24px var(--accent-shadow)",
                  }}
                >
                  Explore All {catalog.length} Pieces &amp; Advanced Sorting →
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
