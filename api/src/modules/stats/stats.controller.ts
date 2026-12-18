import type { Request, Response } from "express";
import * as service from "./stats.service.ts";

export const customer = async (_req: Request, res: Response) => res.json({ success: true, data: await service.customerStats() });
export const operator = async (_req: Request, res: Response) => res.json({ success: true, data: await service.operatorStats() });
export const admin = async (_req: Request, res: Response) => res.json({ success: true, data: await service.adminStats() });
