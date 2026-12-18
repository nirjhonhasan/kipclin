"use client"

import { useState } from "react"
import { Ban } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import { cancelMyRequest } from "@/lib/actions"

// The customer can cancel only before the admin approves (status REQUESTED).
// After that, only the operator or the admin can cancel, and Express checks the same rule.
export function CancelRequest({ id, status }: { id: number; status: string }) {
  const [confirm, setConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  if (status === "APPROVED" || status === "SCHEDULED") {
    return <p className="rounded-xl bg-secondary p-4 text-sm text-deep">This request is approved, so you cannot cancel it here. If you need to cancel, please contact us and the operator or admin can do it.</p>
  }
  if (status !== "REQUESTED") return null

  async function cancel() {
    setError("")
    setLoading(true)
    const result = await cancelMyRequest(id).catch(() => ({ success: false as const, message: "Something went wrong. Please refresh the page and try again." }))
    setLoading(false)
    if (!result.success) setError(result.message)
    setConfirm(false)
  }

  return (
    <div className="space-y-3">
      {confirm ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-red-50 p-4">
          <span className="text-sm font-medium text-red-800">Cancel this request? You cannot undo it.</span>
          <Button type="button" disabled={loading} onClick={cancel} className="h-11 bg-destructive px-5 text-white hover:bg-destructive/90">{loading ? "Cancelling..." : "Yes, cancel it"}</Button>
          <Button type="button" variant="outline" onClick={() => setConfirm(false)} className="h-11 px-5">No</Button>
        </div>
      ) : (
        <Button type="button" variant="outline" onClick={() => setConfirm(true)} className="h-11 px-5 text-destructive"><Ban /> Cancel request</Button>
      )}
      <FormError message={error} />
    </div>
  )
}
