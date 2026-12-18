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

// Admin: approve, reassign, reject or cancel a request. Express checks the status rules.
export async function changeRequest(id: number, action: "approve" | "reassign" | "reject" | "cancel", body: object = {}) {
  const token = await getTokenFromServer()
  const response = await fetch(`${API_URL}/admin/requests/${id}/${action}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  }).catch(() => null)
  if (!response) return { success: false as const, message: "We could not reach the server. Please check that the API is running and try again." }
  const json = await response.json().catch(() => null)
  if (!json?.success) return { success: false as const, message: (json?.message as string) ?? "This did not work. Please try again." }

  revalidatePath("/admin", "layout")
  return { success: true as const }
}

// Customer: cancel own request. Express allows it only while the status is REQUESTED.
export async function cancelMyRequest(id: number) {
  const token = await getTokenFromServer()
  const response = await fetch(`${API_URL}/customer/requests/${id}/cancel`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => null)
  if (!response) return { success: false as const, message: "We could not reach the server. Please try again." }
  const json = await response.json().catch(() => null)
  if (!json?.success) return { success: false as const, message: (json?.message as string) ?? "This did not work. Please try again." }

  revalidatePath("/dashboard", "layout")
  return { success: true as const }
}

// Operator: schedule, collect, record recycling or complete. Express checks that the request is assigned to this operator.
export async function operatorCall(id: number, path: string, body: object = {}) {
  const token = await getTokenFromServer()
  const response = await fetch(`${API_URL}/operator/requests/${id}/${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  }).catch(() => null)
  if (!response) return { success: false as const, message: "We could not reach the server. Please check that the API is running and try again." }
  const json = await response.json().catch(() => null)
  if (!json?.success) return { success: false as const, message: (json?.message as string) ?? "This did not work. Please try again." }

  revalidatePath("/operator", "layout")
  return { success: true as const }
}

// Admin: create, change or delete something in the Express API (categories, areas, centers).
// Express checks the admin token again, so only an admin can use it.
export async function adminCall(path: string, method: "POST" | "PATCH" | "DELETE", body?: object) {
  const token = await getTokenFromServer()
  const response = await fetch(`${API_URL}/admin/${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  }).catch(() => null)
  if (!response) return { success: false as const, message: "We could not reach the server. Please check that the API is running and try again." }
  const json = await response.json().catch(() => null)
  if (!json?.success) return { success: false as const, message: (json?.message as string) ?? "This did not work. Please try again." }

  revalidatePath("/admin", "layout")
  return { success: true as const, message: (json.message as string | undefined) ?? "" }
}

// Customer: sends a message to the Gemini assistant through Express. interactionId continues the same chat.
export async function askAssistant(message: string, interactionId: string) {
  const token = await getTokenFromServer()
  const response = await fetch(`${API_URL}/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ message, interactionId }),
  }).catch(() => null)
  if (!response) return { success: false as const, message: "We could not reach the server. Please try again." }
  const json = await response.json().catch(() => null)
  if (!json?.success) return { success: false as const, message: (json?.message as string) ?? "The assistant could not answer. Please try again." }
  return { success: true as const, reply: json.data.reply as string, interactionId: json.data.interactionId as string }
}
