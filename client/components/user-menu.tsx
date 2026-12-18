"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, LayoutDashboard } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"
import { dashboardPath } from "@/lib/nav"
import { cn } from "@/lib/utils"

type Props = { user: { name: string; role?: string } }

// The round avatar in the navbar. Click it to open a small menu (desktop only).
export function UserMenu({ user }: Props) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  // Close the menu when the user clicks outside it or presses Escape
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  const firstLetter = user.name.charAt(0).toUpperCase()
  const roleName = user.role ? user.role.charAt(0) + user.role.slice(1).toLowerCase() : ""

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open account menu"
        className="flex h-11 items-center gap-1 rounded-full pr-2 pl-1 transition-colors hover:bg-secondary"
      >
        <span className="grid size-9 place-items-center rounded-full bg-primary font-semibold text-primary-foreground">
          {firstLetter}
        </span>
        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {/* The menu slides in and fades in. "inert" blocks the keyboard while it is hidden. */}
      <div
        inert={!open}
        className={cn(
          "absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-border bg-card p-2 shadow-md transition duration-200",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        )}
      >
        <div className="px-4 py-2">
          <p className="truncate font-medium">{user.name}</p>
          <p className="text-sm text-muted-foreground">{roleName}</p>
        </div>
        <Link
          href={dashboardPath(user.role)}
          onClick={() => setOpen(false)}
          className="flex h-11 items-center gap-2 rounded-lg px-4 font-medium transition-colors hover:bg-secondary"
        >
          <LayoutDashboard className="size-4" />
          Dashboard
        </Link>
        <LogoutButton />
      </div>
    </div>
  )
}
