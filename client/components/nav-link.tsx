"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { m } from "motion/react"
import { cn } from "@/lib/utils"

type Props = {
  href: string
  onClick?: () => void
  className?: string
  pillId?: string // each menu needs its own id, so the two pills do not mix
  children: React.ReactNode
}

// A navbar link. The lime pill behind the active page glides to the new link when you change page.
export function NavLink({ href, onClick, className, pillId = "nav-pill", children }: Props) {
  const pathname = usePathname()
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative isolate flex h-11 items-center rounded-lg px-4 font-medium transition-colors hover:text-deep",
        isActive ? "text-deep" : "text-foreground",
        className
      )}
    >
      {isActive && (
        <m.span
          layoutId={pillId}
          className="absolute inset-0 -z-10 rounded-lg bg-secondary"
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
        />
      )}
      {children}
    </Link>
  )
}
