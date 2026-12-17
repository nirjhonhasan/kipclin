import { Router } from "express";
import * as controller from "./notification.controller.ts";

export const notificationRouter = Router();
notificationRouter.get("/", controller.getNotifications);
notificationRouter.patch("/read-all", controller.markAllRead);
notificationRouter.patch("/:id/read", controller.markRead);
