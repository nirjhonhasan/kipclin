"use client"

import Link from "next/link"
import { m } from "motion/react"
import { ArrowRight, CalendarClock, MapPin, Recycle, ShieldCheck, Truck } from "lucide-react"
import { StatusBadge } from "@/components/dashboard/status-badge"
import type { PickupRequest } from "@/lib/api"
import { formatDate } from "@/lib/status"

// What the operator must do for each status
const actions: Record<string, { label: string; icon: typeof Truck }> = {
  REQUESTED: { label: "Approve and assign", icon: ShieldCheck },
  APPROVED: { label: "Confirm date and time", icon: CalendarClock },
  SCHEDULED: { label: "Collect the waste", icon: Truck },
  PAID: { label: "Record recycling", icon: Recycle },
}

// The requests that need work now, with the next action for each one.
export function TaskList({ title, text, empty, basePath, requests, areaNames }: { title: string; text: string; empty: string; basePath: string; requests: PickupRequest[]; areaNames: Record<number, string> }) {
  return (
    <m.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 }} className="min-w-0 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{text}</p>
        </div>
        <Link href={basePath} className="group flex h-11 items-center gap-1 font-medium text-deep">
          All requests <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {requests.length === 0 ? (
        <p className="rounded-xl border border-dashed border-deep/30 p-8 text-center text-muted-foreground">{empty}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {requests.map((request, index) => {
            const action = actions[request.status]
            return (
              <m.li key={request.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + index * 0.1 }}>
                <Link href={`${basePath}/${request.id}`} className="group block h-full rounded-xl p-4 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-primary">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium break-all">{request.requestNumber}</p>
                      <p className="truncate text-sm text-muted-foreground">{request.customerName}</p>
                    </div>
                    <StatusBadge status={request.status} />
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4 shrink-0" />
                    <span className="truncate">{areaNames[request.areaId ?? 0] ?? "Area"} · {formatDate(request.scheduledDate ?? request.preferredDate)}</span>
                  </p>
                  {action && (
                    <p className="mt-3 flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm font-medium text-deep">
                      <action.icon className="size-4 transition-transform duration-300 group-hover:scale-125" />
                      {action.label}
                      <ArrowRight className="ml-auto size-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  )}
                </Link>
              </m.li>
            )
          })}
        </ul>
      )}
    </m.section>
  )
}
