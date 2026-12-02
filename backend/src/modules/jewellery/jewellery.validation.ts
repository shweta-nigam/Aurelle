export interface JewelleryQuery {
  category?: string;
  metal?: string;
  search?: string;
  sort?: string;
}

export function parseJewelleryQuery(raw: Record<string, unknown>): JewelleryQuery {
  const result: JewelleryQuery = {};
  if (typeof raw.category === "string" && raw.category.trim()) {
    result.category = raw.category.trim();
  }
  if (typeof raw.metal === "string" && raw.metal.trim()) {
    result.metal = raw.metal.trim();
  }
  if (typeof raw.search === "string" && raw.search.trim()) {
    result.search = raw.search.trim();
  }
  if (typeof raw.sort === "string" && raw.sort.trim()) {
    result.sort = raw.sort.trim();
  }
  return result;
}
