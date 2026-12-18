"use server"

import { revalidatePath } from "next/cache"
import { API_URL } from "@/lib/api"

// Marks all notifications as read, then refreshes the dashboard.
export async function markAllNotificationsRead() {
  await fetch(`${API_URL}/notifications/read-all`, { method: "PATCH" })
  revalidatePath("/dashboard", "layout")
}
