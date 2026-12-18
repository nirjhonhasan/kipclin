import type { Request, Response } from "express";
import * as service from "./area.service.ts";

export const getAreas = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getActiveAreas() });
};

export const adminGetAreas = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getAllAreas() });
};

export const createArea = async (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: await service.createArea(req.body ?? {}) });
};

export const updateArea = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.updateArea(Number(req.params.id), req.body ?? {}) });
};

export const deleteArea = async (req: Request, res: Response) => {
  res.json({ success: true, message: await service.deleteArea(Number(req.params.id)) });
};
