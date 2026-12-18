"use client"

import { AnimatePresence, m } from "motion/react"

// A red message for the whole form. It fades in and slides down when an error comes.
export function FormError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <m.p
          role="alert"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {message}
        </m.p>
      )}
    </AnimatePresence>
  )
}
