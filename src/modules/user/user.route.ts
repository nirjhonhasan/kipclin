import { Router } from "express";
import * as controller from "./user.controller.ts";

export const meRouter = Router();
meRouter.get("/", controller.getMe);
meRouter.patch("/", controller.updateMe);

export const adminOperatorRouter = Router();
adminOperatorRouter.get("/", controller.getOperators);
adminOperatorRouter.get("/:id", controller.getOperator);
