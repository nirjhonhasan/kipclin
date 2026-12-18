"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, m } from "motion/react"
import { Search, UserCog } from "lucide-react"
import { Avatar } from "@/components/avatar"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Customer = { id: string; name: string; email: string; phone: string; image: string }

// "Make an operator from a customer": the admin searches a registered customer and promotes them.
// The customer keeps their email and password. They log in again and see the operator dashboard.
export function PromoteCustomer({ customers }: { customers: Customer[] }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [confirming, setConfirming] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState("")

  const word = search.trim().toLowerCase()
  const shown = customers.filter((customer) => !word || customer.name.toLowerCase().includes(word) || customer.email.toLowerCase().includes(word))

  async function promote(id: string) {
    setError("")
    setLoading(true)
    const response = await fetch("/api/admin/operators/promote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: id }) })
    const result = await response.json().catch(() => null)
    setLoading(false)
    setConfirming("")
    if (!result?.success) return setError(result?.message ?? "We could not do this. Please try again.")
    setDone(`${result.name} is an operator now. They must log in again.`)
    router.refresh() // the list changes
  }

  return (
    <div className="mt-3">
      <Button type="button" variant="outline" onClick={() => { setOpen(!open); setError(""); setDone("") }} className="h-11 px-5">
        <UserCog /> {open ? "Close" : "Make operator from a customer"}
      </Button>

      <AnimatePresence initial={false}>
        {open && (
          <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
              <h2 className="font-heading text-lg font-semibold">Choose a customer</h2>
              <p className="text-sm text-muted-foreground">They keep their email and password. After this they work as an operator and no longer use the customer dashboard.</p>

              <div className="relative mt-4">
                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or email" aria-label="Search customers" className="h-11 bg-card pl-9" />
              </div>

              {done && <p className="mt-3 rounded-xl bg-secondary p-3 text-sm font-medium text-deep">{done}</p>}
              <FormError message={error} />

              {shown.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-deep/30 p-6 text-center text-sm text-muted-foreground">{customers.length === 0 ? "There are no customers to choose from." : "No customer matches your search."}</p>
              ) : (
                <ul className="mt-4 grid max-h-80 gap-2 overflow-y-auto">
                  {shown.map((customer) => (
                    <li key={customer.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl p-2 ring-1 ring-foreground/10">
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar name={customer.name} image={customer.image || null} className="size-10" />
                        <div className="min-w-0">
                          <p className="truncate font-medium">{customer.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{customer.email}{customer.phone && ` · ${customer.phone}`}</p>
                        </div>
                      </div>
                      {confirming === customer.id ? (
                        <div className="flex items-center gap-2">
                          <Button type="button" disabled={loading} onClick={() => promote(customer.id)} className="h-11 px-4">{loading ? "Saving..." : "Yes, make operator"}</Button>
                          <Button type="button" variant="outline" onClick={() => setConfirming("")} className="h-11 px-4">No</Button>
                        </div>
                      ) : (
                        <Button type="button" variant="outline" onClick={() => setConfirming(customer.id)} className="h-11 px-4">Make operator</Button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
