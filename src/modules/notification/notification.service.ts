import { notificationStore } from "./notification.model.ts";
import { CUSTOMER_ID } from "../user/user.model.ts";
import { AppError } from "../../utils/appError.ts";

export const notify = (userId: number, title: string, message: string) => {
  notificationStore.create({ userId, title, message, isRead: false });
};

export const getMine = () => notificationStore.all().filter((n) => n.userId === CUSTOMER_ID);

export const markRead = (id: number) => {
  const notification = notificationStore.find(id);
  if (notification.userId !== CUSTOMER_ID) throw new AppError(404, "Notification not found");
  notification.isRead = true;
  return notification;
};

export const markAllRead = () => getMine().forEach((n) => (n.isRead = true));
