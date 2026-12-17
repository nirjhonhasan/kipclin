import { paymentStore } from "./payment.model.ts";
import { CUSTOMER_ID } from "../user/user.model.ts";
import { AppError } from "../../utils/appError.ts";

export const getMine = () => paymentStore.all().filter((p) => p.customerId === CUSTOMER_ID);

export const getOne = (id: number) => {
  const payment = paymentStore.find(id);
  if (payment.customerId !== CUSTOMER_ID) throw new AppError(404, "Payment not found");
  return payment;
};
