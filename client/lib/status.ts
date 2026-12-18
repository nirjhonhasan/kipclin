// How each request status looks: a name, a chart color and badge colors.
export const statusInfo: Record<string, { label: string; color: string; badge: string }> = {
  REQUESTED: { label: "Requested", color: "#FACC15", badge: "bg-yellow-100 text-yellow-800" },
  APPROVED: { label: "Approved", color: "#38BDF8", badge: "bg-sky-100 text-sky-800" },
  SCHEDULED: { label: "Scheduled", color: "#A78BFA", badge: "bg-violet-100 text-violet-800" },
  COLLECTED: { label: "Collected", color: "#FB923C", badge: "bg-orange-100 text-orange-800" },
  AWAITING_PAYMENT: { label: "Awaiting payment", color: "#FB923C", badge: "bg-orange-100 text-orange-800" },
  PAID: { label: "Paid", color: "#84CC16", badge: "bg-lime-100 text-lime-800" },
  COMPLETED: { label: "Completed", color: "#3F6212", badge: "bg-green-100 text-green-900" },
  REJECTED: { label: "Rejected", color: "#DC2626", badge: "bg-red-100 text-red-800" },
  CANCELLED: { label: "Cancelled", color: "#94A3B8", badge: "bg-slate-100 text-slate-700" },
}

// The normal road of a request, from the first step to the last
export const progressSteps = ["REQUESTED", "APPROVED", "SCHEDULED", "AWAITING_PAYMENT", "PAID", "COMPLETED"]

// "2026-12-18T..." -> "18 Dec 2026" (always UTC, so the server and browser show the same text)
export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })

export const formatKg = (value: number) => `${Math.round(value * 10) / 10} kg`
export const formatMoney = (value: number) => `BDT ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`

// "2026-12-18T10:30:00Z" -> "18 Dec 2026, 10:30" (UTC)
export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" })
