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
export declare function validateCreateOrder(body: unknown): CreateOrderInput | null;
export declare function validateBespokeRequest(body: unknown): BespokeRequestInput | null;
//# sourceMappingURL=order.validation.d.ts.map