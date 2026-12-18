"use client"

import { m } from "motion/react"
import { cn } from "@/lib/utils"

// The white frame around every chart: a title, a short text and the chart.
export function ChartCard({ title, text, action, className, delay = 0, children }: { title: string; text: string; action?: React.ReactNode; className?: string; delay?: number; children: React.ReactNode }) {
  return (
    <m.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn("min-w-0 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6", className)}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{text}</p>
        </div>
        {action}
      </div>
      {children}
    </m.section>
  )
}
