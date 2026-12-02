import { useMemo, useState } from "react";
import JewelleryArtwork from "../components/jewellery/JewelleryArtwork";
import JewelleryCard from "../components/jewellery/JewelleryCard";
import { useStore } from "../hooks/useStore";
import type {
  JewelleryCategory,
  JewelleryItem,
  MetalFinish,
  SortOption,
} from "../types/jewellery";
import { formatINR } from "../utils/currency";

type PriceRangeId = "all" | "under-175k" | "175k-300k" | "above-300k";
type GemToneFilter = "all" | JewelleryItem["gemTone"];
type BadgeFilter = "All" | NonNullable<JewelleryItem["badge"]>;

const SUB_NAV_CATEGORIES: {
  id: JewelleryCategory;
  label: string;
  tagline: string;
  glyph: string;
}[] = [
  {
    id: "All",
    label: "All Jewellery",
    tagline: "Complete vault of hallmarked 18K, 22K gold & platinum creations",
    glyph: "✦",
  },
  {
    id: "Rings",
    label: "Rings",
    tagline: "Cathedral solitaires, cushion halos & milgrain eternity bands",
    glyph: "◈",
  },
  {
    id: "Necklaces",
    label: "Necklaces",
    tagline: "Silk-knotted Akoya pearl collars, medallions & rose quartz chokers",
    glyph: "✧",
  },
  {
    id: "Earrings",
    label: "Earrings",
    tagline: "Ceylon sapphire chandelier drops, tourmaline studs & pavé hoops",
    glyph: "❖",
  },
  {
    id: "Bracelets",
    label: "Bracelets",
    tagline: "Liquid-diamond tennis ribbons & hand-hammered heritage kadas",
    glyph: "◎",
  },
  {
    id: "Bridal",
    label: "Bridal",
    tagline: "Maharani Polki parures, platinum eternity bands & royal crowns",
    glyph: "♛",
  },
];

const METAL_OPTIONS: ("All" | MetalFinish)[] = [
  "All",
  "Platinum",
  "22K Heritage Gold",
  "18K Yellow Gold",
  "18K Rose Gold",
];

const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: "all", label: "All Prices" },
  { id: "under-175k", label: "Under ₹1,75,000" },
  { id: "175k-300k", label: "₹1,75,000 – ₹3,00,000" },
  { id: "above-300k", label: "Above ₹3,00,000" },
];

const GEMSTONE_OPTIONS: { id: GemToneFilter; label: string; dot: string }[] = [
  { id: "all", label: "All Gemstones", dot: "linear-gradient(135deg, #f472b6, #d4af37)" },
  { id: "diamond", label: "Diamonds", dot: "#e2e8f0" },
  { id: "pink", label: "Morganite & Tourmaline", dot: "#f472b6" },
  { id: "blue", label: "Sapphires", dot: "#3b82f6" },
  { id: "purple", label: "Amethyst & Tanzanite", dot: "#a855f7" },
  { id: "pearl", label: "Akoya & South Sea Pearls", dot: "#f5ebe0" },
];

const BADGE_OPTIONS: BadgeFilter[] = [
  "All",
  "Bestseller",
  "New Arrival",
  "Limited Edition",
  "Atelier Exclusive",
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Sort: Featured Curation" },
  { value: "price-asc", label: "Price: Low to High (₹)" },
  { value: "price-desc", label: "Price: High to Low (₹)" },
  { value: "material-purity", label: "Material Purity (PT950 → 22K → 18K)" },
  { value: "carat-desc", label: "Carat Weight: High to Low" },
  { value: "rating-desc", label: "Highest Rated" },
  { value: "popular", label: "Most Reviewed" },
  { value: "name-asc", label: "Alphabetical: A – Z" },
];

const METAL_PURITY_RANK: Record<MetalFinish, number> = {
  Platinum: 1,
  "22K Heritage Gold": 2,
  "18K Yellow Gold": 3,
  "18K Rose Gold": 4,
};

function parseCarat(carat: string): number {
  const num = parseFloat(carat);
  return Number.isNaN(num) ? 0 : num;
}

