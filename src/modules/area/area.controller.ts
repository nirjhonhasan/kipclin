import type { Request, Response } from "express";
import * as service from "./area.service.ts";

export const getAreas = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getActiveAreas() });
};

export const adminGetAreas = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getAllAreas() });
};

export const createArea = (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: service.createArea(req.body ?? {}) });
};

export const updateArea = (req: Request, res: Response) => {
  res.json({ success: true, data: service.updateArea(Number(req.params.id), req.body ?? {}) });
};

export const deleteArea = (req: Request, res: Response) => {
  res.json({ success: true, message: service.deleteArea(Number(req.params.id)) });
};
