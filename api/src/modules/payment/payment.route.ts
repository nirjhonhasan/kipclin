import { Router, urlencoded } from "express";
import * as controller from "./payment.controller.ts";

export const customerPaymentRouter = Router();
customerPaymentRouter.get("/", controller.myPayments);
customerPaymentRouter.get("/:id", controller.myPayment);

// SSLCommerz sends form data to these
export const gatewayRouter = Router();
gatewayRouter.use(urlencoded({ extended: false }));
gatewayRouter.post(["/success", "/fail", "/cancel", "/ipn"], controller.notReady);
