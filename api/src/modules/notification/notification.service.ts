import { notificationStore } from "./notification.model.ts";
import { CUSTOMER_ID } from "../user/user.model.ts";
import { AppError } from "../../utils/appError.ts";

export const notify = async (userId: number, title: string, message: string) => {
  await notificationStore.create({ userId, title, message, isRead: false });
};

export const getMine = () => notificationStore.all({ userId: CUSTOMER_ID });

export const markRead = async (id: number) => {
  const notification = await notificationStore.find(id);
  if (notification.userId !== CUSTOMER_ID) throw new AppError(404, "Notification not found");
  notification.isRead = true;
  return notificationStore.save(notification);
};

export const markAllRead = async () => {
  for (const notification of await notificationStore.all({ userId: CUSTOMER_ID, isRead: false })) {
    notification.isRead = true;
    await notificationStore.save(notification);
  }
};
