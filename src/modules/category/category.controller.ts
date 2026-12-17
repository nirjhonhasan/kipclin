// Controller: takes the request and sends the response
import type { Request, Response } from "express";
import * as service from "./category.service.ts";

export const getCategories = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getActiveCategories() });
};

export const getCategory = (req: Request, res: Response) => {
  res.json({ success: true, data: service.getActiveCategory(Number(req.params.id)) });
};

export const adminGetCategories = (_req: Request, res: Response) => {
  res.json({ success: true, data: service.getAllCategories() });
};

export const adminGetCategory = (req: Request, res: Response) => {
  res.json({ success: true, data: service.getCategory(Number(req.params.id)) });
};

export const createCategory = (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: service.createCategory(req.body ?? {}) });
};

export const updateCategory = (req: Request, res: Response) => {
  res.json({ success: true, data: service.updateCategory(Number(req.params.id), req.body ?? {}) });
};

export const deleteCategory = (req: Request, res: Response) => {
  res.json({ success: true, message: service.deleteCategory(Number(req.params.id)) });
};
