// Route: which URL calls which controller
import { Router } from "express";
import * as controller from "./category.controller.ts";

export const categoryRouter = Router();
categoryRouter.get("/", controller.getCategories);
categoryRouter.get("/:id", controller.getCategory);

export const adminCategoryRouter = Router();
adminCategoryRouter.get("/", controller.adminGetCategories);
adminCategoryRouter.post("/", controller.createCategory);
adminCategoryRouter.get("/:id", controller.adminGetCategory);
adminCategoryRouter.patch("/:id", controller.updateCategory);
adminCategoryRouter.delete("/:id", controller.deleteCategory);
