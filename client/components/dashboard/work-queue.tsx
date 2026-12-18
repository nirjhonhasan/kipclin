"use client"

import Link from "next/link"
import { m } from "motion/react"
import { CalendarClock, ClipboardCheck, Recycle, Truck } from "lucide-react"

const items = [
  { key: "toSchedule", label: "To schedule", text: "Approved, waiting for a date", icon: CalendarClock, color: "#38BDF8" },
  { key: "toCollect", label: "To collect", text: "Scheduled pickups", icon: Truck, color: "#A78BFA" },
  { key: "toProcess", label: "To process", text: "Paid, record recycling", icon: Recycle, color: "#84CC16" },
] as const

// Three big counters: the work that is waiting for the operator. Each one is a link.
export function WorkQueue({ counts }: { counts: Record<(typeof items)[number]["key"], number> }) {
  const total = counts.toSchedule + counts.toCollect + counts.toProcess

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8">
      <m.div aria-hidden className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-primary/30 blur-3xl" animate={{ x: [0, -30, 0], y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <m.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 font-medium text-primary">
        <ClipboardCheck className="size-5" />
        Your work queue
      </m.p>
      <m.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-1 font-heading text-3xl font-semibold sm:text-4xl">
        {total > 0 ? `${total} ${total === 1 ? "task is" : "tasks are"} waiting for you` : "All done. No tasks are waiting."}
      </m.h1>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, index) => (
          <m.div key={item.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + index * 0.1 }} whileHover={{ y: -6 }}>
            <Link href="/operator/requests" className="group flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10 transition-colors hover:bg-white/15">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl text-ink transition-transform duration-300 group-hover:rotate-6" style={{ background: item.color }}>
                <item.icon className="size-6" />
              </span>
              <span>
                <span className="block font-heading text-3xl leading-none font-semibold">{counts[item.key]}</span>
                <span className="mt-1 block text-sm font-medium">{item.label}</span>
                <span className="block text-xs text-white/60">{item.text}</span>
              </span>
            </Link>
          </m.div>
        ))}
      </div>
    </section>
  )
}
