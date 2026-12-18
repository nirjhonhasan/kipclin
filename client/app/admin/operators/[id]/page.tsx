import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, CheckCheck, ClipboardList } from "lucide-react"
import { OperatorEdit } from "@/components/admin/operator-edit"
import { RequestTable } from "@/components/admin/request-table"
import { StatCard } from "@/components/dashboard/stat-card"
import { Reveal } from "@/components/reveal"
import { getOperator } from "@/lib/api"

export const metadata = { title: "Operator Details | KipClin" }

const card = "rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6"

// One operator: details to edit, statistics and the requests assigned to them.
export default async function AdminOperatorPage({ params }: { params: Promise<{ id: string }> }) {
  const operator = await getOperator((await params).id)
  if (!operator) notFound()

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">
      <Link href="/admin/operators" className="inline-flex h-11 items-center gap-2 font-medium text-deep hover:underline">
        <ArrowLeft className="size-4" /> All operators
      </Link>

      <Reveal immediate className="flex flex-wrap items-center gap-3">
        <h1 className="font-heading text-3xl font-semibold">{operator.name}</h1>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${operator.isActive ? "bg-lime-100 text-lime-800" : "bg-slate-100 text-slate-600"}`}>{operator.isActive ? "Active" : "Deactivated"}</span>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard index={0} icon={<ClipboardList className="size-6" />} label="Assigned requests" value={operator.assigned} note="All time" />
        <StatCard index={1} icon={<CheckCheck className="size-6" />} label="Completed" value={operator.completed} note="Fully recycled" />
      </div>

      <Reveal immediate delay={0.2} className={card}>
        <h2 className="mb-4 font-heading text-lg font-semibold">Details</h2>
        <OperatorEdit operator={operator} />
      </Reveal>

      <Reveal immediate delay={0.3}>
        <h2 className="font-heading text-lg font-semibold">Assigned requests</h2>
        {operator.requests.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-deep/30 p-8 text-center text-muted-foreground">No request is assigned to this operator yet.</p>
        ) : (
          <RequestTable requests={operator.requests} />
        )}
      </Reveal>
    </main>
  )
}
