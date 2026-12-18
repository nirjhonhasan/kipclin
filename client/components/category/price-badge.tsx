"use client"

import { m } from "motion/react"

// A round price badge that floats up and down on top of the category image.
export function PriceBadge({ price }: { price: number }) {
  return (
    <m.div
      className="absolute -right-3 -bottom-5 rounded-2xl bg-ink px-5 py-3 text-center shadow-xl sm:-right-5"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <p className="font-heading text-2xl font-semibold text-primary">BDT {price}</p>
      <p className="text-xs text-white/70">per kg</p>
    </m.div>
  )
}
