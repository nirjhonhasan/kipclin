import type { Request, Response } from "express";
import * as service from "./payment.service.ts";
import { who } from "../../utils/auth.ts";
import { AppError } from "../../utils/appError.ts";

export const myPayments = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getMine(who(res).id) });
};

export const myPayment = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.getOne(who(res).id, Number(req.params.id)) });
};

// POST /customer/requests/:id/pay  (no amount is accepted)
export const pay = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.start(who(res).id, Number(req.params.id)) });
};

// POST /customer/payments/verify  { sessionId }
export const verify = async (req: Request, res: Response) => {
  const sessionId = req.body?.sessionId;
  if (typeof sessionId !== "string") throw new AppError(400, "sessionId is required");
  res.json({ success: true, data: await service.verify(who(res).id, sessionId) });
};
