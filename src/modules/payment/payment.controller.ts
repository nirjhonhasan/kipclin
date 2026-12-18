import type { Request, Response } from "express";
import * as service from "./payment.service.ts";

export const myPayments = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getMine() });
};

export const myPayment = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.getOne(Number(req.params.id)) });
};

// SSLCommerz is not connected. Never mark anything PAID without server verification.
export const notReady = (_req: Request, res: Response) => {
  res.status(501).json({ success: false, message: "SSLCommerz is not connected yet" });
};
