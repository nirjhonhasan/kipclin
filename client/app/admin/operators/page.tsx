import { OperatorCard } from "@/components/admin/operator-card"
import { OperatorForm } from "@/components/admin/operator-form"
import { PromoteCustomer } from "@/components/admin/promote-customer"
import { getCustomers } from "@/lib/admin-operators"
import { getOperators } from "@/lib/api"

export const metadata = { title: "Operators | KipClin" }

// Operator management (ADM-03): add, activate, deactivate, delete and see each operator's work.
export default async function AdminOperatorsPage() {
  const [operators, customers] = await Promise.all([getOperators(), getCustomers()])
  const active = operators.filter((operator) => operator.isActive).length

  return (
    <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">Operators</h1>
      <p className="mt-1 text-muted-foreground">{operators.length} {operators.length === 1 ? "operator" : "operators"} · {active} active</p>

      <OperatorForm />
      <PromoteCustomer customers={customers} />

      {operators.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-deep/30 p-10 text-center">
          <p className="font-heading text-xl font-semibold">No operators yet</p>
          <p className="mt-1 text-muted-foreground">Add an operator to start assigning requests.</p>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {operators.map((operator, index) => <OperatorCard key={operator.id} operator={operator} index={index} />)}
        </ul>
      )}
    </main>
  )
}
