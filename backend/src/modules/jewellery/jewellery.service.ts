import { JEWELLERY_ITEMS, type JewelleryRecord } from "./jewellery.data";
import type { JewelleryQuery } from "./jewellery.validation";

export function listJewelleryItems(query: JewelleryQuery): JewelleryRecord[] {
  let items = [...JEWELLERY_ITEMS];

  if (query.category && query.category.toLowerCase() !== "all") {
    const cat = query.category.toLowerCase();
    items = items.filter((item) => item.category.toLowerCase() === cat);
  }

  if (query.metal && query.metal.toLowerCase() !== "all") {
    const metal = query.metal.toLowerCase();
    items = items.filter(
      (item) =>
        item.metal.toLowerCase() === metal ||
        item.availableMetals.some((m) => m.toLowerCase() === metal)
    );
  }

  if (query.search) {
    const q = query.search.toLowerCase();
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.gemstone.toLowerCase().includes(q) ||
        item.collection.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }

  if (query.sort === "price-asc") {
    items.sort((a, b) => a.price - b.price);
  } else if (query.sort === "price-desc") {
    items.sort((a, b) => b.price - a.price);
  } else if (query.sort === "rating-desc") {
    items.sort((a, b) => b.rating - a.rating);
  }

  return items;
}

export function findJewelleryByIdOrSlug(idOrSlug: string): JewelleryRecord | undefined {
  return JEWELLERY_ITEMS.find((item) => item.id === idOrSlug || item.slug === idOrSlug);
}
