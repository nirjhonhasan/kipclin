"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

type Props = {
  href: string
  onClick?: () => void
  className?: string
  children: React.ReactNode
}

// A navbar link. It looks different when it is the page you are on.
export function NavLink({ href, onClick, className, children }: Props) {
  const pathname = usePathname()
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex h-11 items-center rounded-lg px-4 font-medium transition-colors",
        isActive ? "bg-secondary text-deep" : "text-foreground hover:bg-secondary",
        className
      )}
    >
      {children}
    </Link>
  )
}
