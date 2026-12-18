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

// By default it plays when the page opens. With onScroll it plays when you scroll to it.
export function Stagger({ className, onScroll = false, children }: { className?: string; onScroll?: boolean; children: React.ReactNode }) {
  return (
    <m.div
      className={className}
      variants={container}
      initial="hidden"
      animate={onScroll ? undefined : "show"}
      whileInView={onScroll ? "show" : undefined}
      viewport={{ once: true, margin: "-80px" }}
    >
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
