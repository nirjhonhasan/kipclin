import type { Request, Response } from "express";
import * as service from "./user.service.ts";

export const getMe = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getMe() });
};

export const updateMe = (req: Request, res: Response) => {
  res.json({ success: true, data: service.updateMe(req.body ?? {}) });
};

export const getOperators = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getOperators() });
};

export const getOperator = (req: Request, res: Response) => {
  res.json({ success: true, data: service.getOperator(Number(req.params.id)) });
};
