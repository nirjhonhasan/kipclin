"use client"

import Link from "next/link"
import { m } from "motion/react"
import { Logo } from "@/components/logo"
import { Stagger, StaggerItem } from "@/components/stagger"
import { buttonVariants } from "@/components/ui/button"
import { outlineButtonStyle, primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Action = { label: string; href: string }

// A full message screen for 404, 500, 401 and 403.
// The big code drops in letter by letter, the icon floats, and soft blobs drift in the background.
// compact = smaller, to use inside a dashboard (the menu stays). Without it, the screen fills the page.
// retry = shows a "Try again" button (used by the error pages).
export function StatusScreen({
  code,
  icon,
  title,
  text,
  note,
  actions,
  retry,
  compact = false,
}: {
  code: string
  icon: React.ReactNode
  title: string
  text: string
  note?: string
  actions: Action[]
  retry?: () => void
  compact?: boolean
}) {
  return (
    <main className={cn("relative isolate flex flex-col items-center overflow-hidden px-4", compact ? "min-h-[70vh] justify-center py-12" : "min-h-svh py-6")}>
      {/* two soft blobs that drift slowly in the background */}
      <m.div aria-hidden className="absolute -top-24 -left-24 -z-10 size-96 rounded-full bg-primary/25 blur-3xl" animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
      <m.div aria-hidden className="absolute -right-24 bottom-0 -z-10 size-96 rounded-full bg-highlight/20 blur-3xl" animate={{ x: [0, -40, 0], y: [0, -30, 0] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} />

      {!compact && <div className="self-start"><Logo /></div>}

      <div className={cn("flex w-full max-w-xl flex-col items-center text-center", !compact && "my-auto py-10")}>
        {/* the icon pops in, then floats up and down */}
        <m.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
          <m.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="grid size-20 place-items-center rounded-3xl bg-primary text-primary-foreground shadow-lg shadow-primary/40 [&_svg]:size-10">
            {icon}
          </m.div>
        </m.div>

        {/* the code: each letter drops in one after another */}
        <p aria-label={code} className="mt-6 flex font-heading text-8xl font-bold text-deep sm:text-9xl">
          {code.split("").map((letter, index) => (
            <m.span key={index} aria-hidden initial={{ y: -80, opacity: 0, rotate: -12 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.25 + index * 0.12 }}>
              {letter}
            </m.span>
          ))}
        </p>

        <Stagger className="mt-2 flex flex-col items-center">
          <StaggerItem><h1 className="font-heading text-2xl font-semibold sm:text-3xl">{title}</h1></StaggerItem>
          <StaggerItem><p className="mt-3 max-w-md text-muted-foreground">{text}</p></StaggerItem>
          {note && <StaggerItem><p className="mt-3 rounded-full bg-secondary px-3 py-1 font-mono text-xs text-deep">{note}</p></StaggerItem>}
          <StaggerItem className="mt-8 flex flex-wrap justify-center gap-3">
            {retry && <button type="button" onClick={retry} className={cn(buttonVariants(), primaryButtonStyle, "h-11 px-6 text-base")}>Try again</button>}
            {actions.map((action, index) => (
              <Link key={action.href} href={action.href} className={cn(buttonVariants({ variant: !retry && index === 0 ? "default" : "outline" }), !retry && index === 0 ? primaryButtonStyle : outlineButtonStyle, "h-11 px-6 text-base")}>
                {action.label}
              </Link>
            ))}
          </StaggerItem>
        </Stagger>
      </div>
    </main>
  )
}
