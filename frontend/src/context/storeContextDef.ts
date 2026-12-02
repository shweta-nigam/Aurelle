import { createContext } from "react";
import type {
  CartItem,
  JewelleryCategory,
  JewelleryItem,
  MetalFinish,
  PageRoute,
  SortOption,
} from "../types/jewellery";

export interface StoreContextValue {
  currentRoute: PageRoute | "not-found";
  navigateTo: (route: PageRoute, options?: { category?: JewelleryCategory }) => void;
  catalog: JewelleryItem[];
  cart: CartItem[];
  wishlistIds: string[];
  activeCategory: JewelleryCategory;
  activeMetal: "All" | MetalFinish;
  searchQuery: string;
  sortBy: SortOption;
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  quickViewItem: JewelleryItem | null;
  toastMessage: string | null;
  promoCode: string;
  giftWrap: boolean;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  setActiveCategory: (category: JewelleryCategory) => void;
  setActiveMetal: (metal: "All" | MetalFinish) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: SortOption) => void;
  setIsBagOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setQuickViewItem: (item: JewelleryItem | null) => void;
  setGiftWrap: (enabled: boolean) => void;
  applyPromoCode: (code: string) => boolean;
  addToCart: (
    item: JewelleryItem,
    options?: { metal?: MetalFinish; size?: string; engraving?: string }
  ) => void;
  updateCartQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (itemId: string) => void;
  showToast: (msg: string) => void;
}

export const StoreContext = createContext<StoreContextValue | null>(null);
