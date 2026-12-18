// Controller: takes the request and sends the response
import type { Request, Response } from "express";
import * as service from "./category.service.ts";

export const getCategories = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getActiveCategories() });
};

export const getCategory = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.getActiveCategory(Number(req.params.id)) });
};

export const adminGetCategories = async (_req: Request, res: Response) => {
  res.json({ success: true, data: await service.getAllCategories() });
};

export const adminGetCategory = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.getCategory(Number(req.params.id)) });
};

export const createCategory = async (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: await service.createCategory(req.body ?? {}) });
};

export const updateCategory = async (req: Request, res: Response) => {
  res.json({ success: true, data: await service.updateCategory(Number(req.params.id), req.body ?? {}) });
};

export const deleteCategory = async (req: Request, res: Response) => {
  res.json({ success: true, message: await service.deleteCategory(Number(req.params.id)) });
};
