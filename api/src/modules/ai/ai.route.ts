import { Router } from "express";

export const aiRouter = Router();
aiRouter.post("/chat", (_req, res) => {
  res.status(501).json({ success: false, message: "Gemini is not connected yet" });
});
