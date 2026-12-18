import type { Request, Response } from "express";
import * as service from "./stats.service.ts";
import { who } from "../../utils/auth.ts";

export const customer = async (_req: Request, res: Response) => res.json({ success: true, data: await service.customerStats(who(res).id) });
export const operator = async (_req: Request, res: Response) => res.json({ success: true, data: await service.operatorStats(who(res).id) });
export const admin = async (_req: Request, res: Response) => res.json({ success: true, data: await service.adminStats() });
