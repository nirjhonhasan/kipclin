import type { Request, Response } from "express";
import * as service from "./notification.service.ts";
import { who } from "../../utils/auth.ts";

export const getNotifications = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getMine(who(res).id) });
};

export const markRead = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.markRead(who(res).id, Number(req.params.id)) });
};

export const markAllRead = async (_req: Request, res: Response) => {
  await service.markAllRead(who(res).id);
  res.json({ success: true, message: "All notifications marked as read" });
};
