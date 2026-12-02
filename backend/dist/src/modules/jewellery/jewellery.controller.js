import { findJewelleryByIdOrSlug, listJewelleryItems } from "./jewellery.service";
import { parseJewelleryQuery } from "./jewellery.validation";
export function getJewelleryCollection(req, res) {
    const query = parseJewelleryQuery(req.query);
    const items = listJewelleryItems(query);
    res.status(200).json({
        success: true,
        count: items.length,
        data: items,
    });
}
export function getJewelleryPiece(req, res) {
    const idParam = req.params.id;
    if (typeof idParam !== "string" || !idParam.trim()) {
        res.status(400).json({ success: false, message: "Jewellery ID or slug is required" });
        return;
    }
    const piece = findJewelleryByIdOrSlug(idParam);
    if (!piece) {
        res.status(404).json({ success: false, message: "Jewellery piece not found" });
        return;
    }
    res.status(200).json({
        success: true,
        data: piece,
    });
}
//# sourceMappingURL=jewellery.controller.js.map