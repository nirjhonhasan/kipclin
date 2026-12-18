"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const config = { kg: { label: "Processed (kg)", color: "#CA8A04" } } satisfies ChartConfig

// Bars: how many kg each recycling center received from you.
export function CenterChart({ data }: { data: { name: string; kg: number }[] }) {
  return (
    <ChartCard title="Recycling centers" text="Kg sent to each center" delay={0.6}>
      {data.length === 0 ? (
        <p className="grid h-52 place-items-center text-sm text-muted-foreground">Nothing sent yet.</p>
      ) : (
        <ChartContainer config={config} className="h-64 w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={92} tick={{ fontSize: 11 }} />
            <ChartTooltip cursor={{ fill: "rgba(250,204,21,0.15)" }} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="kg" fill="var(--color-kg)" radius={[0, 8, 8, 0]} animationDuration={1200} />
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  )
}
