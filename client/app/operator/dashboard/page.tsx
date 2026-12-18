import { CalendarCheck, CheckCheck, ClipboardList, PackageCheck, Scale, UserCheck } from "lucide-react"
import { Container } from "@/components/container"
import { CategoryChart } from "@/components/dashboard/category-chart"
import { CenterChart } from "@/components/dashboard/center-chart"
import { MonthlyBars } from "@/components/dashboard/monthly-bars"
import { RecyclingChart } from "@/components/dashboard/recycling-chart"
import { RecyclingSplitChart } from "@/components/dashboard/recycling-split-chart"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusChart } from "@/components/dashboard/status-chart"
import { TaskList } from "@/components/dashboard/task-list"
import { WorkQueue } from "@/components/dashboard/work-queue"
import { getAreas, getCenters, getOperatorRequests, getOperatorStats } from "@/lib/api"

export const metadata = { title: "Operator Dashboard | KipClin" }

// "2026-12" for the last 6 months, oldest first
function lastMonths(count: number) {
  const now = new Date()
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (count - 1 - i), 1))
    return { key: date.toISOString().slice(0, 7), label: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }) }
  })
}

const round = (value: number) => Math.round(value * 10) / 10
const taskStatuses = ["APPROVED", "SCHEDULED", "PAID"]

// Operator dashboard overview (OPR-01): work queue, number cards, charts and the tasks list.
export default async function OperatorDashboardPage() {
  const [stats, requests, centers, areas] = await Promise.all([getOperatorStats(), getOperatorRequests(), getCenters(), getAreas()])

  if (!stats) {
    return (
      <Container className="py-16 text-center">
        <h1 className="font-heading text-2xl font-semibold">We could not load your dashboard</h1>
        <p className="mt-2 text-muted-foreground">The server is not answering. Please try again in a moment.</p>
      </Container>
    )
  }

  const months = lastMonths(6).map(({ key, label }) => ({
    month: label,
    kg: round(stats.monthlyCollectedKg[key] ?? 0),
    requests: stats.monthlyAssigned[key] ?? 0,
  }))
  const categories = Object.entries(stats.wasteByCategory)
    .map(([name, kg]) => ({ name, kg: round(kg) }))
    .filter((item) => item.kg > 0)
    .sort((a, b) => b.kg - a.kg)
  const split = Object.entries(stats.recyclingByCategory).map(([name, row]) => ({ name: name.split(" ")[0], recyclable: round(row.recyclable), nonRecyclable: round(row.nonRecyclable) }))
  const byCenter = Object.entries(stats.processedKgByCenter)
    .map(([id, kg]) => ({ name: centers.find((center) => center.id === Number(id))?.name ?? `Center ${id}`, kg: round(kg) }))
    .sort((a, b) => b.kg - a.kg)
  const areaNames = Object.fromEntries(areas.map((area) => [area.id, area.name]))

  // the most urgent first: collect, then schedule, then process
  const order = ["SCHEDULED", "APPROVED", "PAID"]
  const tasks = requests.filter((request) => taskStatuses.includes(request.status)).sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status))

  // every request that was picked up (COLLECTED moves on to AWAITING_PAYMENT at once, so we count all later statuses)
  const collected = ["COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"].reduce((sum, status) => sum + (stats.byStatus[status] ?? 0), 0)

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
      <WorkQueue counts={{ toSchedule: stats.toSchedule, toCollect: stats.toCollect, toProcess: stats.toProcess }} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard index={0} icon={<ClipboardList className="size-6" />} label="Total assigned" value={stats.totalRequests} note={`${tasks.length} need action`} />
        <StatCard index={1} icon={<UserCheck className="size-6" />} label="New assigned" value={stats.toSchedule} note="Waiting for a pickup date" />
        <StatCard index={2} icon={<CalendarCheck className="size-6" />} label="Scheduled pickups" value={stats.toCollect} note="Ready to collect" />
        <StatCard index={3} icon={<PackageCheck className="size-6" />} label="Collected" value={collected} note="Waste picked up so far" />
        <StatCard index={4} icon={<CheckCheck className="size-6" />} label="Completed" value={stats.completed} note="Fully recycled" />
        <StatCard index={5} icon={<Scale className="size-6" />} label="Total waste collected" value={round(stats.totalCollectedKg)} decimals={1} suffix=" kg" note={`${categories.length} categories`} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MonthlyBars data={months} />
        <StatusChart byStatus={stats.byStatus} total={stats.totalRequests} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <RecyclingSplitChart data={split} />
        <RecyclingChart recyclableKg={stats.recyclableKg} nonRecyclableKg={stats.nonRecyclableKg} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CategoryChart data={categories} />
        <CenterChart data={byCenter} />
      </div>

      <TaskList title="Tasks for you" text="Requests that need an action now" empty="No tasks right now. Good job!" basePath="/operator/requests" requests={tasks} areaNames={areaNames} />
    </main>
  )
}
