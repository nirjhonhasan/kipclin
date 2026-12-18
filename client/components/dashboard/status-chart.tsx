"use client"

import { Cell, Pie, PieChart } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { statusInfo } from "@/lib/status"

// A ring chart: how many requests are in each status.
export function StatusChart({ byStatus, total }: { byStatus: Record<string, number>; total: number }) {
  const data = Object.entries(byStatus).map(([status, count]) => ({ status, name: statusInfo[status]?.label ?? status, count, fill: statusInfo[status]?.color ?? "#94A3B8" }))
  const config = Object.fromEntries(data.map((item) => [item.name, { label: item.name, color: item.fill }]))

  return (
    <ChartCard title="Status overview" text="All your requests by status" delay={0.45}>
      <div className="relative">
        <ChartContainer config={config} className="mx-auto h-52 w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
            <Pie data={data} dataKey="count" nameKey="name" innerRadius={62} outerRadius={88} paddingAngle={3} cornerRadius={6} animationDuration={1200} stroke="none">
              {data.map((item) => (
                <Cell key={item.status} fill={item.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-heading text-3xl font-semibold">{total}</p>
            <p className="text-xs text-muted-foreground">requests</p>
          </div>
        </div>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        {data.map((item) => (
          <li key={item.status} className="flex items-start gap-2">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: item.fill }} />
            <span className="min-w-0 text-muted-foreground">{item.name}</span>
            <span className="ml-auto font-medium">{item.count}</span>
          </li>
        ))}
      </ul>
    </ChartCard>
  )
}
