import { Router } from "express";
import * as controller from "./center.controller.ts";

export const operatorCenterRouter = Router();
operatorCenterRouter.get("/", controller.getActiveCenters);

export const adminCenterRouter = Router();
adminCenterRouter.get("/", controller.adminGetCenters);
adminCenterRouter.post("/", controller.createCenter);
adminCenterRouter.patch("/:id", controller.updateCenter);
adminCenterRouter.delete("/:id", controller.deleteCenter);
