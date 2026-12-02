export type ThemeMode = "light" | "dark";
export type ThemeColor = "pink" | "purple" | "blue";

export type JewelleryCategory =
  | "All"
  | "Rings"
  | "Necklaces"
  | "Earrings"
  | "Bracelets"
  | "Bridal";

export type MetalFinish =
  | "18K Rose Gold"
  | "18K Yellow Gold"
  | "22K Heritage Gold"
  | "Platinum";

export type ArtworkKind =
  | "solitaire-ring"
  | "halo-ring"
  | "eternity-band"
  | "pearl-necklace"
  | "pendant-necklace"
  | "choker-set"
  | "drop-earrings"
  | "stud-earrings"
  | "hoop-earrings"
  | "tennis-bracelet"
  | "celestial-bangle"
  | "bridal-tiara";

export interface JewelleryItem {
  id: string;
  slug: string;
  name: string;
  collection: string;
  category: Exclude<JewelleryCategory, "All">;
  metal: MetalFinish;
  availableMetals: MetalFinish[];
  gemstone: string;
  caratWeight: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New Arrival" | "Limited Edition" | "Atelier Exclusive";
  description: string;
  craftNote: string;
  sizes: string[];
  artwork: ArtworkKind;
  gemTone: "pink" | "purple" | "blue" | "diamond" | "pearl";
  inStock: boolean;
}

export interface CartItem {
  key: string;
  item: JewelleryItem;
  selectedMetal: MetalFinish;
  selectedSize: string;
  engraving?: string;
  quantity: number;
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "popular"
  | "carat-desc"
  | "material-purity"
  | "name-asc";

export type PageRoute =
  | "/"
  | "/collections"
  | "/boutique"
  | "/atelier"
  | "/bespoke";
