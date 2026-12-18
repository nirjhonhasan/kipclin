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

// Sends a new pickup request to Express. The fee is calculated on the server, not here.
export async function createPickupRequest(body: object) {
  const token = await getTokenFromServer()
  const response = await fetch(`${API_URL}/customer/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  })
  const json = await response.json().catch(() => null)
  if (!json?.success) return { success: false as const, message: (json?.message as string) ?? "We could not send your request. Please try again." }

  revalidatePath("/dashboard", "layout")
  return { success: true as const, requestNumber: json.data.requestNumber as string }
}
