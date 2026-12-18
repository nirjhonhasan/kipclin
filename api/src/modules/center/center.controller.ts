import type { Request, Response } from "express";
import * as service from "./center.service.ts";

export const getActiveCenters = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getActiveCenters() });
};

export const adminGetCenters = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getAllCenters() });
};

export const createCenter = async (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: await service.createCenter(req.body ?? {}) });
};

export const updateCenter = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.updateCenter(Number(req.params.id), req.body ?? {}) });
};

export const deleteCenter = async (req: Request, res: Response) => {
  res.json({ success: true, message: await service.deleteCenter(Number(req.params.id)) });
};
