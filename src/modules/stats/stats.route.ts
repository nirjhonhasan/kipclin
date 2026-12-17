import { Router } from "express";
import * as controller from "./stats.controller.ts";

export const statsRouter = Router();
statsRouter.get("/customer/stats", controller.customer);
statsRouter.get("/operator/stats", controller.operator);
statsRouter.get("/admin/stats", controller.admin);
