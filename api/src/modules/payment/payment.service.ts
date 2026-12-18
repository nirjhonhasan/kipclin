import { paymentStore } from "./payment.model.ts";
import { CUSTOMER_ID } from "../user/user.model.ts";
import { AppError } from "../../utils/appError.ts";

export const getMine = () => paymentStore.all({ customerId: CUSTOMER_ID });

export const getOne = async (id: number) => {
  const payment = await paymentStore.find(id);
  if (payment.customerId !== CUSTOMER_ID) throw new AppError(404, "Payment not found");
  return payment;
};
