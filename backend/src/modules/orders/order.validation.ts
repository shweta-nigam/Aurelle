export interface CreateOrderInput {
  customerName: string;
  customerEmail: string;
  giftWrap: boolean;
  promoCode?: string;
  items: {
    jewelleryId: string;
    metal?: string;
    size?: string;
    engraving?: string;
    quantity: number;
  }[];
}

export interface BespokeRequestInput {
  name: string;
  email: string;
  interest: string;
  notes?: string;
}

export function validateCreateOrder(body: unknown): CreateOrderInput | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (typeof record.customerName !== "string" || !record.customerName.trim()) return null;
  if (typeof record.customerEmail !== "string" || !record.customerEmail.includes("@")) return null;
  if (!Array.isArray(record.items) || record.items.length === 0) return null;

  const items: CreateOrderInput["items"] = [];
  for (const rawItem of record.items) {
    if (!rawItem || typeof rawItem !== "object") return null;
    const itemObj = rawItem as Record<string, unknown>;
    if (typeof itemObj.jewelleryId !== "string" || !itemObj.jewelleryId.trim()) return null;
    const qty = Number(itemObj.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) return null;

    const entry: CreateOrderInput["items"][number] = {
      jewelleryId: itemObj.jewelleryId.trim(),
      quantity: qty,
    };
    if (typeof itemObj.metal === "string" && itemObj.metal.trim()) {
      entry.metal = itemObj.metal.trim();
    }
    if (typeof itemObj.size === "string" && itemObj.size.trim()) {
      entry.size = itemObj.size.trim();
    }
    if (typeof itemObj.engraving === "string" && itemObj.engraving.trim()) {
      entry.engraving = itemObj.engraving.trim().slice(0, 24);
    }
    items.push(entry);
  }

  const parsed: CreateOrderInput = {
    customerName: record.customerName.trim(),
    customerEmail: record.customerEmail.trim(),
    giftWrap: Boolean(record.giftWrap ?? true),
    items,
  };
  if (typeof record.promoCode === "string" && record.promoCode.trim()) {
    parsed.promoCode = record.promoCode.trim().toUpperCase();
  }
  return parsed;
}

export function validateBespokeRequest(body: unknown): BespokeRequestInput | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (typeof record.name !== "string" || !record.name.trim()) return null;
  if (typeof record.email !== "string" || !record.email.includes("@")) return null;

  const parsed: BespokeRequestInput = {
    name: record.name.trim(),
    email: record.email.trim(),
    interest:
      typeof record.interest === "string" && record.interest.trim()
        ? record.interest.trim()
        : "Custom Fine Jewellery",
  };
  if (typeof record.notes === "string" && record.notes.trim()) {
    parsed.notes = record.notes.trim();
  }
  return parsed;
}
