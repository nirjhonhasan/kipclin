import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { RequestTable } from "@/components/admin/request-table"
import { RequestFilters } from "@/components/requests/request-filters"
import { Button } from "@/components/ui/button"
import { getOperatorRequestsPage } from "@/lib/api"

export const metadata = { title: "My Requests | KipClin" }

type Params = { search?: string; status?: string; paymentStatus?: string; sort?: string; page?: string }

// Only the requests assigned to this operator (OPR-02): search, filters, date sort and pages.
export default async function OperatorRequestsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const { search = "", status = "", paymentStatus = "", sort = "", page = "1" } = await searchParams

  const query = new URLSearchParams()
  for (const [key, value] of Object.entries({ search, status, paymentStatus, sort, page })) if (value) query.set(key, value)
  const data = await getOperatorRequestsPage(query.toString())

  const pages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1
  const link = (to: number) => {
    const next = new URLSearchParams(query)
    next.set("page", String(to))
    return `/operator/requests?${next}`
  }

  return (
    <main className="mx-auto w-full max-w-7xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">My requests</h1>
      <p className="mt-1 text-muted-foreground">{data ? `${data.total} assigned ${data.total === 1 ? "request" : "requests"}` : "Requests assigned to you"}</p>

      <RequestFilters search={search} status={status} sort={sort} basePath="/operator/requests" paymentStatus={paymentStatus} />

      {!data ? (
        <p className="mt-10 text-center text-muted-foreground">We could not load the requests. Please try again in a moment.</p>
      ) : data.items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-deep/30 p-10 text-center">
          <p className="font-heading text-xl font-semibold">{search || status || paymentStatus ? "No request matches your search" : "No requests assigned yet"}</p>
          <p className="mt-1 text-muted-foreground">When the admin assigns a request to you, it will appear here.</p>
        </div>
      ) : (
        <RequestTable requests={data.items} basePath="/operator/requests" hideOperator />
      )}

      {pages > 1 && data && (
        <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Pages">
          {data.page > 1 && <Button render={<Link href={link(data.page - 1)} />} nativeButton={false} variant="outline" className="h-11 px-4"><ChevronLeft /> Previous</Button>}
          <span className="text-sm text-muted-foreground">Page {data.page} of {pages}</span>
          {data.page < pages && <Button render={<Link href={link(data.page + 1)} />} nativeButton={false} variant="outline" className="h-11 px-4">Next <ChevronRight /></Button>}
        </nav>
      )}
    </main>
  )
}
