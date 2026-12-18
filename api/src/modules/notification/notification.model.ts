import { createStore } from "../../utils/store.ts";
import type { UserId } from "../user/user.model.ts";

export type Notification = { id: number; userId: UserId; title: string; message: string; isRead: boolean };

export const notificationStore = createStore<Notification>("Notification", "notifications");
