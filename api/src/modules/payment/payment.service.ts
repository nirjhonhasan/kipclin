import { paymentStore } from "./payment.model.ts";
import type { UserId } from "../user/user.model.ts";
import { AppError } from "../../utils/appError.ts";

export const getMine = (userId: UserId) => paymentStore.all({ customerId: userId });

export const getOne = async (userId: UserId, id: number) => {
  const payment = await paymentStore.find(id);
  if (payment.customerId !== userId) throw new AppError(404, "Payment not found");
  return payment;
};
