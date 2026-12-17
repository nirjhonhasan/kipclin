import { userStore, CUSTOMER_ID } from "./user.model.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";
import { text } from "../../utils/validate.ts";

export const getMe = () => userStore.find(CUSTOMER_ID);

// Only name, phone and image can change. Email and role cannot.
export const updateMe = (body: any) => {
  const user = getMe();
  const name = text(body.name ?? user.name, "name");
  const phone = text(body.phone ?? user.phone, "phone");
  return Object.assign(user, { name, phone, image: String(body.image ?? user.image) });
};

export const getOperators = () => userStore.all().filter((u) => u.role === "OPERATOR");

export const getOperator = (id: number) => {
  const operator = userStore.find(id);
  if (operator.role !== "OPERATOR") throw new AppError(404, "Operator not found");
  const requests = requestStore.all().filter((r) => r.operatorId === id);
  const completed = requests.filter((r) => r.status === "COMPLETED").length;
  return { ...operator, requests, statistics: { assigned: requests.length, completed } };
};
