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

// Logged-in users come from Better Auth and have text ids. The sample users above have number ids.
export type UserId = number | string;

// TEMPORARY: admin notifications are saved for this sample admin until the admin has a real inbox.
export const ADMIN_ID = 3;
