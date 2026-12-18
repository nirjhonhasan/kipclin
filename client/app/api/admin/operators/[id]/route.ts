import { db } from "@/lib/auth"
import { endSessions, findOperator, isAdmin, reply } from "@/lib/admin-operators"

type Context = { params: Promise<{ id: string }> }

// Change the name or phone, or activate and deactivate the operator.
// A deactivated operator cannot log in, and Express refuses the old token at once.
export async function PATCH(request: Request, { params }: Context) {
  if (!(await isAdmin())) return reply("Only an admin can do this.", 403)
  const operator = await findOperator((await params).id)
  if (!operator) return reply("Operator not found.", 404)

  const data = await request.json().catch(() => ({}))
  const changes: Record<string, unknown> = {}
  if (data.name !== undefined) {
    if (!String(data.name).trim()) return reply("Enter the full name.", 400)
    changes.name = String(data.name).trim()
  }
  if (data.phone !== undefined) {
    if (!/^01[3-9]\d{8}$/.test(String(data.phone).trim())) return reply("Enter an 11 digit mobile number, like 01712345678.", 400)
    changes.phone = String(data.phone).trim()
  }
  if (data.isActive !== undefined) changes.banned = !data.isActive

  await db.collection("user").updateOne({ _id: operator._id }, { $set: { ...changes, updatedAt: new Date() } })
  if (changes.banned) await endSessions(operator._id)
  return Response.json({ success: true })
}

// Delete only an operator who has no request. Otherwise the admin can only deactivate.
export async function DELETE(_request: Request, { params }: Context) {
  if (!(await isAdmin())) return reply("Only an admin can do this.", 403)
  const operator = await findOperator((await params).id)
  if (!operator) return reply("Operator not found.", 404)

  if ((await db.collection("requests").countDocuments({ operatorId: String(operator._id) })) > 0) {
    return reply("This operator has requests, so it cannot be deleted. Deactivate the operator instead.", 409)
  }
  await endSessions(operator._id)
  await db.collection("account").deleteMany({ userId: { $in: [operator._id, String(operator._id)] as never[] } })
  await db.collection("user").deleteOne({ _id: operator._id })
  return Response.json({ success: true })
}
