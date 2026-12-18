"use client"

import Link from "next/link"
import { m } from "motion/react"
import { CreditCard, ShieldCheck, Users } from "lucide-react"
import { formatMoney } from "@/lib/status"

type Counts = { toApprove: number; awaitingPaymentCount: number; awaitingPaymentAmount: number; activeOperators: number }

// The dark banner on top of the admin dashboard: what needs the admin's attention now.
export function AdminBanner({ counts }: { counts: Counts }) {
  const items = [
    { label: "To approve", text: "New requests waiting", value: counts.toApprove, href: "/admin/requests", icon: ShieldCheck, color: "#FACC15" },
    { label: "Awaiting payment", text: formatMoney(counts.awaitingPaymentAmount) + " not paid yet", value: counts.awaitingPaymentCount, href: "/admin/requests", icon: CreditCard, color: "#FB923C" },
    { label: "Active operators", text: "Ready to take work", value: counts.activeOperators, href: "/admin/operators", icon: Users, color: "#84CC16" },
  ]

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8">
      <m.div aria-hidden className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-primary/30 blur-3xl" animate={{ x: [0, -30, 0], y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <m.div aria-hidden className="absolute -bottom-28 left-1/3 -z-10 size-72 rounded-full bg-highlight/15 blur-3xl" animate={{ x: [0, 40, 0] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} />
      <m.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-medium text-primary">
        Admin control room
      </m.p>
      <m.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-1 font-heading text-3xl font-semibold sm:text-4xl">
        {counts.toApprove > 0 ? `${counts.toApprove} ${counts.toApprove === 1 ? "request needs" : "requests need"} your approval` : "Everything is approved. Nice work!"}
      </m.h1>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, index) => (
          <m.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + index * 0.1 }} whileHover={{ y: -6 }}>
            <Link href={item.href} className="group flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10 transition-colors hover:bg-white/15">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl text-ink transition-transform duration-300 group-hover:rotate-6" style={{ background: item.color }}>
                <item.icon className="size-6" />
              </span>
              <span>
                <span className="block font-heading text-3xl leading-none font-semibold">{item.value}</span>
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
