"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const config = {
  recyclable: { label: "Recyclable", color: "#84CC16" },
  nonRecyclable: { label: "Non-recyclable", color: "#CBD5E1" },
} satisfies ChartConfig

// Stacked bars: for each category, how much was recyclable and how much was not.
export function RecyclingSplitChart({ data }: { data: { name: string; recyclable: number; nonRecyclable: number }[] }) {
  return (
    <ChartCard title="Recyclable vs non-recyclable" text="Processed waste by category (kg)" delay={0.5} className="lg:col-span-2">
      {data.length === 0 ? (
        <p className="grid h-52 place-items-center text-sm text-muted-foreground">No processed waste yet.</p>
      ) : (
        <ChartContainer config={config} className="h-64 w-full">
          <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 11 }} interval={0} />
            <YAxis tickLine={false} axisLine={false} width={40} />
            <ChartTooltip cursor={{ fill: "rgba(163,230,53,0.15)" }} content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="recyclable" stackId="a" fill="var(--color-recyclable)" radius={[0, 0, 6, 6]} animationDuration={1200} />
            <Bar dataKey="nonRecyclable" stackId="a" fill="var(--color-nonRecyclable)" radius={[6, 6, 0, 0]} animationDuration={1400} />
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  )
}
