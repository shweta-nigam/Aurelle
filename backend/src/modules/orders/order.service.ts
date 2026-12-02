import { findJewelleryByIdOrSlug } from "../jewellery/jewellery.service";
import type { BespokeRequestInput, CreateOrderInput } from "./order.validation";

export interface StoredJewelleryOrder {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  giftWrap: boolean;
  promoCode?: string;
  subtotal: number;
  discount: number;
  total: number;
  items: {
    jewelleryId: string;
    name: string;
    metal: string;
    size: string;
    engraving?: string;
    quantity: number;
    unitPrice: number;
  }[];
  createdAt: string;
}

export interface StoredBespokeInquiry {
  reference: string;
  name: string;
  email: string;
  interest: string;
  notes?: string;
  createdAt: string;
}

const orders: StoredJewelleryOrder[] = [];
const consultations: StoredBespokeInquiry[] = [];

export function createJewelleryOrder(input: CreateOrderInput): StoredJewelleryOrder {
  // Always compute prices server-side from authoritative catalog records
  const resolvedItems: StoredJewelleryOrder["items"] = input.items.map((item) => {
    const catalogPiece = findJewelleryByIdOrSlug(item.jewelleryId);
    if (!catalogPiece) {
      throw new Error(`Unknown jewellery item: ${item.jewelleryId}`);
    }
    const line: StoredJewelleryOrder["items"][number] = {
      jewelleryId: catalogPiece.id,
      name: catalogPiece.name,
      metal: item.metal ?? catalogPiece.metal,
      size: item.size ?? catalogPiece.sizes[0] ?? "One Size",
      quantity: item.quantity,
      unitPrice: catalogPiece.price,
    };
    if (item.engraving) {
      line.engraving = item.engraving;
    }
    return line;
  });

  const subtotal = resolvedItems.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const validPromo = input.promoCode === "AURELLE10" || input.promoCode === "GOLD10";
  const discount = validPromo ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const order: StoredJewelleryOrder = {
    orderNumber: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    giftWrap: input.giftWrap,
    subtotal,
    discount,
    total,
    items: resolvedItems,
    createdAt: new Date().toISOString(),
  };

  if (validPromo && input.promoCode) {
    order.promoCode = input.promoCode;
  }

  orders.push(order);
  return order;
}

export function createBespokeInquiry(input: BespokeRequestInput): StoredBespokeInquiry {
  const inquiry: StoredBespokeInquiry = {
    reference: `BSP-${Math.floor(10000 + Math.random() * 90000)}`,
    name: input.name,
    email: input.email,
    interest: input.interest,
    createdAt: new Date().toISOString(),
  };
  if (input.notes) {
    inquiry.notes = input.notes;
  }
  consultations.push(inquiry);
  return inquiry;
}
