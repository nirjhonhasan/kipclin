import { headers } from "next/headers"
import { CalendarCheck, CheckCheck, CircleDollarSign, ClipboardList, Hourglass, Scale } from "lucide-react"
import { ActivityChart } from "@/components/dashboard/activity-chart"
import { CategoryChart } from "@/components/dashboard/category-chart"
import { NextPickup } from "@/components/dashboard/next-pickup"
import { RecentRequests } from "@/components/dashboard/recent-requests"
import { RecyclingChart } from "@/components/dashboard/recycling-chart"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusChart } from "@/components/dashboard/status-chart"
import { WelcomeBanner } from "@/components/dashboard/welcome-banner"
import { Container } from "@/components/container"
import { auth } from "@/lib/auth"
import { getCustomerRequests, getCustomerStats } from "@/lib/api"
import { formatKg } from "@/lib/status"

export const metadata = { title: "Dashboard | KipClin" }

// "2026-12" for the last 6 months, oldest first
function lastMonths(count: number) {
  const now = new Date()
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (count - 1 - i), 1))
    return { key: date.toISOString().slice(0, 7), label: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }) }
  })
}

const round = (value: number) => Math.round(value * 10) / 10

// Customer dashboard overview (CUS-01): number cards, charts, recent requests.
export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const [stats, requests] = await Promise.all([getCustomerStats(), getCustomerRequests()])

  const firstName = session?.user.name.split(" ")[0] ?? "there"
  const hour = Number(new Date().toLocaleString("en-US", { hour: "numeric", hour12: false, timeZone: "Asia/Dhaka" })) % 24
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"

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
    spent: stats.monthlySpent[key] ?? 0,
    requests: stats.monthlyRequests[key] ?? 0,
  }))
  const categories = Object.entries(stats.wasteByCategory)
    .map(([name, kg]) => ({ name, kg: round(kg) }))
    .filter((item) => item.kg > 0)
    .sort((a, b) => b.kg - a.kg)
  const count = (status: string) => stats.byStatus[status] ?? 0
  const nextPickup = requests
    .filter((request) => request.status === "SCHEDULED")
    .sort((a, b) => (a.scheduledDate ?? "").localeCompare(b.scheduledDate ?? ""))[0]

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
      <WelcomeBanner greeting={greeting} name={firstName} amountDue={stats.amountDue} activeRequests={stats.activeRequests} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard index={0} icon={<ClipboardList className="size-6" />} label="Total requests" value={stats.totalRequests} note={`${stats.activeRequests} still active`} />
        <StatCard index={1} icon={<Hourglass className="size-6" />} label="Pending requests" value={count("REQUESTED")} note="Waiting for approval" />
        <StatCard index={2} icon={<CalendarCheck className="size-6" />} label="Scheduled pickups" value={count("SCHEDULED")} note="Date and time confirmed" />
        <StatCard index={3} icon={<CheckCheck className="size-6" />} label="Completed collections" value={count("COMPLETED")} note="Collected and recycled" />
        <StatCard index={4} icon={<Scale className="size-6" />} label="Total waste collected" value={round(stats.totalCollectedKg)} decimals={1} suffix=" kg" note={`${formatKg(stats.recyclableKg)} recycled`} />
        <StatCard index={5} icon={<CircleDollarSign className="size-6" />} label="Total amount paid" value={stats.totalPaid} decimals={0} prefix="BDT " note={stats.amountDue > 0 ? `BDT ${stats.amountDue} still due` : "Nothing due"} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ActivityChart data={months} />
        <NextPickup request={nextPickup} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <StatusChart byStatus={stats.byStatus} total={stats.totalRequests} />
        <CategoryChart data={categories} />
        <RecyclingChart recyclableKg={stats.recyclableKg} nonRecyclableKg={stats.nonRecyclableKg} />
      </div>

      <RecentRequests requests={requests.slice(0, 5)} />
    </main>
  )
}
