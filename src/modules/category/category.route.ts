// Route: which URL calls which controller
import { Router } from "express";
import { getCategories } from "./category.controller.ts";

const categoryRouter = Router();

categoryRouter.get("/", getCategories);

export default categoryRouter;
