"use client"

import { m } from "motion/react"
import { ArrowUp } from "lucide-react"

// A round button that scrolls the page back to the top. It bobs a little, so people notice it.
export function BackToTop() {
  return (
    <m.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30"
      whileHover={{ scale: 1.1, y: -4 }}
      whileTap={{ scale: 0.92 }}
    >
      <m.span animate={{ y: [0, -3, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
        <ArrowUp className="size-5" />
      </m.span>
    </m.button>
  )
}
