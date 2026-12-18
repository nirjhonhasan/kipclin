import type { Request, Response } from "express";
import * as service from "./user.service.ts";

export const getMe = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getMe() });
};

export const updateMe = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.updateMe(req.body ?? {}) });
};

export const getOperators = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getOperators() });
};

export const getOperator = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.getOperator(Number(req.params.id)) });
};
