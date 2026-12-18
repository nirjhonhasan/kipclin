import { Router } from "express";
import * as controller from "./area.controller.ts";

export const areaRouter = Router();
areaRouter.get("/", controller.getAreas);

export const adminAreaRouter = Router();
adminAreaRouter.get("/", controller.adminGetAreas);
adminAreaRouter.post("/", controller.createArea);
adminAreaRouter.patch("/:id", controller.updateArea);
adminAreaRouter.delete("/:id", controller.deleteArea);
