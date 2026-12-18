// Gets data from our Express API (api/ folder). Used inside server components.
// If the API is off or fails, we return an empty list, so the page still opens.
import getTokenFromServer from "@/lib/TokenFromServer"

export const API_URL = process.env.API_URL ?? "http://localhost:8000/api/v1"

export type Category = {
  id: number
  name: string
  description: string
  image: string
  acceptedExamples: string[]
  pricePerKg: number
  isActive?: boolean
}

export type Area = { id: number; name: string; city: string; description: string; isActive?: boolean }

async function getList<T>(path: string): Promise<T[]> {
  try {
    const response = await fetch(API_URL + path, { cache: "no-store" })
    const json = await response.json()
    return json.data ?? []
  } catch {
    return []
  }
}

export const getCategories = () => getList<Category>("/categories")
export const getAreas = () => getList<Area>("/areas")

// One category by id. Returns null when it does not exist (or is not active).
export async function getCategory(id: string): Promise<Category | null> {
  try {
    const response = await fetch(`${API_URL}/categories/${id}`, { cache: "no-store" })
    const json = await response.json()
    return json.success ? json.data : null
  } catch {
    return null
  }
}

// ---------- Customer dashboard ----------
// Note: the API has no login check yet, so it answers for the sample customer (id 1).

export type RequestItem = {
  categoryId?: number
  categoryName: string
  unitPrice?: number
  estimatedWeight: number
  actualWeight?: number
  recyclableWeight?: number
  nonRecyclableWeight?: number
  description?: string
  processingStatus?: string
  processingNotes?: string
}

export type PickupRequest = {
  id: number
  requestNumber: string
  customerName?: string
  areaId?: number
  address: string
  preferredDate: string
  preferredSlot: string
  scheduledDate?: string
  scheduledSlot?: string
  items: RequestItem[]
  estimatedFee: number
  finalFee?: number
  status: string
  paymentStatus: string
  createdAt: string
  instructions?: string
  collectionDate?: string
  collectionNotes?: string
  proofImage?: string
  rejectionReason?: string
  history?: { status: string; time: string }[]
  operatorId?: string
  operatorName?: string
}

export type CustomerStats = {
  totalRequests: number
  activeRequests: number
  byStatus: Record<string, number>
  totalCollectedKg: number
  wasteByCategory: Record<string, number>
  recyclableKg: number
  nonRecyclableKg: number
  totalPaid: number
  amountDue: number
  monthlyRequests: Record<string, number>
  monthlySpent: Record<string, number>
  monthlyCollectedKg: Record<string, number>
}

export type AppNotification = { id: number; title: string; message: string; isRead: boolean }

async function getData<T>(path: string): Promise<T | null> {
  try {
    const token = await getTokenFromServer()
    const response = await fetch(API_URL + path, { cache: "no-store", headers: { Authorization: `Bearer ${token}` } })
    const json = await response.json()
    return json.success ? json.data : null
  } catch {
    return null
  }
}

export const getCustomerStats = () => getData<CustomerStats>("/customer/stats")

export async function getCustomerRequests(): Promise<PickupRequest[]> {
  const data = await getData<{ items: PickupRequest[] }>("/customer/requests?limit=100")
  return data?.items ?? []
}

export type Payment = { id: number; requestId: number; requestNumber: string; transactionId: string; amount: number; method: string; status: "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "DUPLICATE"; paidAt?: string }

// The payments of the logged in customer
export async function getMyPayments(): Promise<Payment[] | null> {
  return getData<Payment[]>("/customer/payments")
}

// Starts a payment (no amount is sent, Express uses the saved fee) and returns what the checkout page needs.
export async function createCheckout(id: string): Promise<{ clientSecret?: string; paid?: boolean; message?: string }> {
  try {
    const token = await getTokenFromServer()
    const response = await fetch(`${API_URL}/customer/requests/${id}/pay`, { method: "POST", cache: "no-store", headers: { Authorization: `Bearer ${token}` } })
    const json = await response.json()
    return json.success ? json.data : { message: json.message }
  } catch {
    return { message: "We could not reach the server. Please try again." }
  }
}

// The customer is back from Stripe. Express asks Stripe if the money arrived, and marks the payment.
export async function verifyPayment(sessionId: string): Promise<{ payment: Payment | null; message?: string }> {
  try {
    const token = await getTokenFromServer()
    const response = await fetch(`${API_URL}/customer/payments/verify`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ sessionId }),
    })
    const json = await response.json()
    return json.success ? { payment: json.data } : { payment: null, message: json.message }
  } catch {
    return { payment: null, message: "We could not reach the server." }
  }
}

