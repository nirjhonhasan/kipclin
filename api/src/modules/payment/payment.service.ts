import { paymentStore } from "./payment.model.ts";
import type { Payment } from "./payment.model.ts";
import { requestStore } from "../request/request.model.ts";
import { MIN_FEE } from "../request/request.service.ts";
import { ADMIN_ID } from "../user/user.model.ts";
import type { UserId } from "../user/user.model.ts";
import { notify } from "../notification/notification.service.ts";
import { db } from "../../db.ts";
import { config } from "../../config.ts";
import { AppError } from "../../utils/appError.ts";
import { createSession, getSession } from "../../utils/stripe.ts";
import type { StripeSession } from "../../utils/stripe.ts";

const payments = db.collection("payments");
const requests = db.collection("requests");

export const getMine = (userId: UserId) => paymentStore.all({ customerId: userId });

export const getOne = async (userId: UserId, id: number) => {
  const payment = await paymentStore.find(id);
  if (payment.customerId !== userId) throw new AppError(404, "Payment not found");
  return payment;
};

// Marks a Stripe payment as PAID, once. Calling it again changes nothing.
// 1) this payment must still be PENDING (only one call wins)  2) the request must still wait for payment
// If another payment already paid the request, this one is stored as DUPLICATE for a manual refund.
const accept = async (payment: Payment, session: StripeSession) => {
  const claimed = await payments.updateOne(
    { id: payment.id, status: { $in: ["PENDING", "CANCELLED", "FAILED"] } },
    { $set: { status: "PAID", paidAt: new Date().toISOString(), paymentIntentId: session.payment_intent ?? "" } },
  );
  if (!claimed.modifiedCount) return paymentStore.find(payment.id); // already handled

  const paidRequest = await requests.updateOne(
    { id: payment.requestId, status: "AWAITING_PAYMENT" },
    { $set: { status: "PAID", paymentStatus: "PAID" }, $push: { history: { status: "PAID", time: new Date().toISOString() } } as any },
  );
  if (!paidRequest.modifiedCount) {
    await payments.updateOne({ id: payment.id }, { $set: { status: "DUPLICATE" } });
    await notify(ADMIN_ID, "Duplicate payment", `${payment.requestNumber} was paid twice (Stripe ${session.id}). Please refund one payment.`);
    return paymentStore.find(payment.id);
  }

  const request = await requestStore.find(payment.requestId);
  await notify(request.customerId, "Payment received", `Thank you! BDT ${payment.amount} was paid for ${request.requestNumber}.`);
  if (request.operatorId) await notify(request.operatorId, "Payment received", `${request.requestNumber} is paid. You can record the recycling now.`);
  await notify(ADMIN_ID, "Payment received", `${request.requestNumber} was paid (BDT ${payment.amount}).`);
  return paymentStore.find(payment.id);
};

// A pending payment whose Stripe session is gone or never paid
const release = async (payment: Payment, status: "CANCELLED" | "FAILED") => {
  const changed = await payments.updateOne({ id: payment.id, status: "PENDING" }, { $set: { status } });
  if (changed.modifiedCount) {
    await requests.updateOne({ id: payment.requestId, paymentStatus: "PENDING" }, { $set: { paymentStatus: "UNPAID" } });
  }
};

// Pay Now: the browser sends only the request id. The amount is the final fee saved in the database.
export const start = async (userId: UserId, requestId: number) => {
  const request = await requestStore.find(requestId);
  if (request.customerId !== userId) throw new AppError(404, "Request not found");
  if (request.paymentStatus === "PAID") throw new AppError(409, "This request is already paid");
  if (request.status !== "AWAITING_PAYMENT" || !request.finalFee) throw new AppError(409, "This request is not waiting for payment");

  // Stripe refuses very small amounts. Old requests (before the BDT 70 minimum) may be below it.
  if (request.finalFee < MIN_FEE) {
    throw new AppError(409, `The fee is BDT ${request.finalFee}. Card payment needs at least BDT ${MIN_FEE}, so this request cannot be paid online yet. Please contact us.`);
  }

  // The customer may have paid and closed the page before coming back. Check the old sessions first.
  for (const old of await paymentStore.all({ requestId, status: "PENDING" })) {
    const session = await getSession(old.transactionId);
    if (session.payment_status === "paid") {
      await accept(old, session);
      return { paid: true as const };
    }
  }
  await payments.updateMany({ requestId, status: "PENDING" }, { $set: { status: "CANCELLED" } });

  const session = await createSession({
    amount: request.finalFee,
    name: `Waste pickup ${request.requestNumber}`,
    requestId,
    returnUrl: `${config.clientUrl}/dashboard/payments/result?session_id={CHECKOUT_SESSION_ID}`,
  });
  await paymentStore.create({
    requestId,
    requestNumber: request.requestNumber,
    customerId: userId,
    transactionId: session.id,
    amount: request.finalFee,
    method: "Stripe",
    status: "PENDING",
  });
  request.paymentStatus = "PENDING";
  await requestStore.save(request);
  return { paid: false as const, clientSecret: session.client_secret as string };
};

// The customer comes back from Stripe. We ask Stripe what happened, we do not trust the browser.
export const verify = async (userId: UserId, sessionId: string) => {
  if (!sessionId.startsWith("cs_")) throw new AppError(400, "sessionId is not valid");
  const [payment] = await paymentStore.all({ transactionId: sessionId, customerId: userId });
  if (!payment) throw new AppError(404, "Payment not found");
  if (payment.status === "PAID" || payment.status === "DUPLICATE") return payment; // already handled

  const session = await getSession(sessionId);
  const request = await requestStore.find(payment.requestId);
  if (session.payment_status === "paid") {
    // the amount, the currency and the request must all match what we saved
    const right = session.amount_total === Math.round(payment.amount * 100) && session.currency === "bdt" && session.metadata?.requestId === String(request.id);
    if (!right) throw new AppError(409, "This payment does not match the request. Please contact us");
    return accept(payment, session);
  }
  if (session.status === "expired" && payment.status === "PENDING") await release(payment, "CANCELLED");
  return paymentStore.find(payment.id);
};
