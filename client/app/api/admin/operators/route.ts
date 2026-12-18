import { randomBytes } from "node:crypto"
import { auth, db } from "@/lib/auth"
import { endSessions, isAdmin, reply } from "@/lib/admin-operators"

// Admin creates an operator. The operator gets a temporary password, shown once to the admin.
export async function POST(request: Request) {
  if (!(await isAdmin())) return reply("Only an admin can do this.", 403)

  const data = await request.json().catch(() => ({}))
  const name = String(data.name ?? "").trim()
  const email = String(data.email ?? "").trim().toLowerCase()
  const phone = String(data.phone ?? "").trim()
  if (!name) return reply("Enter the full name.", 400)
  if (!/^\S+@\S+\.\S+$/.test(email)) return reply("Enter a correct email address.", 400)
  if (!/^01[3-9]\d{8}$/.test(phone)) return reply("Enter an 11 digit mobile number, like 01712345678.", 400)

  const password = randomBytes(6).toString("base64url")
  try {
    await auth.api.signUpEmail({ body: { name, email, password, phone } })
  } catch {
    return reply("An account with this email already exists.", 409)
  }

  // registration always makes a CUSTOMER, so we change the role here, on the server
  const user = await db.collection("user").findOneAndUpdate({ email }, { $set: { role: "OPERATOR" } }, { returnDocument: "after" })
  if (user) await endSessions(user._id)
  return Response.json({ success: true, id: String(user?._id), email, password }, { status: 201 })
}
