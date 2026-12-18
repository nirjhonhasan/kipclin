"use client"

import { m } from "motion/react"
import { cn } from "@/lib/utils"

// The small name above a section title, for example "— OUR MISSION —".
// Two lime lines grow from the text, and a small dot sits next to each line.
// align="left" draws the line only on the left. dark is for dark backgrounds.
export function SectionLabel({ children, align = "center", dark = false }: { children: React.ReactNode; align?: "center" | "left"; dark?: boolean }) {
  // one line with a dot: it grows from the text outward
  const line = (side: "left" | "right") => (
    <m.span
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      className={cn("flex items-center gap-1.5", side === "left" ? "origin-right flex-row" : "origin-left flex-row-reverse")}
    >
      <span className="size-1.5 rounded-full bg-highlight" />
      <span className={cn("h-0.5 w-10 rounded-full", side === "left" ? "bg-gradient-to-r from-transparent to-primary" : "bg-gradient-to-l from-transparent to-primary")} />
    </m.span>
  )

  return (
    <m.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={cn("inline-flex items-center gap-3 text-sm font-semibold tracking-[0.18em] uppercase", dark ? "text-primary" : "text-deep")}
    >
      {line("left")}
      {children}
      {align === "center" && line("right")}
    </m.span>
  )
}
