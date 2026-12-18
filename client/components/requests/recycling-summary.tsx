"use client"

import { m } from "motion/react"
import { Recycle } from "lucide-react"
import type { RequestItem } from "@/lib/api"
import { formatKg } from "@/lib/status"

// What happened to the waste: how much was recycled and how much was not.
export function RecyclingSummary({ items }: { items: RequestItem[] }) {
  const processed = items.filter((item) => item.processingStatus === "PROCESSED")
  if (processed.length === 0) {
    return <p className="rounded-xl border border-dashed border-deep/30 p-6 text-center text-sm text-muted-foreground">The recycling result will appear here after we process your waste.</p>
  }

  const yes = processed.reduce((sum, item) => sum + (item.recyclableWeight ?? 0), 0)
  const no = processed.reduce((sum, item) => sum + (item.nonRecyclableWeight ?? 0), 0)
  const rate = yes + no > 0 ? Math.round((yes / (yes + no)) * 100) : 0

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4 rounded-2xl bg-secondary p-4">
        <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground"><Recycle className="size-6" /></span>
        <div>
          <p className="font-heading text-2xl font-semibold text-deep">{rate}% recycled</p>
          <p className="text-sm text-muted-foreground">{formatKg(yes)} recycled · {formatKg(no)} not recyclable</p>
        </div>
      </div>
      {processed.map((item, index) => {
        const total = (item.recyclableWeight ?? 0) + (item.nonRecyclableWeight ?? 0)
        const share = total > 0 ? ((item.recyclableWeight ?? 0) / total) * 100 : 0
        return (
          <div key={item.categoryName}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium">{item.categoryName}</span>
              <span className="text-muted-foreground">{formatKg(item.recyclableWeight ?? 0)} of {formatKg(total)}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-200">
              <m.div className="h-full origin-left rounded-full bg-primary" initial={{ scaleX: 0 }} animate={{ scaleX: share / 100 }} transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }} style={{ width: "100%" }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