// One request of the customer. null when it does not exist or belongs to someone else.
export const getMyRequest = (id: string) => getData<PickupRequest>(`/customer/requests/${id}`)

// ---------- Admin ----------
// All categories, active and not active
export const getAdminCategories = async () => (await getData<Category[]>("/admin/categories")) ?? []

// All service areas, active and not active
export const getAdminAreas = async () => (await getData<Area[]>("/admin/areas")) ?? []

// All recycling centers, active and not active
export const getAdminCenters = async () => (await getData<Center[]>("/admin/recycling-centers")) ?? []

// ---------- Admin requests ----------
export type Operator = { id: string; name: string; email: string; phone: string; image?: string; isActive: boolean; assigned: number; completed: number }

export const getOperators = async () => (await getData<Operator[]>("/admin/operators")) ?? []
export const getOperator = (id: string) => getData<Operator & { requests: PickupRequest[] }>(`/admin/operators/${id}`)
export const getAdminRequest = (id: string) => getData<PickupRequest>(`/admin/requests/${id}`)
export const getAdminRequests = (query: string) =>
  getData<{ items: PickupRequest[]; total: number; page: number; limit: number }>(`/admin/requests?limit=8&${query}`)

// One page of the customer's requests. query is like "search=glass&status=PAID&sort=oldest&page=2"
export const getMyRequests = (query: string) =>
  getData<{ items: PickupRequest[]; total: number; page: number; limit: number }>(`/customer/requests?limit=6&${query}`)

export async function getNotifications(): Promise<AppNotification[]> {
  return (await getData<AppNotification[]>("/notifications")) ?? []
}

// ---------- Operator dashboard ----------
// Note: the API answers for the sample operator (id 2) until JWT is added.

export type OperatorStats = {
  totalRequests: number
  byStatus: Record<string, number>
  totalCollectedKg: number
  wasteByCategory: Record<string, number>
  toSchedule: number
  toCollect: number
  toProcess: number
  completed: number
  recyclableKg: number
  nonRecyclableKg: number
  recyclingByCategory: Record<string, { recyclable: number; nonRecyclable: number }>
  monthlyCollectedKg: Record<string, number>
  monthlyAssigned: Record<string, number>
  processedKgByCenter: Record<string, number>
}

export type Center = { id: number; name: string; address?: string; contactNumber?: string; isActive?: boolean }

export const getOperatorStats = () => getData<OperatorStats>("/operator/stats")
export const getCenters = async () => (await getData<Center[]>("/operator/recycling-centers")) ?? []

export const getOperatorRequestsPage = (query: string) =>
  getData<{ items: PickupRequest[]; total: number; page: number; limit: number }>(`/operator/requests?${query}&limit=8`)
export const getOperatorRequest = (id: string) => getData<PickupRequest>(`/operator/requests/${id}`)

export async function getOperatorRequests(): Promise<PickupRequest[]> {
  const data = await getData<{ items: PickupRequest[] }>("/operator/requests?limit=100")
  return data?.items ?? []
}

// ---------- Admin dashboard ----------
// Note: the API has no login check yet, so it answers as the admin for everyone.

export type AdminStats = {
  totalRequests: number
  byStatus: Record<string, number>
  totalCollectedKg: number
  wasteByCategory: Record<string, number>
  totalCustomers: number
  totalOperators: number
  activeOperators: number
  toApprove: number
  awaitingPaymentCount: number
  awaitingPaymentAmount: number
  recyclableKg: number
  nonRecyclableKg: number
  totalRevenue: number
  monthlyRequests: Record<string, number>
  monthlyCollectedKg: Record<string, number>
  monthlyRevenue: Record<string, number>
  collectedKgByArea: Record<string, number>
  processedKgByCenter: Record<string, number>
}

export const getAdminStats = () => getData<AdminStats>("/admin/stats")

export async function getRequestsToApprove(): Promise<PickupRequest[]> {
  const data = await getData<{ items: PickupRequest[] }>("/admin/requests?status=REQUESTED&sort=oldest&limit=6")
  return data?.items ?? []
}
