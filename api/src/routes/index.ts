import { Router } from "express";
import { categoryRouter, adminCategoryRouter } from "../modules/category/category.route.ts";
import { areaRouter, adminAreaRouter } from "../modules/area/area.route.ts";
import { operatorCenterRouter, adminCenterRouter } from "../modules/center/center.route.ts";
import { meRouter, adminOperatorRouter } from "../modules/user/user.route.ts";
import { customerRequestRouter, adminRequestRouter, operatorRequestRouter } from "../modules/request/request.route.ts";
import { customerPaymentRouter, gatewayRouter } from "../modules/payment/payment.route.ts";
import { notReady } from "../modules/payment/payment.controller.ts";
import { notificationRouter } from "../modules/notification/notification.route.ts";
import { statsRouter } from "../modules/stats/stats.route.ts";
import { uploadRouter } from "../modules/upload/upload.route.ts";
import { aiRouter } from "../modules/ai/ai.route.ts";
import { login, allow } from "../utils/auth.ts";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "KipClin API is running" });
});

// Public and shared
router.use("/categories", categoryRouter);
router.use("/areas", areaRouter);
router.use("/me", login, meRouter);
router.use("/notifications", login, notificationRouter);
router.use("/uploads", uploadRouter);
router.use("/ai", aiRouter);
router.use("/payments", gatewayRouter);

// Every role has its own area. The login check and the role check run before anything else.
router.use("/customer", login, allow("CUSTOMER"));
// the admin dashboard also reads the recycling center names, so that one route is open to the admin too
router.use("/operator", login, (req, res, next) => allow(...(req.path.startsWith("/recycling-centers") ? (["OPERATOR", "ADMIN"] as const) : (["OPERATOR"] as const)))(req, res, next));
router.use("/admin", login, allow("ADMIN"));
router.use(statsRouter);

// Customer
router.use("/customer/requests", customerRequestRouter);
router.post("/customer/requests/:id/pay", notReady);
router.use("/customer/payments", customerPaymentRouter);

// Operator
router.use("/operator/requests", operatorRequestRouter);
router.use("/operator/recycling-centers", operatorCenterRouter);

// Admin
router.use("/admin/categories", adminCategoryRouter);
router.use("/admin/areas", adminAreaRouter);
router.use("/admin/recycling-centers", adminCenterRouter);
router.use("/admin/operators", adminOperatorRouter);
router.use("/admin/requests", adminRequestRouter);

export default router;
