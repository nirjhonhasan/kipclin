// Controller: takes the request and sends the response
import type { Request, Response } from "express";
import { getAllCategories } from "./category.service.ts";

export const getCategories = (_req: Request, res: Response) => {
  const data = getAllCategories();
  res.json({ success: true, data });
};
