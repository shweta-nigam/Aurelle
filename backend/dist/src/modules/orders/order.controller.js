import { createBespokeInquiry, createJewelleryOrder } from "./order.service";
import { validateBespokeRequest, validateCreateOrder } from "./order.validation";
export function placeOrderController(req, res) {
    const parsed = validateCreateOrder(req.body);
    if (!parsed) {
        res.status(400).json({
            success: false,
            message: "Invalid jewellery order payload",
        });
        return;
    }
    try {
        const order = createJewelleryOrder(parsed);
        res.status(201).json({
            success: true,
            data: order,
        });
    }
    catch (err) {
        const message = err instanceof Error ? err.message : "Unable to create order";
        res.status(400).json({ success: false, message });
    }
}
export function requestBespokeController(req, res) {
    const parsed = validateBespokeRequest(req.body);
    if (!parsed) {
        res.status(400).json({
            success: false,
            message: "Please provide a valid name and email for your consultation",
        });
        return;
    }
    const inquiry = createBespokeInquiry(parsed);
    res.status(201).json({
        success: true,
        data: inquiry,
    });
}
//# sourceMappingURL=order.controller.js.map