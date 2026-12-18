"use client"

import { useState } from "react"
import { Ban, CalendarCheck, CheckCheck, ImageUp, Truck } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { RecyclingForm } from "@/components/operator/recycling-form"
import { SelectBox } from "@/components/ui/select-box"
import { Button } from "@/components/ui/button"
import { operatorCall } from "@/lib/actions"
import type { Center, PickupRequest } from "@/lib/api"
import { formatMoney } from "@/lib/status"
import { primaryButtonStyle } from "@/lib/styles"

const SLOTS = ["09:00-12:00", "12:00-15:00", "15:00-18:00"]
const box = "h-11 w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
const label = "block space-y-1 text-sm font-medium"

// What the operator can do now, by status (OPR-03 to OPR-06). Express checks the same rules again.
export function OperatorActions({ request, centers }: { request: PickupRequest; centers: Center[] }) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [proof, setProof] = useState("")
  const [confirmCancel, setConfirmCancel] = useState(false)

  async function send(path: string, body: object) {
    setError("")
    setLoading(true)
    const result = await operatorCall(request.id, path, body).catch(() => ({ success: false as const, message: "Something went wrong. Please refresh the page and try again." }))
    setLoading(false)
    if (!result.success) setError(result.message)
  }

  function handleSchedule(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as { date: string; slot: string }
    if (!data.date) return setError("Choose the pickup date.")
    send("schedule", data)
  }

  function handleCollect(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>
    const items = request.items.map((item, index) => ({ categoryId: item.categoryId, actualWeight: Number(data[`weight-${index}`]) }))
    if (request.items.some((_, index) => data[`weight-${index}`] === "" || Number(data[`weight-${index}`]) < 0)) return setError("Enter the weight of every item. Use 0 if nothing was collected.")
    if (items.every((item) => item.actualWeight === 0)) return setError("The total weight cannot be 0.")
    send("collect", { items, notes: data.notes, proofImage: data.proofImage })
  }

  // the proof photo goes to imgbb through the website route
  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    setUploading(true)
    const body = new FormData()
    body.append("image", file)
    const response = await fetch("/api/upload", { method: "POST", body })
    const result = await response.json().catch(() => null)
    setUploading(false)
    if (!result?.success) return setError(result?.message ?? "The upload failed. You can paste an image link instead.")
    setError("")
    setProof(result.url)
  }

  // After approval the operator can cancel, until the waste is collected
  const cancelBox = (
    <div className="mt-6 border-t pt-6">
      {confirmCancel ? (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm">Cancel this request?</span>
          <Button type="button" disabled={loading} onClick={() => send("cancel", {})} className="h-11 bg-destructive px-5 text-white hover:bg-destructive/90">{loading ? "Cancelling..." : "Yes, cancel it"}</Button>
          <Button type="button" variant="outline" onClick={() => setConfirmCancel(false)} className="h-11 px-5">No</Button>
        </div>
      ) : (
        <Button type="button" variant="outline" onClick={() => setConfirmCancel(true)} className="h-11 px-5 text-destructive"><Ban /> Cancel request</Button>
      )}
    </div>
  )

  if (request.status === "APPROVED") {
    return (
      <>
      <form onSubmit={handleSchedule} noValidate className="space-y-3">
        <p className="text-sm text-muted-foreground">The customer asked for {request.preferredDate} · {request.preferredSlot}. Confirm the pickup time.</p>
        <label className={label}>Pickup date<input name="date" type="date" defaultValue={request.preferredDate.slice(0, 10)} className={box} /></label>
        <label className={label}>Time slot
          <SelectBox name="slot" defaultValue={request.preferredSlot} options={SLOTS.map((slot) => ({ value: slot, label: slot }))} />
        </label>
        <FormError message={error} />
        <Button type="submit" disabled={loading} className={`h-11 px-5 ${primaryButtonStyle}`}><CalendarCheck /> {loading ? "Saving..." : "Confirm pickup"}</Button>
      </form>
      {cancelBox}
      </>
    )
  }

  if (request.status === "SCHEDULED") {
    return (
      <>
      <form onSubmit={handleCollect} noValidate className="space-y-3">
        <p className="text-sm text-muted-foreground">Weigh the waste at the pickup. The customer pays by these weights.</p>
        {request.items.map((item, index) => (
          <label key={item.categoryName} className={label}>{item.categoryName} (kg) <span className="font-normal text-muted-foreground">· estimated {item.estimatedWeight} kg</span>
            <input name={`weight-${index}`} type="number" step="any" min="0" inputMode="decimal" className={box} />
          </label>
        ))}
        <label className={label}>Notes (optional)<input name="notes" className={box} /></label>
        <div className={label}>
          <label htmlFor="proofImage">Proof photo (optional)</label>
          <div className="flex gap-2">
            <input id="proofImage" name="proofImage" value={proof} onChange={(event) => setProof(event.target.value)} placeholder="Image link, or upload a file" className={`${box} min-w-0 flex-1`} />
            <Button type="button" variant="outline" disabled={uploading} onClick={() => document.getElementById("proof-file")?.click()} className="h-11 px-4"><ImageUp /> {uploading ? "Uploading..." : "Upload"}</Button>
            <input id="proof-file" type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </div>
        </div>
        <FormError message={error} />
        <Button type="submit" disabled={loading} className={`h-11 px-5 ${primaryButtonStyle}`}><Truck /> {loading ? "Saving..." : "Record collection"}</Button>
      </form>
      {cancelBox}
      </>
    )
  }

  if (request.status === "COLLECTED" || request.status === "AWAITING_PAYMENT") {
    return <p className="rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">The waste is collected. We are waiting for the customer to pay {formatMoney(request.finalFee ?? request.estimatedFee)}. You can record the recycling after the payment.</p>
  }

  if (request.status === "PAID") {
    const done = request.items.every((item) => item.processingStatus === "PROCESSED")
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">The customer has paid. Record the recycling result of every item, then complete the request.</p>
        <ul className="space-y-3">
          {request.items.map((item) => <RecyclingForm key={item.categoryId ?? item.categoryName} requestId={request.id} item={item} centers={centers} />)}
        </ul>
        <FormError message={error} />
        <Button type="button" disabled={!done || loading} onClick={() => send("complete", {})} className={`h-11 px-5 ${primaryButtonStyle}`}><CheckCheck /> {loading ? "Saving..." : done ? "Complete request" : "Process every item first"}</Button>
      </div>
    )
  }

  return <p className="text-sm text-muted-foreground">No action is needed. This request is {request.status.toLowerCase().replace("_", " ")}.</p>
}
