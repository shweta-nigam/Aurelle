export interface JewelleryRecord {
    id: string;
    slug: string;
    name: string;
    collection: string;
    category: "Rings" | "Necklaces" | "Earrings" | "Bracelets" | "Bridal";
    metal: "18K Rose Gold" | "18K Yellow Gold" | "22K Heritage Gold" | "Platinum";
    availableMetals: ("18K Rose Gold" | "18K Yellow Gold" | "22K Heritage Gold" | "Platinum")[];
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
    artwork: string;
    gemTone: "pink" | "purple" | "blue" | "diamond" | "pearl";
    inStock: boolean;
}
export declare const JEWELLERY_ITEMS: JewelleryRecord[];
//# sourceMappingURL=jewellery.data.d.ts.map