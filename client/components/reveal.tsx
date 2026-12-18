"use client"

import { m } from "motion/react"

// Fades and slides up once, when the section comes into view while scrolling.
// Use immediate for things at the top of a page: they animate as soon as the page opens.
export function Reveal({
  className,
  delay = 0,
  immediate = false,
  children,
}: {
  className?: string
  delay?: number
  immediate?: boolean
  children: React.ReactNode
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </m.div>
  )
}
