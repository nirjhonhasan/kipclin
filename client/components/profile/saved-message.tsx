"use client"

import { AnimatePresence, m } from "motion/react"
import { CircleCheck } from "lucide-react"

// A green "saved" message. A check mark pops in, then the text.
export function SavedMessage({ message, className }: { message?: string; className?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <m.p
          role="status"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className={`flex items-center gap-2 rounded-lg ${className ?? ""}  bg-secondary px-3 py-2 text-sm font-medium text-deep`}
        >
          <m.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.1 }}>
            <CircleCheck className="size-5" />
          </m.span>
          {message}
        </m.p>
      )}
    </AnimatePresence>
  )
}
