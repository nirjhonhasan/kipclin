import { createStore } from "../../utils/store.ts";
import type { UserId } from "../user/user.model.ts";

export type Payment = {
  id: number;
  requestId: number;
  requestNumber: string;
  customerId: UserId;
  transactionId: string;
  amount: number;
  method: string;
  status: "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "DUPLICATE";
  paidAt?: string;
};

export const paymentStore = createStore<Payment>("Payment", "payments");
