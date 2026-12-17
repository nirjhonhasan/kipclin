import { Router } from "express";
import categoryRouter from "../modules/category/category.route.ts";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "KipClin API is running" });
});

router.use("/categories", categoryRouter);

export default router;