export default function CollectionsPage() {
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
    addToCart,
    setQuickViewItem,
    wishlistIds,
    toggleWishlist,
  } = useStore();

  const [priceRange, setPriceRange] = useState<PriceRangeId>("all");
  const [gemTone, setGemTone] = useState<GemToneFilter>("all");
  const [activeCollectionLine, setActiveCollectionLine] = useState<string>("All");
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>("All");
  const [viewMode, setViewMode] = useState<"grid" | "editorial">("grid");

  const collectionLines = useMemo(() => {
    const unique = Array.from(new Set(catalog.map((item) => item.collection)));
    return ["All", ...unique];
  }, [catalog]);

  const activeCategoryMeta =
    SUB_NAV_CATEGORIES.find((entry) => entry.id === activeCategory) ?? SUB_NAV_CATEGORIES[0];

  const handleCategorySwitch = (cat: JewelleryCategory) => {
    setActiveCategory(cat);
    const nextUrl =
      cat === "All" ? "/collections" : `/collections?category=${encodeURIComponent(cat)}`;
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.replaceState({}, "", nextUrl);
    }
  };

  const resetAllFilters = () => {
    handleCategorySwitch("All");
    setActiveMetal("All");
    setPriceRange("all");
    setGemTone("all");
    setActiveCollectionLine("All");
    setBadgeFilter("All");
    setSearchQuery("");
    setSortBy("featured");
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = catalog.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const matchesMetal =
        activeMetal === "All" ||
        item.metal === activeMetal ||
        item.availableMetals.includes(activeMetal);
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-175k" && item.price < 175000) ||
        (priceRange === "175k-300k" && item.price >= 175000 && item.price <= 300000) ||
        (priceRange === "above-300k" && item.price > 300000);
      const matchesGem = gemTone === "all" || item.gemTone === gemTone;
      const matchesLine =
        activeCollectionLine === "All" || item.collection === activeCollectionLine;
      const matchesBadge = badgeFilter === "All" || item.badge === badgeFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.gemstone.toLowerCase().includes(query) ||
        item.collection.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.metal.toLowerCase().includes(query);

      return (
        matchesCat &&
        matchesMetal &&
        matchesPrice &&
        matchesGem &&
        matchesLine &&
        matchesBadge &&
        matchesQuery
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "material-purity":
        sorted.sort(
          (a, b) =>
            METAL_PURITY_RANK[a.metal] - METAL_PURITY_RANK[b.metal] || b.price - a.price
        );
        break;
      case "carat-desc":
        sorted.sort((a, b) => parseCarat(b.caratWeight) - parseCarat(a.caratWeight));
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "popular":
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [
    catalog,
    activeCategory,
    activeMetal,
    priceRange,
    gemTone,
    activeCollectionLine,
    badgeFilter,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (activeCategory !== "All" ? 1 : 0) +
    (activeMetal !== "All" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    (gemTone !== "all" ? 1 : 0) +
    (activeCollectionLine !== "All" ? 1 : 0) +
    (badgeFilter !== "All" ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  return (
    <div style={{ background: "var(--bg-base)" }}>
      {/* Fancy Royal Arch Collections Header */}
      <section
        className="relative isolate overflow-hidden py-14 sm:py-20"
        style={{
          background:
            "linear-gradient(180deg, var(--accent-gradient-from) 0%, var(--accent-gradient-via) 48%, var(--bg-base) 100%)",
          borderBottom: "1px solid var(--gold-border)",
        }}
      >
        {/* Decorative diamond lattice watermark */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--gold-glow), transparent 38%), radial-gradient(circle at 82% 28%, var(--accent-glow), transparent 42%)",
          }}
        />

        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[14px] font-semibold tracking-[0.16em]"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
              color: "var(--text-muted)",
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/");
              }}
              className="transition hover:underline"
              style={{ color: "var(--accent-text)" }}
            >
              HOME
            </a>
            <span style={{ color: "var(--gold-text)" }}>✦</span>
            <span style={{ color: "var(--text-primary)" }}>COLLECTIONS</span>
            {activeCategory !== "All" && (
              <>
                <span style={{ color: "var(--gold-text)" }}>✦</span>
                <span style={{ color: "var(--gold-text)" }}>
                  {activeCategory.toUpperCase()}
                </span>
              </>
            )}
          </nav>

          <h1
            className="font-display mx-auto max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-6xl"
            style={{ color: "var(--text-primary)" }}
          >
            The Aurelle{" "}
            <span className="gold-text-gradient italic">
              {activeCategory === "All" ? "Grand Collections" : `${activeCategory} Gallery`}
            </span>
          </h1>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            {activeCategoryMeta.tagline}. Sort effortlessly by price in Indian Rupees, precious
            metal purity, carat weight, or gemstone hue.
          </p>

          {/* Luxury Vault Summary Ribbon */}
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
            <div
              className="gold-card-frame rounded-2xl px-3 py-3 sm:px-5"
            >
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--gold-text)" }}>
                Curated Vault
              </p>
              <p className="font-display mt-1 text-xl font-bold sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                {catalog.length} Pieces
              </p>
            </div>
            <div className="gold-card-frame rounded-2xl px-3 py-3 sm:px-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--gold-text)" }}>
                Starting From
              </p>
              <p className="font-display mt-1 text-xl font-bold sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                {formatINR(Math.min(...catalog.map((i) => i.price)))}
              </p>
            </div>
            <div className="gold-card-frame rounded-2xl px-3 py-3 sm:px-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--gold-text)" }}>
                Precious Metals
              </p>
              <p className="font-display mt-1 text-xl font-bold sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                18K · 22K · PT950
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Sub-Navigation Bar */}
      <div
        className="sticky top-[102px] z-30 backdrop-blur-xl sm:top-[108px]"
        style={{
          borderBottom: "1px solid var(--gold-border)",
          background: "color-mix(in srgb, var(--bg-surface) 92%, transparent)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Sub-Nav Jewellery Type Tabs */}
          <nav aria-label="Jewellery categories sub-navigation" className="flex flex-wrap items-center gap-2">
            {SUB_NAV_CATEGORIES.map((cat) => {
              const count =
                cat.id === "All"
                  ? catalog.length
                  : catalog.filter((item) => item.category === cat.id).length;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySwitch(cat.id)}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer"
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))"
                      : "var(--bg-surface-2)",
                    color: isActive ? "#ffffff" : "var(--text-secondary)",
                    border: isActive
                      ? "1px solid transparent"
                      : "1px solid var(--gold-border)",
                    boxShadow: isActive ? "0 6px 16px var(--accent-shadow)" : "none",
                  }}
                >
                  <span>{cat.glyph}</span>
                  <span>{cat.label}</span>
                  <span
                    className="rounded-full px-1.5 py-0.5 text-[13px]"
                    style={{
                      background: isActive ? "rgba(255,255,255,0.22)" : "var(--gold-soft-bg)",
                      color: isActive ? "#ffffff" : "var(--gold-text)",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Quick Sort & View Switch */}
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort jewellery collection"
              className="rounded-full px-4 py-2 text-xs font-semibold outline-none cursor-pointer"
              style={{
                border: "1.5px solid var(--gold-border-strong)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <div
              className="inline-flex rounded-full p-0.5"
              style={{ border: "1px solid var(--gold-border)", background: "var(--bg-surface-2)" }}
              role="group"
              aria-label="Layout view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className="rounded-full px-3 py-1 text-[14px] font-semibold cursor-pointer"
                style={{
                  background: viewMode === "grid" ? "var(--bg-surface)" : "transparent",
                  color: viewMode === "grid" ? "var(--accent-text)" : "var(--text-muted)",
                }}
              >
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                className="rounded-full px-3 py-1 text-[14px] font-semibold cursor-pointer"
                style={{
                  background: viewMode === "editorial" ? "var(--bg-surface)" : "transparent",
                  color: viewMode === "editorial" ? "var(--accent-text)" : "var(--text-muted)",
                }}
              >
                Editorial
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Multi-Basis Controls + Results */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Multi-basis Filter Panel */}
        <div
          className="gold-card-frame rounded-3xl p-5 sm:p-6"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Search & Collection Line */}
            <div className="space-y-3 lg:col-span-4">
              <label
                htmlFor="collections-search"
                className="block text-[14px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--gold-text)" }}
              >
                Search &amp; Signature Line
              </label>
              <input
                id="collections-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Polki, Sapphire, 22K, Solitaire..."
                className="w-full rounded-xl px-4 py-2.5 text-xs outline-none"
                style={{
                  border: "1px solid var(--gold-border)",
                  background: "var(--bg-base)",
                  color: "var(--text-primary)",
                }}
              />
              <div className="flex flex-wrap gap-1.5">
                {collectionLines.map((line) => {
                  const active = activeCollectionLine === line;
                  return (
                    <button
                      key={line}
                      type="button"
                      onClick={() => setActiveCollectionLine(line)}
                      className="rounded-full px-2.5 py-1 text-[14px] font-medium transition cursor-pointer"
                      style={{
                        background: active ? "var(--accent-soft-bg)" : "var(--bg-surface-2)",
                        color: active ? "var(--accent-text)" : "var(--text-secondary)",
                        border: active
                          ? "1px solid var(--accent-soft-border)"
                          : "1px solid var(--border-subtle)",
                      }}
                    >
                      {line === "All" ? "All Houses" : line}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Material & Price Tier */}
            <div className="space-y-3 lg:col-span-4">
              <p
                className="text-[14px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--gold-text)" }}
              >
                Precious Material &amp; INR Budget
              </p>
              <div className="flex flex-wrap gap-1.5">
                {METAL_OPTIONS.map((metal) => {
                  const active = activeMetal === metal;
                  return (
                    <button
                      key={metal}
                      type="button"
                      onClick={() => setActiveMetal(metal)}
                      className="rounded-full px-3 py-1 text-[14px] font-semibold transition cursor-pointer"
                      style={{
                        background: active ? "var(--gold-soft-bg)" : "var(--bg-surface-2)",
                        color: active ? "var(--gold-text)" : "var(--text-secondary)",
                        border: active
                          ? "1px solid var(--gold-border-strong)"
                          : "1px solid var(--border-subtle)",
                      }}
                    >
                      {metal === "All" ? "All Materials" : metal}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRICE_RANGES.map((range) => {
                  const active = priceRange === range.id;
                  return (
                    <button
                      key={range.id}
                      type="button"
                      onClick={() => setPriceRange(range.id)}
                      className="rounded-full px-3 py-1 text-[14px] font-semibold transition cursor-pointer"
                      style={{
                        background: active ? "var(--accent-primary)" : "var(--bg-surface-2)",
                        color: active ? "#ffffff" : "var(--text-secondary)",
                        border: active
                          ? "1px solid transparent"
                          : "1px solid var(--border-subtle)",
                      }}
                    >
                      {range.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gemstone & Curation Badge */}
            <div className="space-y-3 lg:col-span-4">
              <p
                className="text-[14px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--gold-text)" }}
              >
                Gemstone Palette &amp; Edition
              </p>
              <div className="flex flex-wrap gap-1.5">
                {GEMSTONE_OPTIONS.map((gem) => {
                  const active = gemTone === gem.id;
                  return (
                    <button
                      key={gem.id}
                      type="button"
                      onClick={() => setGemTone(gem.id)}
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[14px] font-medium transition cursor-pointer"
                      style={{
                        background: active ? "var(--accent-soft-bg)" : "var(--bg-surface-2)",
                        color: active ? "var(--accent-text)" : "var(--text-secondary)",
                        border: active
                          ? "1px solid var(--accent-soft-border)"
                          : "1px solid var(--border-subtle)",
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          background: gem.dot,
                          border: "1px solid rgba(0,0,0,0.15)",
                        }}
                      />
                      <span>{gem.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {BADGE_OPTIONS.map((badge) => {
                  const active = badgeFilter === badge;
                  return (
                    <button
                      key={badge}
                      type="button"
                      onClick={() => setBadgeFilter(badge)}
                      className="rounded-full px-2.5 py-1 text-[14px] font-medium transition cursor-pointer"
                      style={{
                        background: active ? "var(--gold-soft-bg)" : "transparent",
                        color: active ? "var(--gold-text)" : "var(--text-muted)",
                        border: active
                          ? "1px solid var(--gold-border-strong)"
                          : "1px solid var(--border-subtle)",
                      }}
                    >
                      {badge === "All" ? "All Editions" : `✦ ${badge}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Count & Quick Sort Strip */}
          <div
            className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4"
            style={{ borderTop: "1px solid var(--border-subtle)" }}
          >
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
              <span>
                Displaying <strong style={{ color: "var(--text-primary)" }}>{filteredItems.length}</strong>{" "}
                of {catalog.length} treasures
              </span>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="rounded-full px-3 py-1 text-[14px] font-semibold transition hover:opacity-90 cursor-pointer"
                  style={{
                    background: "var(--accent-soft-bg)",
                    color: "var(--accent-text)",
                    border: "1px solid var(--accent-soft-border)",
                  }}
                >
                  Clear All Filters ({activeFilterCount})
                </button>
              )}
            </div>

            {/* One-click sort pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[14px] font-semibold" style={{ color: "var(--text-muted)" }}>
                Quick Sort:
              </span>
              {(
                [
                  { id: "price-asc", label: "₹ Low–High" },
                  { id: "price-desc", label: "₹ High–Low" },
                  { id: "material-purity", label: "Purity" },
                  { id: "carat-desc", label: "Carat" },
                  { id: "rating-desc", label: "Top Rated" },
                ] as { id: SortOption; label: string }[]
              ).map((pill) => {
                const active = sortBy === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setSortBy(pill.id)}
                    className="rounded-full px-2.5 py-1 text-[14px] font-semibold transition cursor-pointer"
                    style={{
                      background: active ? "var(--accent-primary)" : "var(--bg-surface-2)",
                      color: active ? "#ffffff" : "var(--text-secondary)",
                    }}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Jewellery Results */}
        {filteredItems.length === 0 ? (
          <div className="gold-card-frame mt-10 rounded-3xl p-12 text-center">
            <p className="font-display text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
              No creations match those exact criteria
            </p>
            <p className="mx-auto mt-2 max-w-md text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
              Try widening your INR budget tier, switching metal finishes, or resetting all filters to view our full 20-piece vault.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 rounded-full px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
              style={{ background: "var(--accent-primary)" }}
            >
              Show All {catalog.length} Pieces
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <JewelleryCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredItems.map((item) => {
              const wishlisted = wishlistIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="gold-card-frame group grid overflow-hidden rounded-3xl sm:grid-cols-[210px_1fr]"
                >
                  <button
                    type="button"
                    onClick={() => setQuickViewItem(item)}
                    className="relative flex min-h-52 items-center justify-center p-5 cursor-pointer"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 45%, var(--accent-soft-bg), var(--bg-surface-2))",
                    }}
                    aria-label={`Inspect ${item.name}`}
                  >
                    <div className="transition-transform duration-500 group-hover:scale-105">
                      <JewelleryArtwork
                        artwork={item.artwork}
                        metal={item.metal}
                        gemTone={item.gemTone}
                        className="h-40 w-40"
                      />
                    </div>
                    <span
                      className="absolute bottom-3 left-3 rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
                      style={{
                        border: "1px solid var(--gold-border)",
                        background: "var(--bg-surface)",
                        color: "var(--gold-text)",
                      }}
                    >
                      {item.caratWeight}
                    </span>
                  </button>

                  <div className="flex flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[13px] font-semibold uppercase tracking-[0.18em]"
                          style={{ color: "var(--accent-text)" }}
                        >
                          {item.collection} · {item.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id)}
                          className="text-sm cursor-pointer"
                          style={{ color: wishlisted ? "var(--accent-primary)" : "var(--text-muted)" }}
                          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                        >
                          {wishlisted ? "♥" : "♡"}
                        </button>
                      </div>

                      <h3
                        className="font-display mt-1.5 text-2xl font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium" style={{ color: "var(--gold-text)" }}>
                        {item.metal} · {item.gemstone}
                      </p>
                      <p className="mt-2.5 text-xs leading-6" style={{ color: "var(--text-secondary)" }}>
                        {item.description}
                      </p>
                      <p className="mt-1.5 text-[14px] italic" style={{ color: "var(--text-muted)" }}>
                        {item.craftNote}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4"
                      style={{ borderTop: "1px solid var(--border-subtle)" }}
                    >
                      <div className="flex items-baseline gap-2">
                        <span
                          className="font-display text-2xl font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {formatINR(item.price)}
                        </span>
                        {item.compareAtPrice && (
                          <span className="text-xs line-through" style={{ color: "var(--text-muted)" }}>
                            {formatINR(item.compareAtPrice)}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setQuickViewItem(item)}
                          className="rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
                          style={{
                            border: "1px solid var(--gold-border)",
                            background: "var(--bg-surface-2)",
                            color: "var(--gold-text)",
                          }}
                        >
                          Customize
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="rounded-xl px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                          style={{
                            background:
                              "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
                          }}
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
