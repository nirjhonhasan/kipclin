"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { m } from "motion/react"
import { ArrowRight, Mail, Phone, Power, Trash2 } from "lucide-react"
import { Avatar } from "@/components/avatar"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import type { Operator } from "@/lib/api"

// One operator: contact, numbers and the buttons to activate, deactivate or delete.
export function OperatorCard({ operator, index }: { operator: Operator; index: number }) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [confirm, setConfirm] = useState(false)

  async function send(method: "PATCH" | "DELETE", body?: object) {
    setError("")
    setLoading(true)
    const response = await fetch(`/api/admin/operators/${operator.id}`, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) })
    const result = await response.json().catch(() => null)
    setLoading(false)
    setConfirm(false)
    if (!result?.success) return setError(result?.message ?? "This did not work. Please try again.")
    router.refresh()
  }

  return (
    <m.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }} whileHover={{ y: -4 }} className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 transition-shadow hover:shadow-lg">
      <div className="flex items-center gap-3">
        <Avatar name={operator.name} image={operator.image || null} className="size-12 text-lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-lg font-semibold">{operator.name}</p>
          <span className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${operator.isActive ? "bg-lime-100 text-lime-800" : "bg-slate-100 text-slate-600"}`}>{operator.isActive ? "Active" : "Deactivated"}</span>
        </div>
      </div>

      <div className="space-y-1 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><Mail className="size-4 shrink-0" /><span className="truncate">{operator.email}</span></p>
        <p className="flex items-center gap-2"><Phone className="size-4 shrink-0" />{operator.phone || "No phone"}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-secondary p-3"><p className="font-heading text-2xl font-semibold text-deep">{operator.assigned}</p><p className="text-xs text-muted-foreground">Assigned</p></div>
        <div className="rounded-xl bg-secondary p-3"><p className="font-heading text-2xl font-semibold text-deep">{operator.completed}</p><p className="text-xs text-muted-foreground">Completed</p></div>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-4">
        <Button variant="outline" disabled={loading} onClick={() => send("PATCH", { isActive: !operator.isActive })} className="h-11 px-4">
          <Power /> {operator.isActive ? "Deactivate" : "Activate"}
        </Button>
        {confirm ? (
          <>
            <Button disabled={loading} onClick={() => send("DELETE")} className="h-11 bg-destructive px-4 text-white hover:bg-destructive/90">Yes, delete</Button>
            <Button variant="outline" onClick={() => setConfirm(false)} className="h-11 px-4">No</Button>
          </>
        ) : (
          <Button variant="outline" onClick={() => setConfirm(true)} aria-label="Delete operator" className="h-11 px-4 text-destructive"><Trash2 /></Button>
        )}
        <Link href={`/admin/operators/${operator.id}`} className="group ml-auto flex h-11 items-center gap-1 font-medium text-deep">
          Details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <FormError message={error} />
    </m.li>
  )
}
