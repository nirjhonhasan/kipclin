"use client"

import { m } from "motion/react"
import { CountUp } from "@/components/dashboard/count-up"

// One number card: an icon, a label, a big counting number and a small note.
export function StatCard({ icon, label, value, decimals = 0, prefix, suffix, note, index }: { icon: React.ReactNode; label: string; value: number; decimals?: number; prefix?: string; suffix?: string; note: string; index: number }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl bg-card p-5 ring-1 ring-foreground/10 transition-shadow hover:shadow-xl hover:shadow-primary/20"
    >
      <span aria-hidden className="absolute -top-8 -right-8 size-28 rounded-full bg-secondary transition-transform duration-500 group-hover:scale-150" />
      <span className="relative grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6">
        {icon}
      </span>
      <p className="relative mt-4 text-sm text-muted-foreground">{label}</p>
      <p className="relative font-heading text-3xl font-semibold">
        <CountUp value={value} decimals={decimals} prefix={prefix} suffix={suffix} />
      </p>
      <p className="relative mt-1 text-sm text-deep">{note}</p>
    </m.div>
  )
}
