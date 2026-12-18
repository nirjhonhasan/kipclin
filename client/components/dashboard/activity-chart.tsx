"use client"

import { useState } from "react"
import { m } from "motion/react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

export type MonthPoint = { month: string; kg: number; spent: number; requests: number }

// Three views of the same months. The buttons switch the view, and the chart draws itself again.
const views = {
  kg: { label: "Waste (kg)", color: "#65A30D" },
  spent: { label: "Spent (BDT)", color: "#CA8A04" },
  requests: { label: "Requests", color: "#3F6212" },
} as const

type View = keyof typeof views

export function ActivityChart({ data }: { data: MonthPoint[] }) {
  const [view, setView] = useState<View>("kg")
  const config = { [view]: { label: views[view].label, color: views[view].color } } satisfies ChartConfig

  const tabs = (
    <div className="flex rounded-full bg-secondary p-1">
      {(Object.keys(views) as View[]).map((key) => (
        <button key={key} type="button" onClick={() => setView(key)} className="relative h-9 rounded-full px-3 text-sm font-medium">
          {view === key && <m.span layoutId="activity-tab" transition={{ type: "spring", stiffness: 450, damping: 35 }} className="absolute inset-0 rounded-full bg-primary" />}
          <span className={`relative ${view === key ? "text-primary-foreground" : "text-deep"}`}>{views[key].label}</span>
        </button>
      ))}
    </div>
  )

  return (
    <ChartCard title="Monthly activity" text="Your last 6 months with KipClin" action={tabs} delay={0.35} className="lg:col-span-2">
      <ChartContainer config={config} className="h-64 w-full">
        <AreaChart key={view} data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="fillActivity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={views[view].color} stopOpacity={0.5} />
              <stop offset="100%" stopColor={views[view].color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} width={40} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Area dataKey={view} type="monotone" stroke={views[view].color} strokeWidth={3} fill="url(#fillActivity)" animationDuration={1200} dot={{ r: 4, fill: views[view].color }} activeDot={{ r: 6 }} />
        </AreaChart>
      </ChartContainer>
    </ChartCard>
  )
}
