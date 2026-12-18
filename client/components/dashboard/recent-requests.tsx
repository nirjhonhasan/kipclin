"use client"

import Link from "next/link"
import { m } from "motion/react"
import { ArrowRight } from "lucide-react"
import { StatusBadge } from "@/components/dashboard/status-badge"
import type { PickupRequest } from "@/lib/api"
import { formatDate, formatMoney, progressSteps, statusInfo } from "@/lib/status"

// The latest requests. Each row has a thin bar that shows how far the request has come.
export function RecentRequests({ requests }: { requests: PickupRequest[] }) {
  return (
    <m.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.75 }} className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-lg font-semibold">Recent requests</h3>
          <p className="text-sm text-muted-foreground">Your latest 5 requests</p>
        </div>
        <Link href="/dashboard/requests" className="group flex h-11 items-center gap-1 font-medium text-deep">
          View all <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {requests.length === 0 ? (
        <p className="rounded-xl border border-dashed border-deep/30 p-8 text-center text-muted-foreground">You have no requests yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {requests.map((request, index) => {
            const step = progressSteps.indexOf(request.status)
            const percent = step >= 0 ? Math.round(((step + 1) / progressSteps.length) * 100) : 100
            return (
              <m.li key={request.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.85 + index * 0.08 }}>
                <Link href={`/dashboard/requests/${request.id}`} className="group block rounded-xl px-3 py-4 transition-colors hover:bg-secondary/60">
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                    <div className="min-w-0">
                      <p className="font-medium">{request.requestNumber}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {formatDate(request.createdAt)} · {request.items.map((item) => item.categoryName).join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-medium">{formatMoney(request.finalFee ?? request.estimatedFee)}</span>
                      <StatusBadge status={request.status} />
                      <ArrowRight className="hidden size-4 text-muted-foreground transition-transform group-hover:translate-x-1 sm:block" />
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <m.div initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 1, delay: 1 + index * 0.08, ease: "easeOut" }} className="h-full rounded-full" style={{ background: statusInfo[request.status]?.color ?? "#94A3B8" }} />
                  </div>
                </Link>
              </m.li>
            )
          })}
        </ul>
      )}
    </m.section>
  )
}
