import { useState } from "react";
import { THEME_COLOR_META, THEME_COLOR_ORDER } from "../../context/themeStore";
import { useStore } from "../../hooks/useStore";
import { useTheme } from "../../hooks/useTheme";
import type { PageRoute } from "../../types/jewellery";

const navLinks: { label: string; route: PageRoute }[] = [
  { label: "Home", route: "/" },
  { label: "Collections", route: "/collections" },
  { label: "Boutique", route: "/boutique" },
  { label: "Atelier", route: "/atelier" },
  { label: "Bespoke", route: "/bespoke" },
];

export default function StoreNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, themeColor, toggleTheme, setThemeColor, cycleThemeColor } = useTheme();
  const {
    currentRoute,
    navigateTo,
    cartCount,
    wishlistIds,
    setIsBagOpen,
    setIsWishlistOpen,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const currentColorMeta = THEME_COLOR_META[themeColor];

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-xl"
      style={{
        borderBottom: "1px solid var(--gold-border)",
        background: "color-mix(in srgb, var(--bg-base) 92%, transparent)",
      }}
    >
      {/* Top announcement ribbon */}
      <div
        className="px-4 py-1.5 text-center text-[14px] font-medium tracking-[0.14em]"
        style={{
          background: "linear-gradient(90deg, var(--accent-primary), var(--accent-primary-hover))",
          color: "#ffffff",
        }}
      >
        <span>COMPLIMENTARY INSURED DELIVERY &amp; VELVET GIFT BOX</span>
        <span className="mx-2 opacity-70">✦</span>
        <span className="hidden sm:inline">USE CODE AURELLE10 FOR 10% PRIVILEGE</span>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/");
          }}
          className="flex items-center gap-3"
          aria-label="Aurelle Jewellery home"
        >
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform hover:scale-105"
            style={{
              border: "1.5px solid var(--gold-border-strong)",
              background: "var(--accent-soft-bg)",
              boxShadow: "0 4px 14px var(--gold-glow)",
            }}
          >
            <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6">
              <defs>
                <linearGradient id="logoGold" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f6e3a8" />
                  <stop offset="50%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#9e7315" />
                </linearGradient>
              </defs>
              <polygon
                points="16,4 26,12 16,28 6,12"
                fill="var(--accent-soft-bg)"
                stroke="url(#logoGold)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line x1="6" y1="12" x2="26" y2="12" stroke="url(#logoGold)" strokeWidth="1.3" />
              <polyline points="11,8 16,12 21,8" stroke="url(#logoGold)" strokeWidth="1.2" />
            </svg>
          </div>
          <div>
            <span
              className="font-display block text-xl font-semibold tracking-wide sm:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              Aurelle
            </span>
            <span
              className="block text-[12px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: "var(--gold-text)" }}
            >
              Fine Jewellery
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(link.route);
                }}
                aria-current={isActive ? "page" : undefined}
                className="relative py-1 text-sm font-medium transition hover:opacity-85"
                style={{
                  color: isActive ? "var(--accent-text)" : "var(--text-secondary)",
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full"
                    style={{
                      background: "linear-gradient(90deg, var(--accent-primary), var(--gold-400))",
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search (desktop) */}
          <div className="relative hidden md:block">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim().length > 0 && currentRoute !== "/collections") {
                  navigateTo("/collections");
                }
              }}
              placeholder="Search rings, pearls..."
              aria-label="Search jewellery"
              className="w-40 rounded-full py-1.5 pl-8 pr-3 text-xs outline-none transition focus:w-52"
              style={{
                border: "1px solid var(--border-mid)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: "var(--text-muted)" }}
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </div>

          {/* 3-Color Theme Toggle (Pink / Purple / Blue) */}
          <div
            className="hidden items-center gap-1 rounded-full p-1 sm:flex"
            style={{
              border: "1px solid var(--gold-border)",
              background: "var(--bg-surface)",
            }}
            role="group"
            aria-label="Theme color switcher"
          >
            {THEME_COLOR_ORDER.map((colorKey) => {
              const meta = THEME_COLOR_META[colorKey];
              const active = themeColor === colorKey;
              return (
                <button
                  key={colorKey}
                  type="button"
                  onClick={() => setThemeColor(colorKey)}
                  title={`${meta.label} (${meta.subtitle})`}
                  aria-label={`Switch theme color to ${meta.label}`}
                  aria-pressed={active}
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[14px] font-semibold transition cursor-pointer"
                  style={{
                    background: active ? "var(--accent-soft-bg)" : "transparent",
                    color: active ? "var(--accent-text)" : "var(--text-muted)",
                    border: active ? "1px solid var(--accent-soft-border)" : "1px solid transparent",
                  }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background: meta.swatch,
                      boxShadow: active ? `0 0 0 2px #fff, 0 0 0 3.5px ${meta.ring}` : "none",
                    }}
                  />
                  <span>{meta.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={cycleThemeColor}
              title={`Cycle theme color (current: ${currentColorMeta.label})`}
              aria-label="Toggle next theme color"
              className="flex h-6 w-6 items-center justify-center rounded-full text-xs transition hover:scale-110 cursor-pointer"
              style={{
                background: "var(--accent-soft-bg)",
                color: "var(--accent-text)",
              }}
            >
              ↻
            </button>
          </div>

          {/* Light / Dark Mode Toggle (Light is default) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to evening dark mode" : "Switch to daylight light mode"}
            title={theme === "light" ? "Light theme active (switch to dark)" : "Dark theme active (switch to light)"}
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-105 cursor-pointer"
            style={{
              border: "1px solid var(--border-mid)",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            aria-label={`Open wishlist (${wishlistIds.length} items)`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-105 cursor-pointer"
            style={{
              border: "1px solid var(--border-mid)",
              background: "var(--bg-surface)",
              color: "var(--accent-text)",
            }}
          >
            <svg viewBox="0 0 24 24" fill={wishlistIds.length > 0 ? "currentColor" : "none"} className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s-7-4.35-9.33-8.33C.75 9.4 2.4 5.5 6.2 5.1c2.2-.23 4.2.9 5.8 2.7 1.6-1.8 3.6-2.93 5.8-2.7 3.8.4 5.45 4.3 3.53 7.57C19 16.65 12 21 12 21Z" />
            </svg>
            {wishlistIds.length > 0 && (
              <span
                className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[13px] font-bold text-white"
                style={{ background: "var(--accent-primary)" }}
              >
                {wishlistIds.length}
              </span>
            )}
          </button>

          {/* Shopping Bag Button */}
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-95 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))",
              boxShadow: "0 6px 18px var(--accent-shadow)",
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.9">
              <path d="M6 8h12l1.2 12H4.8L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="hidden sm:inline">Bag</span>
            <span
              className="flex h-4 min-w-4 items-center justify-center rounded-full bg-white/25 px-1 text-[13px] font-bold"
            >
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full lg:hidden cursor-pointer"
            style={{
              border: "1px solid var(--border-mid)",
              color: "var(--text-primary)",
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="px-5 py-4 lg:hidden"
          style={{
            borderTop: "1px solid var(--border-subtle)",
            background: "var(--bg-base)",
          }}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              {navLinks.map((link) => {
                const isActive = currentRoute === link.route;
                return (
                  <a
                    key={link.route}
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(link.route);
                      setMenuOpen(false);
                    }}
                    className="rounded-full px-3.5 py-1.5 text-sm font-medium transition"
                    style={{
                      background: isActive ? "var(--accent-soft-bg)" : "transparent",
                      color: isActive ? "var(--accent-text)" : "var(--text-secondary)",
                      border: isActive ? "1px solid var(--gold-border)" : "1px solid transparent",
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Mobile 3-color theme switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                Theme Color:
              </span>
              {THEME_COLOR_ORDER.map((colorKey) => {
                const meta = THEME_COLOR_META[colorKey];
                const active = themeColor === colorKey;
                return (
                  <button
                    key={colorKey}
                    type="button"
                    onClick={() => setThemeColor(colorKey)}
                    className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      border: active ? "1px solid var(--accent-soft-border)" : "1px solid var(--border-subtle)",
                      background: active ? "var(--accent-soft-bg)" : "var(--bg-surface)",
                      color: active ? "var(--accent-text)" : "var(--text-secondary)",
                    }}
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: meta.swatch }} />
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
