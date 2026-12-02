import { Router } from "express";
import { getJewelleryCollection, getJewelleryPiece } from "./jewellery.controller";

const jewelleryRoutes: Router = Router();

jewelleryRoutes.get("/", getJewelleryCollection);
jewelleryRoutes.get("/:id", getJewelleryPiece);

export default jewelleryRoutes;
