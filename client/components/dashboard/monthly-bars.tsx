"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

// Two bars for each month: kg collected and requests.
export function MonthlyBars({ data, requestsLabel = "Assigned requests", text = "Collected kg and assigned requests, last 6 months" }: { data: { month: string; kg: number; requests: number }[]; requestsLabel?: string; text?: string }) {
  const config = {
    kg: { label: "Collected (kg)", color: "#84CC16" },
    requests: { label: requestsLabel, color: "#3F6212" },
  } satisfies ChartConfig

  return (
    <ChartCard title="Monthly collection" text={text} delay={0.4} className="lg:col-span-2">
      <ChartContainer config={config} className="h-64 w-full">
        <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} width={40} allowDecimals={false} />
          <ChartTooltip cursor={{ fill: "rgba(163,230,53,0.15)" }} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="kg" fill="var(--color-kg)" radius={[8, 8, 0, 0]} animationDuration={1200} />
          <Bar dataKey="requests" fill="var(--color-requests)" radius={[8, 8, 0, 0]} animationDuration={1400} />
        </BarChart>
      </ChartContainer>
    </ChartCard>
  )
}
