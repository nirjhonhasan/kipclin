"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const config = { revenue: { label: "Revenue (BDT)", color: "#CA8A04" } } satisfies ChartConfig

// A smooth area chart of the money received each month.
export function RevenueChart({ data }: { data: { month: string; revenue: number }[] }) {
  return (
    <ChartCard title="Monthly revenue" text="Paid amounts, last 6 months (BDT)" delay={0.4} className="lg:col-span-2">
      <ChartContainer config={config} className="h-64 w-full">
        <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FACC15" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#FACC15" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} width={48} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Area dataKey="revenue" type="monotone" stroke="#CA8A04" strokeWidth={3} fill="url(#fillRevenue)" animationDuration={1300} dot={{ r: 4, fill: "#CA8A04" }} activeDot={{ r: 6 }} />
        </AreaChart>
      </ChartContainer>
    </ChartCard>
  )
}
