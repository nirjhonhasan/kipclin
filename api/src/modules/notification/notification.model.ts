import { createStore } from "../../utils/store.ts";

export type Notification = { id: number; userId: number; title: string; message: string; isRead: boolean };

export const notificationStore = createStore<Notification>("Notification", "notifications");
