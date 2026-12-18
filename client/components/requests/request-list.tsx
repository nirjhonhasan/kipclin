"use client"

import Link from "next/link"
import { m } from "motion/react"
import { CalendarClock, MapPin } from "lucide-react"
import { StatusBadge } from "@/components/dashboard/status-badge"
import type { PickupRequest } from "@/lib/api"
import { formatDate, formatMoney } from "@/lib/status"

// One card for each request. Same size, same layout.
export function RequestList({ requests }: { requests: PickupRequest[] }) {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
      {requests.map((request, index) => (
        <m.li
          key={request.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.07 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-card ring-1 ring-foreground/10 transition-shadow hover:shadow-lg hover:ring-primary"
        >
          <Link href={`/dashboard/requests/${request.id}`} className="flex h-full flex-col gap-3 rounded-2xl p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-heading text-lg font-semibold">{request.requestNumber}</p>
              <p className="text-sm text-muted-foreground">Sent on {formatDate(request.createdAt)}</p>
            </div>
            <StatusBadge status={request.status} />
          </div>

          {/* the waste in this request */}
          <p className="text-sm">
            {request.items.map((item) => `${item.categoryName} ${item.actualWeight ?? item.estimatedWeight} kg`).join(" · ")}
          </p>

          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <CalendarClock className="size-4 shrink-0" />
              {request.scheduledDate ? `${formatDate(request.scheduledDate)} · ${request.scheduledSlot}` : `${formatDate(request.preferredDate)} · ${request.preferredSlot} (preferred)`}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" />
              <span className="truncate">{request.address}</span>
            </p>
          </div>

          <div className="mt-auto flex items-center justify-between border-t pt-3">
            <span className="text-sm text-muted-foreground">{request.finalFee ? "Final fee" : "Estimated fee"}</span>
            <span className="font-heading text-lg font-semibold text-deep">{formatMoney(request.finalFee ?? request.estimatedFee)}</span>
          </div>
          </Link>
        </m.li>
      ))}
    </ul>
  )
}
