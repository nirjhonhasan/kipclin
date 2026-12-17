import type { Request, Response } from "express";
import * as service from "./stats.service.ts";

export const customer = (_req: Request, res: Response) => res.json({ success: true, data: service.customerStats() });
export const operator = (_req: Request, res: Response) => res.json({ success: true, data: service.operatorStats() });
export const admin = (_req: Request, res: Response) => res.json({ success: true, data: service.adminStats() });
