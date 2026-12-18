"use client"

import { useState } from "react"
import { SafeImage } from "@/components/safe-image"
import { m } from "motion/react"
import { Pencil, Power, Recycle, Trash2 } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { Button } from "@/components/ui/button"
import { adminCall } from "@/lib/actions"
import type { Category } from "@/lib/api"

// One category with its buttons: edit, activate or deactivate, delete.
export function CategoryCard({ category, index, onEdit, onNotice }: { category: Category; index: number; onEdit: () => void; onNotice: (message: string) => void }) {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const active = category.isActive !== false

  async function run(path: string, method: "PATCH" | "DELETE", body?: object) {
    setError("")
    setLoading(true)
    const result = await adminCall(path, method, body)
    setLoading(false)
    setConfirm(false)
    if (!result.success) return setError(result.message)
    if (result.message) onNotice(result.message) // for example: "Category is in use, so it was deactivated"
  }

  return (
    <m.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} whileHover={{ y: -4 }} className={`flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 transition-shadow hover:shadow-lg ${active ? "" : "opacity-75"}`}>
      <div className="relative aspect-[16/9] bg-secondary">
        {category.image ? (
          <SafeImage src={category.image} alt={category.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-deep"><Recycle className="size-10" /></div>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-sm font-semibold text-primary">BDT {category.pricePerKg} / kg</span>
        <span className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold ${active ? "bg-lime-100 text-lime-800" : "bg-slate-200 text-slate-600"}`}>{active ? "Active" : "Deactivated"}</span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-heading text-lg font-semibold">{category.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{category.description}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {category.acceptedExamples.slice(0, 4).map((example) => <span key={example} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-deep">{example}</span>)}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-4">
          <Button variant="outline" onClick={onEdit} className="h-11 px-4"><Pencil /> Edit</Button>
          <Button variant="outline" disabled={loading} onClick={() => run(`categories/${category.id}`, "PATCH", { isActive: !active })} className="h-11 px-4"><Power /> {active ? "Deactivate" : "Activate"}</Button>
          {confirm ? (
            <>
              <Button disabled={loading} onClick={() => run(`categories/${category.id}`, "DELETE")} className="h-11 bg-destructive px-4 text-white hover:bg-destructive/90">Yes, delete</Button>
              <Button variant="outline" onClick={() => setConfirm(false)} className="h-11 px-4">No</Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setConfirm(true)} aria-label="Delete category" className="h-11 px-4 text-destructive"><Trash2 /></Button>
          )}
        </div>
        <FormError message={error} />
      </div>
    </m.li>
  )
}
