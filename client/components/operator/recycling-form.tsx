"use client"

import { useState } from "react"
import { CheckCircle2, Recycle } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import { operatorCall } from "@/lib/actions"
import type { Center, RequestItem } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"

const box = "h-11 w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

// One item of a PAID request: how many kg can be recycled and how many cannot.
// Express checks that the two weights add up to the collected weight.
export function RecyclingForm({ requestId, item, centers }: { requestId: number; item: RequestItem; centers: Center[] }) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  if (item.processingStatus === "PROCESSED") {
    return (
      <li className="flex items-center gap-3 rounded-xl bg-secondary p-4 text-sm">
        <CheckCircle2 className="size-5 shrink-0 text-deep" />
        <span><strong>{item.categoryName}</strong>: {item.recyclableWeight} kg recycled, {item.nonRecyclableWeight} kg not recyclable</span>
      </li>
    )
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>
    const yes = Number(data.recyclableWeight)
    const no = Number(data.nonRecyclableWeight)

    if (data.recyclableWeight === "" || data.nonRecyclableWeight === "" || yes < 0 || no < 0) return setError("Enter both weights. Use 0 if there is none.")
    if (Math.abs(yes + no - (item.actualWeight ?? 0)) > 0.001) return setError(`The two weights must add up to ${item.actualWeight} kg.`)
    if (!data.centerId) return setError("Choose the recycling center.")

    setError("")
    setLoading(true)
    const result = await operatorCall(requestId, `items/${item.categoryId}/recycling`, { recyclableWeight: yes, nonRecyclableWeight: no, centerId: Number(data.centerId), notes: data.notes })
    setLoading(false)
    if (!result.success) setError(result.message)
  }

  return (
    <li className="rounded-xl border p-4">
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <p className="flex items-center gap-2 font-medium"><Recycle className="size-4 text-deep" /> {item.categoryName} <span className="font-normal text-muted-foreground">· {item.actualWeight} kg collected</span></p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-sm">Recyclable (kg)<input name="recyclableWeight" type="number" step="any" min="0" inputMode="decimal" className={box} /></label>
          <label className="space-y-1 text-sm">Not recyclable (kg)<input name="nonRecyclableWeight" type="number" step="any" min="0" inputMode="decimal" className={box} /></label>
        </div>
        <label className="block space-y-1 text-sm">Recycling center
          <select name="centerId" defaultValue="" className={box}>
            <option value="" disabled>Choose a center</option>
            {centers.map((center) => <option key={center.id} value={center.id}>{center.name}</option>)}
          </select>
        </label>
        <label className="block space-y-1 text-sm">Notes (optional)<input name="notes" className={box} /></label>
        <FormError message={error} />
        <Button type="submit" disabled={loading} className={`h-11 px-5 ${primaryButtonStyle}`}>{loading ? "Saving..." : "Save recycling"}</Button>
      </form>
    </li>
  )
}
