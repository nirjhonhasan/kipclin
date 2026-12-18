"use client"

import { m } from "motion/react"

// Stagger = children appear one after another.
// Put <Stagger> around a group, and <StaggerItem> around each child.
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
}

export function Stagger({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <m.div className={className} variants={container} initial="hidden" animate="show">
      {children}
    </m.div>
  )
}

export function StaggerItem({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <m.div className={className} variants={item}>
      {children}
    </m.div>
  )
}
