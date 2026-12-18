import { Router } from "express";
import { chat } from "./chat.controller.ts";

export const chatRouter = Router();
chatRouter.post("/chat", chat);
