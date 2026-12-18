"use client"

import { useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { CheckCircle2, Plus } from "lucide-react"
import { CategoryCard } from "@/components/admin/category-card"
import { CategoryForm } from "@/components/admin/category-form"
import { Button } from "@/components/ui/button"
import type { Category } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"

// The whole page: the "Add category" button, the form (when open) and the list of cards.
export function CategoryManager({ categories }: { categories: Category[] }) {
  const [editing, setEditing] = useState<Category | "new" | null>(null)
  const [notice, setNotice] = useState("")

  function done(message: string) {
    setEditing(null)
    setNotice(message)
  }

  return (
    <div>
      <Button onClick={() => { setNotice(""); setEditing(editing === "new" ? null : "new") }} className={`mt-6 h-11 px-5 ${primaryButtonStyle}`}>
        <Plus /> {editing === "new" ? "Close" : "Add category"}
      </Button>

      <AnimatePresence>
        {notice && (
          <m.p role="status" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-medium text-deep">
            <CheckCircle2 className="size-5" /> {notice}
          </m.p>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false} mode="wait">
        {editing && (
          <m.div key={editing === "new" ? "new" : editing.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <CategoryForm category={editing === "new" ? null : editing} onDone={done} />
          </m.div>
        )}
      </AnimatePresence>

      {categories.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-deep/30 p-10 text-center">
          <p className="font-heading text-xl font-semibold">No categories yet</p>
          <p className="mt-1 text-muted-foreground">Add the first waste category. Customers can choose only active categories.</p>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} onEdit={() => { setNotice(""); setEditing(category); window.scrollTo({ top: 0, behavior: "smooth" }) }} onNotice={setNotice} />
          ))}
        </ul>
      )}
    </div>
  )
}
