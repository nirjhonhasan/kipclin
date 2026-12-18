import { Router } from "express";
import * as controller from "./payment.controller.ts";

export const customerPaymentRouter = Router();
customerPaymentRouter.get("/", controller.myPayments);
customerPaymentRouter.post("/verify", controller.verify);
customerPaymentRouter.get("/:id", controller.myPayment);
