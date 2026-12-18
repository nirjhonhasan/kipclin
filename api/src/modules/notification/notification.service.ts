import { notificationStore } from "./notification.model.ts";
import type { UserId } from "../user/user.model.ts";
import { AppError } from "../../utils/appError.ts";

export const notify = async (userId: UserId, title: string, message: string) => {
  await notificationStore.create({ userId, title, message, isRead: false });
};

export const getMine = (userId: UserId) => notificationStore.all({ userId });

export const markRead = async (userId: UserId, id: number) => {
  const notification = await notificationStore.find(id);
  if (notification.userId !== userId) throw new AppError(404, "Notification not found");
  notification.isRead = true;
  return notificationStore.save(notification);
};

export const markAllRead = async (userId: UserId) => {
  for (const notification of await notificationStore.all({ userId, isRead: false })) {
    notification.isRead = true;
    await notificationStore.save(notification);
  }
};
