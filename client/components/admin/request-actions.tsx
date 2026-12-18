"use client"

import { useState } from "react"
import { Ban, Check, UserCog, X } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { changeRequest } from "@/lib/actions"
import type { Operator } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"

const box = "w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

// What the admin can do with this request now (ADM-07). Express checks the same rules again.
export function RequestActions({ id, status, operatorId, operators }: { id: number; status: string; operatorId?: string; operators: Operator[] }) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState("")
  const [confirmCancel, setConfirmCancel] = useState(false)

  const canAssign = status === "REQUESTED" || status === "APPROVED" || status === "SCHEDULED"
  const canReject = status === "REQUESTED" || status === "APPROVED"
  if (!canAssign) return <p className="text-sm text-muted-foreground">No action is needed. This request is {status.toLowerCase().replace("_", " ")}.</p>

  async function run(action: "approve" | "reassign" | "reject" | "cancel", body: object = {}) {
    setError("")
    setLoading(action)
    const result = await changeRequest(id, action, body).catch(() => ({ success: false as const, message: "Something went wrong. Please refresh the page and try again." }))
    setLoading("")
    if (!result.success) setError(result.message)
    setConfirmCancel(false)
  }

  // approve (new request) or reassign (already has an operator)
  function handleAssign(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as { operatorId?: string }
    if (!data.operatorId) return setError("Choose an operator.")
    run(status === "REQUESTED" ? "approve" : "reassign", { operatorId: data.operatorId })
  }

  function handleReject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as { reason?: string }
    if (!data.reason?.trim()) return setError("Write the reason for the customer.")
    run("reject", { reason: data.reason.trim() })
  }

  const active = operators.filter((operator) => operator.isActive)

  return (
    <div className="space-y-6">
      <form onSubmit={handleAssign} noValidate className="space-y-3">
        <Label htmlFor="operatorId" className="text-base">{status === "REQUESTED" ? "Approve and assign an operator" : "Reassign to another operator"}</Label>
        {active.length === 0 ? (
          <p className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">There is no operator yet. Make a user an operator first.</p>
        ) : (
          <select id="operatorId" name="operatorId" defaultValue={status === "REQUESTED" ? "" : operatorId ?? ""} className={`${box} h-11`}>
            <option value="" disabled>Choose an operator</option>
            {active.map((operator) => <option key={operator.id} value={operator.id}>{operator.name} ({operator.email})</option>)}
          </select>
        )}
        <Button type="submit" disabled={Boolean(loading) || active.length === 0} className={`h-11 px-5 ${primaryButtonStyle}`}>
          {status === "REQUESTED" ? <Check /> : <UserCog />}
          {loading === "approve" || loading === "reassign" ? "Saving..." : status === "REQUESTED" ? "Approve and assign" : "Reassign"}
        </Button>
      </form>

      {canReject && (
        <form onSubmit={handleReject} noValidate className="space-y-3 border-t pt-6">
          <Label htmlFor="reason" className="text-base">Reject with a reason</Label>
          <textarea id="reason" name="reason" rows={2} placeholder="The customer will see this reason" className={`${box} py-2`} />
          <Button type="submit" variant="outline" disabled={Boolean(loading)} className="h-11 px-5 text-destructive">
            <X /> {loading === "reject" ? "Rejecting..." : "Reject request"}
          </Button>
        </form>
      )}

      <div className="border-t pt-6">
        {confirmCancel ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm">Cancel this request?</span>
            <Button type="button" disabled={Boolean(loading)} onClick={() => run("cancel")} className="h-11 bg-destructive px-5 text-white hover:bg-destructive/90">{loading === "cancel" ? "Cancelling..." : "Yes, cancel it"}</Button>
            <Button type="button" variant="outline" onClick={() => setConfirmCancel(false)} className="h-11 px-5">No</Button>
          </div>
        ) : (
          <Button type="button" variant="outline" onClick={() => setConfirmCancel(true)} className="h-11 px-5"><Ban /> Cancel request</Button>
        )}
      </div>

      <FormError message={error} />
    </div>
  )
}
