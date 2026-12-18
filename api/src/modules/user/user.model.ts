import { createStore } from "../../utils/store.ts";

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  image: string;
  role: "CUSTOMER" | "OPERATOR" | "ADMIN";
  isActive: boolean;
};

export const userStore = createStore<User>("User", "users");

// TEMPORARY: there is no login yet, so these ids act as the logged-in users.
// Better Auth will replace them. A user with each id must exist in the "users" collection.
export const CUSTOMER_ID = 1;
export const OPERATOR_ID = 2;
export const ADMIN_ID = 3;
