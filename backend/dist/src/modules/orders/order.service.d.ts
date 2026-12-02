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
export declare function createJewelleryOrder(input: CreateOrderInput): StoredJewelleryOrder;
export declare function createBespokeInquiry(input: BespokeRequestInput): StoredBespokeInquiry;
//# sourceMappingURL=order.service.d.ts.map