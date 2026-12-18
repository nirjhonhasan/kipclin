import type { Request, Response } from "express";
import * as service from "./notification.service.ts";

export const getNotifications = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getMine() });
};

export const markRead = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.markRead(Number(req.params.id)) });
};

export const markAllRead = async (_req: Request, res: Response) => {
  await service.markAllRead();
  res.json({ success: true, message: "All notifications marked as read" });
};
