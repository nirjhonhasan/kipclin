import type { Request, Response } from "express";
import * as service from "./center.service.ts";

export const getActiveCenters = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getActiveCenters() });
};

export const adminGetCenters = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getAllCenters() });
};

export const createCenter = (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: service.createCenter(req.body ?? {}) });
};

export const updateCenter = (req: Request, res: Response) => {
  res.json({ success: true, data: service.updateCenter(Number(req.params.id), req.body ?? {}) });
};

export const deleteCenter = (req: Request, res: Response) => {
  res.json({ success: true, message: service.deleteCenter(Number(req.params.id)) });
};
