import { userStore } from "./user.model.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";

// Name, phone and photo are saved by Better Auth (the profile page), so /me only reads the token.
export const updateMe = () => {
  throw new AppError(501, "Change your profile on the website profile page");
};

export const getOperators = () => userStore.all({ role: "OPERATOR" });

export const getOperator = async (id: number) => {
  const operator = await userStore.find(id);
  if (operator.role !== "OPERATOR") throw new AppError(404, "Operator not found");
  const requests = await requestStore.all({ operatorId: id });
  const completed = requests.filter((r) => r.status === "COMPLETED").length;
  return { ...operator, requests, statistics: { assigned: requests.length, completed } };
};
