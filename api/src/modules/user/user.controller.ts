import type { Request, Response } from "express";
import * as service from "./user.service.ts";
import { who } from "../../utils/auth.ts";

export const getMe = async (_req: Request, res: Response) => {
  res.json({ success: true, data: who(res) });
};

export const updateMe = async (_req: Request, res: Response) => {
  res.json({ success: true, data: service.updateMe() });
};

export const getOperators = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getOperators() });
};

export const getOperator = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.getOperator(String(req.params.id)) });
};
