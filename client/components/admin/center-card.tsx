"use client"

import { useState } from "react"
import { m } from "motion/react"
import { Factory, MapPin, Pencil, Phone, Power, Trash2 } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import { adminCall } from "@/lib/actions"
import type { Center } from "@/lib/api"

// One recycling center with its buttons: edit, activate or deactivate, delete.
export function CenterCard({ center, index, onEdit, onNotice }: { center: Center; index: number; onEdit: () => void; onNotice: (message: string) => void }) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const active = center.isActive !== false

  async function run(method: "PATCH" | "DELETE", body?: object) {
    setError("")
    setLoading(true)
    const result = await adminCall(`recycling-centers/${center.id}`, method, body)
    setLoading(false)
    setConfirm(false)
    if (!result.success) return setError(result.message)
    if (result.message) onNotice(result.message) // for example: "Center is in use, so it was deactivated"
  }

  return (
    <m.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }} whileHover={{ y: -4 }} className={`flex flex-col gap-3 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 transition-shadow hover:shadow-lg ${active ? "" : "opacity-75"}`}>
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Factory className="size-5" /></span>
        <h3 className="min-w-0 flex-1 font-heading text-lg font-semibold">{center.name}</h3>
        <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${active ? "bg-lime-100 text-lime-800" : "bg-slate-200 text-slate-600"}`}>{active ? "Active" : "Deactivated"}</span>
      </div>
      <div className="space-y-1 text-sm text-muted-foreground">
        <p className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{center.address}</p>
        <p className="flex items-center gap-2"><Phone className="size-4 shrink-0" />{center.contactNumber || "No contact number"}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-4">
        <Button variant="outline" onClick={onEdit} className="h-11 px-4"><Pencil /> Edit</Button>
        <Button variant="outline" disabled={loading} onClick={() => run("PATCH", { isActive: !active })} className="h-11 px-4"><Power /> {active ? "Deactivate" : "Activate"}</Button>
        {confirm ? (
          <>
            <Button disabled={loading} onClick={() => run("DELETE")} className="h-11 bg-destructive px-4 text-white hover:bg-destructive/90">Yes, delete</Button>
            <Button variant="outline" onClick={() => setConfirm(false)} className="h-11 px-4">No</Button>
          </>
        ) : (
          <Button variant="outline" onClick={() => setConfirm(true)} aria-label="Delete center" className="h-11 px-4 text-destructive"><Trash2 /></Button>
        )}
      </div>
      <FormError message={error} />
    </m.li>
  )
}
