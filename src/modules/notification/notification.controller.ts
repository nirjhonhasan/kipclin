import type { Request, Response } from "express";
import * as service from "./notification.service.ts";

export const getNotifications = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getMine() });
};

export const markRead = (req: Request, res: Response) => {
  res.json({ success: true, data: service.markRead(Number(req.params.id)) });
};

export const markAllRead = (_req: Request, res: Response) => {
  service.markAllRead();
  res.json({ success: true, message: "All notifications marked as read" });
};
