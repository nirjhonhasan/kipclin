import { ObjectId } from "mongodb"
import { headers } from "next/headers"
import { auth, db } from "@/lib/auth"

// Used by the operator routes: only a logged in Admin may continue.
export async function isAdmin() {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user.role === "ADMIN"
}

export const reply = (message: string, status: number) => Response.json({ success: false, message }, { status })

// The operator with this id, or null. Operators are normal Better Auth users with the role OPERATOR.
export async function findOperator(id: string) {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null
  return db.collection("user").findOne({ _id: new ObjectId(id), role: { $regex: "^operator$", $options: "i" } })
}

// Remove the login sessions of a user, so they must log in again
export const endSessions = (userId: ObjectId) => db.collection("session").deleteMany({ userId: { $in: [userId, String(userId)] as never[] } })

// Customers that an admin can turn into operators (not disabled accounts)
export async function getCustomers() {
  const users = await db.collection("user").find({ role: { $regex: "^customer$", $options: "i" }, banned: { $ne: true } }).sort({ createdAt: -1 }).toArray()
  return users.map((user) => ({ id: String(user._id), name: String(user.name ?? ""), email: String(user.email ?? ""), phone: String(user.phone ?? ""), image: (user.image as string | undefined) ?? "" }))
}
