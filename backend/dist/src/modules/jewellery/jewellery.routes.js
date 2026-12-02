import { Router } from "express";
import { getJewelleryCollection, getJewelleryPiece } from "./jewellery.controller";
const jewelleryRoutes = Router();
jewelleryRoutes.get("/", getJewelleryCollection);
jewelleryRoutes.get("/:id", getJewelleryPiece);
export default jewelleryRoutes;
//# sourceMappingURL=jewellery.routes.js.map