"use server"

import { revalidatePath } from "next/cache"
import { API_URL } from "@/lib/api"
import getTokenFromServer from "@/lib/TokenFromServer"

// Marks all notifications as read, then refreshes the dashboard.
export async function markAllNotificationsRead() {
  const token = await getTokenFromServer()
  await fetch(`${API_URL}/notifications/read-all`, { method: "PATCH", headers: { Authorization: `Bearer ${token}` } })
  revalidatePath("/dashboard", "layout")
}
