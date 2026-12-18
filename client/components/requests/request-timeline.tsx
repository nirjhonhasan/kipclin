"use client"

import { m } from "motion/react"
import { Check, Circle } from "lucide-react"
import { formatDateTime, progressSteps, statusInfo } from "@/lib/status"

type Step = { status: string; time?: string }

// The road of the request. Done steps are green with the time, next steps are grey.
export function RequestTimeline({ history, status }: { history: { status: string; time: string }[]; status: string }) {
  const done = new Map(history.map((h) => [h.status, h.time]))
  // a rejected or cancelled request stops early, so we show only what happened
  const stopped = status === "REJECTED" || status === "CANCELLED"
  const steps: Step[] = stopped ? history : progressSteps.map((s) => ({ status: s, time: done.get(s) }))
  const last = steps.filter((s) => s.time).length - 1

  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const reached = Boolean(step.time)
        const current = index === last && !stopped
        return (
          <m.li key={`${step.status}-${index}`} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="relative flex gap-4 pb-6 last:pb-0">
            {index < steps.length - 1 && <span className={`absolute top-8 left-4 -ml-px h-[calc(100%-2rem)] w-0.5 ${reached ? "bg-primary" : "bg-border"}`} />}
            <span className={`relative grid size-8 shrink-0 place-items-center rounded-full ${stopped && index === last ? "bg-red-100 text-red-700" : reached ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
              {current && <span className="absolute inset-0 animate-ping rounded-full bg-primary/50" />}
              {reached ? <Check className="relative size-4" /> : <Circle className="size-3" />}
            </span>
            <div className="pt-1">
              <p className={`font-medium ${reached ? "" : "text-muted-foreground"}`}>{statusInfo[step.status]?.label ?? step.status}</p>
              <p className="text-sm text-muted-foreground">{step.time ? formatDateTime(step.time) : "Not yet"}</p>
            </div>
          </m.li>
        )
      })}
    </ol>
  )
}
