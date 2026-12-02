import { Router } from "express";
import { placeOrderController, requestBespokeController } from "./order.controller";
const orderRoutes = Router();
orderRoutes.post("/", placeOrderController);
orderRoutes.post("/bespoke", requestBespokeController);
export default orderRoutes;
//# sourceMappingURL=order.routes.js.map