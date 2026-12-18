import { Router } from "express";
import * as c from "./request.controller.ts";

export const customerRequestRouter = Router();
customerRequestRouter.get("/", c.myRequests);
customerRequestRouter.post("/", c.createRequest);
customerRequestRouter.get("/:id", c.myRequest);
customerRequestRouter.patch("/:id/cancel", c.cancelMyRequest);

export const adminRequestRouter = Router();
adminRequestRouter.get("/", c.allRequests);
adminRequestRouter.get("/:id", c.anyRequest);
adminRequestRouter.patch("/:id/approve", c.approve);
adminRequestRouter.patch("/:id/reassign", c.reassign);
adminRequestRouter.patch("/:id/reject", c.reject);
adminRequestRouter.patch("/:id/cancel", c.adminCancel);

export const operatorRequestRouter = Router();
operatorRequestRouter.get("/", c.assignedRequests);
operatorRequestRouter.get("/:id", c.assignedRequest);
operatorRequestRouter.patch("/:id/schedule", c.schedule);
operatorRequestRouter.patch("/:id/collect", c.collect);
operatorRequestRouter.patch("/:id/items/:itemId/recycling", c.recycling);
operatorRequestRouter.patch("/:id/complete", c.complete);
operatorRequestRouter.patch("/:id/cancel", c.operatorCancel);
