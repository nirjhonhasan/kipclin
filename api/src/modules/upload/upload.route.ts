import { Router } from "express";

export const uploadRouter = Router();
uploadRouter.post("/", (_req, res) => {
  res.status(501).json({ success: false, message: "Cloudinary is not connected yet" });
});
