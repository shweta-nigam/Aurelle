import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { JEWELLERY_CATALOG } from "../data/jewelleryCatalog";
import type {
  CartItem,
  JewelleryCategory,
  JewelleryItem,
  MetalFinish,
  PageRoute,
  SortOption,
} from "../types/jewellery";
import { StoreContext } from "./storeContextDef";

const CART_STORAGE_KEY = "aurelle-shopping-bag";
const WISHLIST_STORAGE_KEY = "aurelle-wishlist";
const VALID_ROUTES: PageRoute[] = ["/", "/collections", "/boutique", "/atelier", "/bespoke"];

function parseRouteFromLocation(): PageRoute | "not-found" {
  if (typeof window === "undefined") return "/";
  const normalized = window.location.pathname.replace(/\/+$/, "") || "/";
  if (VALID_ROUTES.includes(normalized as PageRoute)) {
    return normalized as PageRoute;
  }
  return "not-found";
}

function readInitialCategory(): JewelleryCategory {
  if (typeof window === "undefined") return "All";
  const cat = new URLSearchParams(window.location.search).get("category");
  const valid: JewelleryCategory[] = ["All", "Rings", "Necklaces", "Earrings", "Bracelets", "Bridal"];
  if (cat && valid.includes(cat as JewelleryCategory)) {
    return cat as JewelleryCategory;
  }
  return "All";
}

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CartItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function readInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return ["aur-ring-01", "aur-ear-03"];
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currentRoute, setCurrentRoute] = useState<PageRoute | "not-found">(parseRouteFromLocation);
  const [catalog, setCatalog] = useState<JewelleryItem[]>(JEWELLERY_CATALOG);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(readInitialWishlist);
  const [activeCategory, setActiveCategory] = useState<JewelleryCategory>(readInitialCategory);
  const [activeMetal, setActiveMetal] = useState<"All" | MetalFinish>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<JewelleryItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [giftWrap, setGiftWrap] = useState(true);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromLocation());
      setActiveCategory(readInitialCategory());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = useCallback(
    (route: PageRoute, options?: { category?: JewelleryCategory }) => {
      if (options?.category) {
        setActiveCategory(options.category);
      }
      const query =
        route === "/collections" && options?.category && options.category !== "All"
          ? `?category=${encodeURIComponent(options.category)}`
          : "";
      const nextUrl = `${route}${query}`;
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.pushState({}, "", nextUrl);
      }
      setCurrentRoute(route);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  // Optional live backend sync if API is running locally
  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL as string | undefined;
    if (!apiBase) return;
    let active = true;
    fetch(`${apiBase}/api/v1/jewellery`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { success?: boolean; data?: JewelleryItem[] } | null) => {
        if (active && payload?.success && Array.isArray(payload.data) && payload.data.length > 0) {
          setCatalog(payload.data);
        }
      })
      .catch(() => {
        // fallback cleanly to built-in catalog
      });
    return () => {
      active = false;
    };
  }, []);

  const addToCart = useCallback(
    (
      item: JewelleryItem,
      options?: { metal?: MetalFinish; size?: string; engraving?: string }
    ) => {
      const selectedMetal = options?.metal ?? item.metal;
      const selectedSize = options?.size ?? item.sizes[0] ?? "One Size";
      const engraving = options?.engraving?.trim() || undefined;
      const key = `${item.id}::${selectedMetal}::${selectedSize}::${engraving ?? ""}`;

      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
          );
        }
        return [
          ...prev,
          {
            key,
            item,
            selectedMetal,
            selectedSize,
            engraving,
            quantity: 1,
          },
        ];
      });
      showToast(`Added "${item.name}" to your bag`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode("");
  }, []);

  const toggleWishlist = useCallback(
    (itemId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(itemId);
        const next = exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
        showToast(exists ? "Removed from saved treasures" : "Saved to your wishlist");
        return next;
      });
    },
    [showToast]
  );

  const applyPromoCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      if (normalized === "AURELLE10" || normalized === "GOLD10") {
        setPromoCode(normalized);
        showToast("10% Atelier Privilege applied");
        return true;
      }
      if (normalized === "") {
        setPromoCode("");
        return true;
      }
      showToast("Try code AURELLE10 for 10% off");
      return false;
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (promoCode === "AURELLE10" || promoCode === "GOLD10") {
      return Math.round(subtotal * 0.1);
    }
    return 0;
  }, [promoCode, subtotal]);

  const totalAmount = Math.max(0, subtotal - discountAmount);

  return (
    <StoreContext.Provider
      value={{
        currentRoute,
        navigateTo,
        catalog,
        cart,
        wishlistIds,
        activeCategory,
        activeMetal,
        searchQuery,
        sortBy,
        isBagOpen,
        isWishlistOpen,
        quickViewItem,
        toastMessage,
        promoCode,
        giftWrap,
        cartCount,
        subtotal,
        discountAmount,
        totalAmount,
        setActiveCategory,
        setActiveMetal,
        setSearchQuery,
        setSortBy,
        setIsBagOpen,
        setIsWishlistOpen,
        setQuickViewItem,
        setGiftWrap,
        applyPromoCode,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
