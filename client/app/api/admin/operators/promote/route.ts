import { ObjectId } from "mongodb"
import { db } from "@/lib/auth"
import { endSessions, isAdmin, reply } from "@/lib/admin-operators"

// Admin turns an existing customer into an operator. Only the server can change a role.
export async function POST(request: Request) {
  if (!(await isAdmin())) return reply("Only an admin can do this.", 403)

  const { userId } = await request.json().catch(() => ({ userId: "" }))
  if (typeof userId !== "string" || !/^[a-f0-9]{24}$/i.test(userId)) return reply("Choose a customer.", 400)

  // only a customer can be promoted (not an admin, and not someone who is already an operator)
  const user = await db.collection("user").findOneAndUpdate(
    { _id: new ObjectId(userId), role: { $regex: "^customer$", $options: "i" }, banned: { $ne: true } },
    { $set: { role: "OPERATOR" } },
    { returnDocument: "after" },
  )
  if (!user) return reply("This customer was not found, or is not a customer any more.", 404)

  await endSessions(user._id) // the new role starts at the next login
  return Response.json({ success: true, id: String(user._id), name: user.name })
}
