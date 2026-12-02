export interface JewelleryQuery {
    category?: string;
    metal?: string;
    search?: string;
    sort?: string;
}
export declare function parseJewelleryQuery(raw: Record<string, unknown>): JewelleryQuery;
//# sourceMappingURL=jewellery.validation.d.ts.map