"use client"

import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { statusInfo } from "@/lib/status"
import { primaryButtonStyle } from "@/lib/styles"

const select = "h-11 rounded-lg border border-input bg-card px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

// Search box, status filter and date sort. They change the address (?search=&status=&sort=),
// and the page reads them again from the server.
export function RequestFilters({ search, status, sort, basePath = "/dashboard/requests", paymentStatus }: { search: string; status: string; sort: string; basePath?: string; paymentStatus?: string }) {
  const router = useRouter()

  function apply(form: HTMLFormElement) {
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    const query = new URLSearchParams()
    for (const [key, value] of Object.entries(data)) if (value.trim()) query.set(key, value.trim())
    router.push(`${basePath}?${query}`)
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        apply(event.currentTarget)
      }}
      className={`mt-6 grid gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 ${paymentStatus === undefined ? "sm:grid-cols-[1fr_auto_auto_auto]" : "sm:grid-cols-[1fr_auto_auto_auto_auto]"}`}
    >
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input name="search" defaultValue={search} placeholder="Search by number or customer name" aria-label="Search" className="h-11 pl-9" />
      </div>
      {/* a new choice applies at once */}
      <select name="status" defaultValue={status} aria-label="Status" onChange={(event) => apply(event.currentTarget.form!)} className={select}>
        <option value="">All statuses</option>
        {Object.entries(statusInfo).map(([key, info]) => (
          <option key={key} value={key}>{info.label}</option>
        ))}
      </select>
      {paymentStatus !== undefined && (
        <select name="paymentStatus" defaultValue={paymentStatus} aria-label="Payment status" onChange={(event) => apply(event.currentTarget.form!)} className={select}>
          <option value="">All payments</option>
          {["UNPAID", "PENDING", "PAID", "FAILED"].map((value) => (
            <option key={value} value={value}>{value.charAt(0) + value.slice(1).toLowerCase()}</option>
          ))}
        </select>
      )}
      <select name="sort" defaultValue={sort} aria-label="Sort by date" onChange={(event) => apply(event.currentTarget.form!)} className={select}>
        <option value="">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
      <Button type="submit" className={`h-11 px-6 ${primaryButtonStyle}`}>Search</Button>
    </form>
  )
}
