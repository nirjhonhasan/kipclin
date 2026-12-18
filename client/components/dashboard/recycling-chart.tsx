"use client"

import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts"
import { ChartCard } from "@/components/dashboard/chart-card"
import { CountUp } from "@/components/dashboard/count-up"
import { ChartContainer } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import { formatKg } from "@/lib/status"

const config = { value: { label: "Recycled", color: "#84CC16" } } satisfies ChartConfig

// A round meter: how much of your waste was really recycled.
export function RecyclingChart({ recyclableKg, nonRecyclableKg }: { recyclableKg: number; nonRecyclableKg: number }) {
  const total = recyclableKg + nonRecyclableKg
  const percent = total > 0 ? Math.round((recyclableKg / total) * 100) : 0

  return (
    <ChartCard title="Recycling rate" text="Recyclable waste, from finished requests" delay={0.65}>
      <div className="relative">
        <ChartContainer config={config} className="mx-auto h-52 w-full">
          <RadialBarChart data={[{ value: percent, fill: "#84CC16" }]} startAngle={90} endAngle={-270} innerRadius={70} outerRadius={95}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" background={{ fill: "#ECFCCB" }} cornerRadius={20} animationDuration={1400} />
          </RadialBarChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-heading text-4xl font-semibold text-deep">
              <CountUp value={percent} suffix="%" />
            </p>
            <p className="text-xs text-muted-foreground">recycled</p>
          </div>
        </div>
      </div>
      <ul className="mt-2 space-y-2 text-sm">
        <li className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#84CC16]" />
          <span className="text-muted-foreground">Recyclable</span>
          <span className="ml-auto font-medium">{formatKg(recyclableKg)}</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="text-muted-foreground">Non-recyclable</span>
          <span className="ml-auto font-medium">{formatKg(nonRecyclableKg)}</span>
        </li>
      </ul>
    </ChartCard>
  )
}
