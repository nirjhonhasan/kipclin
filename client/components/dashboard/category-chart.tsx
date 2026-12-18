"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const config = { kg: { label: "Collected (kg)", color: "#84CC16" } } satisfies ChartConfig

// Bars: how many kg of each waste category was collected from you.
export function CategoryChart({ data, title = "Waste by category", text = "Collected kg per category" }: { data: { name: string; kg: number }[]; title?: string; text?: string }) {
  return (
    <ChartCard title={title} text={text} delay={0.55}>
      {data.length === 0 ? (
        <p className="grid h-52 place-items-center text-sm text-muted-foreground">No collected waste yet.</p>
      ) : (
        <ChartContainer config={config} className="h-64 w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={92} tick={{ fontSize: 12 }} />
            <ChartTooltip cursor={{ fill: "rgba(163,230,53,0.15)" }} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="kg" fill="var(--color-kg)" radius={[0, 8, 8, 0]} animationDuration={1200} />
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  )
}
