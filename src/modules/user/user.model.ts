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

export const userStore = createStore<User>("User", [
  { id: 1, name: "Sample Customer", email: "customer@example.com", phone: "01700000000", image: "", role: "CUSTOMER", isActive: true },
  { id: 2, name: "Sample Operator", email: "operator@example.com", phone: "01800000000", image: "", role: "OPERATOR", isActive: true },
  { id: 3, name: "Sample Admin", email: "admin@example.com", phone: "01900000000", image: "", role: "ADMIN", isActive: true },
]);

// TEMPORARY: there is no login yet, so these act as the logged-in users
export const CUSTOMER_ID = 1;
export const OPERATOR_ID = 2;
export const ADMIN_ID = 3;
