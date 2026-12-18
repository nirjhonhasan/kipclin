import { CalendarCheck, CheckCheck, CircleDollarSign, ClipboardList, Hourglass, Recycle, Scale, UserCog, UsersRound } from "lucide-react"
import { Container } from "@/components/container"
import { AdminBanner } from "@/components/dashboard/admin-banner"
import { CategoryChart } from "@/components/dashboard/category-chart"
import { CenterChart } from "@/components/dashboard/center-chart"
import { MonthlyBars } from "@/components/dashboard/monthly-bars"
import { RecyclingChart } from "@/components/dashboard/recycling-chart"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusChart } from "@/components/dashboard/status-chart"
import { TaskList } from "@/components/dashboard/task-list"
import { getAdminStats, getAreas, getCenters, getRequestsToApprove } from "@/lib/api"

export const metadata = { title: "Admin Dashboard | KipClin" }

// "2026-12" for the last 6 months, oldest first
function lastMonths(count: number) {
  const now = new Date()
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (count - 1 - i), 1))
    return { key: date.toISOString().slice(0, 7), label: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }) }
  })
}

const round = (value: number) => Math.round(value * 10) / 10
const sortedBars = (rows: { name: string; kg: number }[]) => rows.filter((row) => row.kg > 0).sort((a, b) => b.kg - a.kg)

// Admin dashboard overview (ADM-01): approvals banner, number cards, charts, requests to approve.
export default async function AdminDashboardPage() {
  const [stats, toApprove, centers, areas] = await Promise.all([getAdminStats(), getRequestsToApprove(), getCenters(), getAreas()])

  if (!stats) {
    return (
      <Container className="py-16 text-center">
        <h1 className="font-heading text-2xl font-semibold">We could not load the dashboard</h1>
        <p className="mt-2 text-muted-foreground">The server is not answering. Please try again in a moment.</p>
      </Container>
    )
  }

  const months = lastMonths(6)
  const monthly = months.map(({ key, label }) => ({ month: label, kg: round(stats.monthlyCollectedKg[key] ?? 0), requests: stats.monthlyRequests[key] ?? 0 }))
  const revenue = months.map(({ key, label }) => ({ month: label, revenue: stats.monthlyRevenue[key] ?? 0 }))
  const categories = sortedBars(Object.entries(stats.wasteByCategory).map(([name, kg]) => ({ name, kg: round(kg) })))
  const byArea = sortedBars(Object.entries(stats.collectedKgByArea).map(([id, kg]) => ({ name: areas.find((area) => area.id === Number(id))?.name ?? `Area ${id}`, kg: round(kg) })))
  const byCenter = sortedBars(Object.entries(stats.processedKgByCenter).map(([id, kg]) => ({ name: centers.find((center) => center.id === Number(id))?.name ?? `Center ${id}`, kg: round(kg) })))
  const areaNames = Object.fromEntries(areas.map((area) => [area.id, area.name]))

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
      <AdminBanner counts={stats} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard index={0} icon={<UsersRound className="size-6" />} label="Total customers" value={stats.totalCustomers} note="Registered accounts" />
        <StatCard index={1} icon={<UserCog className="size-6" />} label="Total operators" value={stats.totalOperators} note="Ready to take work" />
        <StatCard index={2} icon={<ClipboardList className="size-6" />} label="Total requests" value={stats.totalRequests} note="All collection requests" />
        <StatCard index={3} icon={<Hourglass className="size-6" />} label="Pending requests" value={stats.toApprove} note="Waiting for approval" />
        <StatCard index={4} icon={<CalendarCheck className="size-6" />} label="Scheduled pickups" value={stats.byStatus.SCHEDULED ?? 0} note="Date and time confirmed" />
        <StatCard index={5} icon={<CheckCheck className="size-6" />} label="Completed requests" value={stats.byStatus.COMPLETED ?? 0} note="Collected and recycled" />
        <StatCard index={6} icon={<Scale className="size-6" />} label="Total waste collected" value={round(stats.totalCollectedKg)} decimals={1} suffix=" kg" note={`${categories.length} categories`} />
        <StatCard index={7} icon={<Recycle className="size-6" />} label="Total recycled waste" value={round(stats.recyclableKg)} decimals={1} suffix=" kg" note={`${round(stats.nonRecyclableKg)} kg not recyclable`} />
        <StatCard index={8} icon={<CircleDollarSign className="size-6" />} label="Total revenue" value={stats.totalRevenue} prefix="BDT " note={`BDT ${stats.awaitingPaymentAmount} still to be paid`} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <RevenueChart data={revenue} />
        <StatusChart byStatus={stats.byStatus} total={stats.totalRequests} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MonthlyBars data={monthly} requestsLabel="Requests" text="Collected kg and new requests, last 6 months" />
        <RecyclingChart recyclableKg={stats.recyclableKg} nonRecyclableKg={stats.nonRecyclableKg} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <CategoryChart data={categories} />
        <CategoryChart data={byArea} title="Waste by area" text="Collected kg per service area" />
        <CenterChart data={byCenter} />
      </div>

      <TaskList title="Waiting for approval" text="The oldest requests first" empty="No requests are waiting. All approved!" basePath="/admin/requests" requests={toApprove} areaNames={areaNames} />
    </main>
  )
}
