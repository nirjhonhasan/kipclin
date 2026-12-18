import type { Request, Response } from "express";
import * as service from "./chat.service.ts";
import { who } from "../../utils/auth.ts";

export const chat = async (req: Request, res: Response) => {
  const data = await service.ask(who(res).id, req.body?.message, req.body?.interactionId);
  res.json({ success: true, data });
};
