"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, m } from "motion/react"
import { ChevronDown, LayoutDashboard, User } from "lucide-react"
import { Avatar } from "@/components/avatar"
import { LogoutButton } from "@/components/logout-button"
import { dashboardPath, profilePath } from "@/lib/nav"
import { cn } from "@/lib/utils"

type Props = { user: { name: string; email: string; image?: string | null; role?: string } }

// The avatar and name in the navbar. Click it to open a small menu with Profile and Logout.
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

  const roleName = user.role ? user.role.charAt(0) + user.role.slice(1).toLowerCase() : ""

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open account menu"
        className="group flex h-11 items-center gap-2 rounded-full pr-2 pl-1 transition-colors hover:bg-secondary"
      >
        <Avatar name={user.name} image={user.image} className="size-9 transition-shadow group-hover:ring-4 group-hover:ring-primary/30" />
        <span className="hidden max-w-28 truncate font-medium xl:block">{user.name}</span>
        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {/* The menu grows out of the avatar. AnimatePresence lets it animate when it closes too. */}
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 mt-2 w-60 rounded-xl border border-border bg-card p-2 shadow-md"
          >
            <div className="px-4 py-2">
              <p className="truncate font-medium">{user.name}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
              <p className="mt-1 inline-block rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-deep">{roleName}</p>
            </div>
            <Link
              href={dashboardPath(user.role)}
              onClick={() => setOpen(false)}
              className="group flex h-11 items-center gap-2 rounded-lg px-4 font-medium transition-colors hover:bg-secondary"
            >
              <LayoutDashboard className="size-4 transition-transform group-hover:translate-x-1" />
              Dashboard
            </Link>
            <Link
              href={profilePath(user.role)}
              onClick={() => setOpen(false)}
              className="group flex h-11 items-center gap-2 rounded-lg px-4 font-medium transition-colors hover:bg-secondary"
            >
              <User className="size-4 transition-transform group-hover:translate-x-1" />
              Profile
            </Link>
            <LogoutButton />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
