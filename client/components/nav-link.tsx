"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { m } from "motion/react"
import { cn } from "@/lib/utils"

type Props = {
  href: string
  hovered: boolean // is the mouse (or keyboard) on this link?
  onHover: () => void
  children: React.ReactNode
}

const glide = { type: "spring", stiffness: 500, damping: 35 } as const

// A navbar link with two animated marks (they move from link to link, because of layoutId):
// 1. a soft lime pill that follows your mouse
// 2. a lime line under the page you are on
export function NavLink({ href, hovered, onHover, children }: Props) {
  const pathname = usePathname()
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <Link
      href={href}
      onMouseEnter={onHover}
      onFocus={onHover}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative isolate flex h-11 items-center rounded-lg px-4 font-medium transition-colors",
        isActive ? "text-deep" : "text-foreground hover:text-deep"
      )}
    >
      {hovered && <m.span layoutId="nav-hover" transition={glide} className="absolute inset-0 -z-10 rounded-lg bg-secondary" />}
      {children}
      {isActive && <m.span layoutId="nav-active" transition={glide} className="absolute inset-x-4 bottom-1 h-[3px] rounded-full bg-primary" />}
    </Link>
  )
}
