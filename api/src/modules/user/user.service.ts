import { db } from "../../db.ts";
import { requestStore } from "../request/request.model.ts";
import { AppError } from "../../utils/appError.ts";
import { ObjectId } from "mongodb";

// Name, phone and photo are saved by Better Auth (the profile page), so /me only reads the token.
export const updateMe = () => {
  throw new AppError(501, "Change your profile on the website profile page");
};

// Operators are real accounts: Better Auth saves them in the "user" collection with role OPERATOR
const accounts = () => db.collection("user");
const isOperator = { role: { $regex: "^operator$", $options: "i" } };
const toOperator = (user: any, assigned = 0, completed = 0) => ({ id: String(user._id), name: user.name as string, email: user.email as string, phone: (user.phone ?? "") as string, image: (user.image ?? "") as string, isActive: !user.banned, assigned, completed });

export const getOperators = async () => {
  const requests = await requestStore.all();
  const operators = await accounts().find(isOperator).toArray();
  return operators.map((user) => {
    const mine = requests.filter((r) => r.operatorId === String(user._id));
    return toOperator(user, mine.length, mine.filter((r) => r.status === "COMPLETED").length);
  });
};

export const findOperator = async (id: string) => {
  const user = /^[a-f0-9]{24}$/i.test(id) ? await accounts().findOne({ _id: new ObjectId(id), ...isOperator }) : null;
  if (!user) throw new AppError(404, "Operator not found");
  return toOperator(user);
};

export const getOperator = async (id: string) => {
  const operator = await findOperator(id);
  const requests = await requestStore.all({ operatorId: id });
  const completed = requests.filter((r) => r.status === "COMPLETED").length;
  return { ...operator, assigned: requests.length, completed, requests, statistics: { assigned: requests.length, completed } };
};
