"use client"

import Link from "next/link"
import { m } from "motion/react"
import { ArrowRight, CalendarClock, MapPin, PackageOpen } from "lucide-react"
import type { PickupRequest } from "@/lib/api"
import { formatDate } from "@/lib/status"

// The next scheduled pickup. If there is none, it says so and offers a new request.
export function NextPickup({ request }: { request?: PickupRequest }) {
  return (
    <m.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="relative overflow-hidden rounded-2xl bg-secondary p-5 ring-1 ring-primary/40 sm:p-6">
      <m.span aria-hidden className="absolute -right-6 -bottom-6 size-28 rounded-full bg-primary/40" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      <h3 className="relative font-heading text-lg font-semibold">Next pickup</h3>
      {request ? (
        <div className="relative mt-3 space-y-3">
          <p className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
              <CalendarClock className="size-5" />
            </span>
            <span>
              <span className="block font-heading text-xl font-semibold">{formatDate(request.scheduledDate ?? request.preferredDate)}</span>
              <span className="block text-sm text-muted-foreground">{request.scheduledSlot ?? request.preferredSlot}</span>
            </span>
          </p>
          <p className="flex items-start gap-2 text-sm text-deep">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            {request.address}
          </p>
          <Link href={`/dashboard/requests/${request.id}`} className="group inline-flex h-11 items-center gap-1 font-medium text-deep">
            {request.requestNumber}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      ) : (
        <div className="relative mt-3 space-y-3">
          <p className="flex items-center gap-3 text-muted-foreground">
            <PackageOpen className="size-8 text-deep" />
            No pickup is scheduled right now.
          </p>
          <Link href="/dashboard/request-pickup" className="group inline-flex h-11 items-center gap-1 font-medium text-deep">
            Request a pickup <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </m.section>
  )
}
