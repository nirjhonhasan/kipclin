import { RequestTable } from "@/components/admin/request-table"
import { getOperatorRequests } from "@/lib/api"

export const metadata = { title: "Recycling | KipClin" }

// Recycling work: paid requests that wait for the recycling result, and the ones already completed.
export default async function OperatorRecyclingPage() {
  const requests = await getOperatorRequests()
  const toProcess = requests.filter((request) => request.status === "PAID")
  const completed = requests.filter((request) => request.status === "COMPLETED")

  return (
    <main className="mx-auto w-full max-w-7xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">Recycling</h1>
      <p className="mt-1 text-muted-foreground">Record how much waste was recycled after the customer has paid.</p>

      <h2 className="mt-8 font-heading text-xl font-semibold">Waiting for recycling ({toProcess.length})</h2>
      {toProcess.length === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-deep/30 p-8 text-center text-muted-foreground">Nothing to recycle right now. Paid requests will appear here.</p>
      ) : (
        <RequestTable requests={toProcess} basePath="/operator/requests" hideOperator />
      )}

      <h2 className="mt-10 font-heading text-xl font-semibold">Completed ({completed.length})</h2>
      {completed.length === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-deep/30 p-8 text-center text-muted-foreground">No completed request yet.</p>
      ) : (
        <RequestTable requests={completed} basePath="/operator/requests" hideOperator />
      )}
    </main>
  )
}
