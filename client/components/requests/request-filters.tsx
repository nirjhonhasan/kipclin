"use client"

import { useRef } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SelectBox } from "@/components/ui/select-box"
import { statusInfo } from "@/lib/status"
import { primaryButtonStyle } from "@/lib/styles"

// Search box, status filter and date sort. They change the address (?search=&status=&sort=),
// and the page reads them again from the server.
export function RequestFilters({ search, status, sort, basePath = "/dashboard/requests", paymentStatus }: { search: string; status: string; sort: string; basePath?: string; paymentStatus?: string }) {
  const router = useRouter()
  const form = useRef<HTMLFormElement>(null)

  function apply(override: Record<string, string> = {}) {
    const data = { ...Object.fromEntries(new FormData(form.current!).entries()), ...override } as Record<string, string>
    const query = new URLSearchParams()
    for (const [key, value] of Object.entries(data)) if (value.trim()) query.set(key, value.trim())
    router.push(`${basePath}?${query}`)
  }

  return (
    <form
      ref={form}
      onSubmit={(event) => {
        event.preventDefault()
        apply()
      }}
      className={`mt-6 grid gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 ${paymentStatus === undefined ? "sm:grid-cols-[1fr_auto_auto_auto]" : "sm:grid-cols-[1fr_auto_auto_auto_auto]"}`}
    >
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input name="search" defaultValue={search} placeholder="Search by number or customer name" aria-label="Search" className="h-11 pl-9" />
      </div>
      {/* a new choice applies at once */}
      <SelectBox name="status" label="Status" defaultValue={status} onChange={(value) => apply({ status: value })} options={[{ value: "", label: "All statuses" }, ...Object.entries(statusInfo).map(([key, info]) => ({ value: key, label: info.label }))]} />
      {paymentStatus !== undefined && (
        <SelectBox name="paymentStatus" label="Payment status" defaultValue={paymentStatus} onChange={(value) => apply({ paymentStatus: value })} options={[{ value: "", label: "All payments" }, ...["UNPAID", "PENDING", "PAID", "FAILED"].map((value) => ({ value, label: value.charAt(0) + value.slice(1).toLowerCase() }))]} />
      )}
      <SelectBox name="sort" label="Sort by date" defaultValue={sort} onChange={(value) => apply({ sort: value })} options={[{ value: "", label: "Newest first" }, { value: "oldest", label: "Oldest first" }]} />
      <Button type="submit" className={`h-11 px-6 ${primaryButtonStyle}`}>Search</Button>
    </form>
  )
}
