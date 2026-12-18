import Link from "next/link"
import { ChevronLeft, ChevronRight, PackagePlus } from "lucide-react"
import { RequestFilters } from "@/components/requests/request-filters"
import { RequestList } from "@/components/requests/request-list"
import { Button } from "@/components/ui/button"
import { getMyRequests } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"

export const metadata = { title: "My Requests | KipClin" }

type Params = { search?: string; status?: string; sort?: string; page?: string }

// All requests of the logged in customer: search, status filter, date sort and pages.
export default async function MyRequestsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const { search = "", status = "", sort = "", page = "1" } = await searchParams

  // only send the filters that have a value
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries({ search, status, sort, page })) if (value) query.set(key, value)
  const data = await getMyRequests(query.toString())

  const pages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1
  const link = (to: number) => {
    const next = new URLSearchParams(query)
    next.set("page", String(to))
    return `/dashboard/requests?${next}`
  }
  const filtered = Boolean(search || status)

  return (
    <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl font-semibold">My requests</h1>
          <p className="mt-1 text-muted-foreground">{data ? `${data.total} ${data.total === 1 ? "request" : "requests"} found` : "Your pickup requests"}</p>
        </div>
        <Button render={<Link href="/dashboard/request-pickup" />} nativeButton={false} className={`h-11 px-5 ${primaryButtonStyle}`}>
          <PackagePlus /> New request
        </Button>
      </div>

      <RequestFilters search={search} status={status} sort={sort} />

      {!data ? (
        <p className="mt-10 text-center text-muted-foreground">We could not load your requests. Please try again in a moment.</p>
      ) : data.items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-deep/30 p-10 text-center">
          <p className="font-heading text-xl font-semibold">{filtered ? "No request matches your search" : "You have no requests yet"}</p>
          <p className="mt-1 text-muted-foreground">{filtered ? "Try another word or choose All statuses." : "Send your first pickup request. It takes one minute."}</p>
          {!filtered && (
            <Button render={<Link href="/dashboard/request-pickup" />} nativeButton={false} className={`mt-5 h-11 px-6 ${primaryButtonStyle}`}>
              Request a pickup
            </Button>
          )}
        </div>
      ) : (
        <RequestList requests={data.items} />
      )}

      {pages > 1 && data && (
        <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Pages">
          {data.page > 1 && (
            <Button render={<Link href={link(data.page - 1)} />} nativeButton={false} variant="outline" className="h-11 px-4"><ChevronLeft /> Previous</Button>
          )}
          <span className="text-sm text-muted-foreground">Page {data.page} of {pages}</span>
          {data.page < pages && (
            <Button render={<Link href={link(data.page + 1)} />} nativeButton={false} variant="outline" className="h-11 px-4">Next <ChevronRight /></Button>
          )}
        </nav>
      )}
    </main>
  )
}
