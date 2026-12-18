"use client"

import { useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { CheckCircle2, Plus } from "lucide-react"
import { CenterCard } from "@/components/admin/center-card"
import { CenterForm } from "@/components/admin/center-form"
import { Button } from "@/components/ui/button"
import type { Center } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"

// The whole page: the "Add center" button, the form (when open) and the list of cards.
export function CenterManager({ centers }: { centers: Center[] }) {
  const [editing, setEditing] = useState<Center | "new" | null>(null)
  const [notice, setNotice] = useState("")

  function done(message: string) {
    setEditing(null)
    setNotice(message)
  }

  return (
    <div>
      <Button onClick={() => { setNotice(""); setEditing(editing === "new" ? null : "new") }} className={`mt-6 h-11 px-5 ${primaryButtonStyle}`}>
        <Plus /> {editing === "new" ? "Close" : "Add center"}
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
            <CenterForm center={editing === "new" ? null : editing} onDone={done} />
          </m.div>
        )}
      </AnimatePresence>

      {centers.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-deep/30 p-10 text-center">
          <p className="font-heading text-xl font-semibold">No recycling centers yet</p>
          <p className="mt-1 text-muted-foreground">Add the first center. Operators can choose only active centers.</p>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {centers.map((center, index) => (
            <CenterCard key={center.id} center={center} index={index} onEdit={() => { setNotice(""); setEditing(center); window.scrollTo({ top: 0, behavior: "smooth" }) }} onNotice={setNotice} />
          ))}
        </ul>
      )}
    </div>
  )
}
