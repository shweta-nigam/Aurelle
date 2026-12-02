import { Router } from "express";
import { placeOrderController, requestBespokeController } from "./order.controller";

const orderRoutes: Router = Router();

orderRoutes.post("/", placeOrderController);
orderRoutes.post("/bespoke", requestBespokeController);

export default orderRoutes;
