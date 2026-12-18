"use client"

import Link from "next/link"
import { LayoutDashboard } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"
import { NavLink } from "@/components/nav-link"
import { buttonVariants } from "@/components/ui/button"
import { dashboardPath, navLinks } from "@/lib/nav"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  onClose: () => void
  user: { name: string; role?: string } | null
  showRequestButton: boolean
}

// The menu for small screens. It slides down from the navbar.
export function MobileMenu({ open, onClose, user, showRequestButton }: Props) {
  return (
    <div
      inert={!open}
      className={cn(
        "absolute inset-x-0 top-full border-b border-border bg-background px-4 pb-4 transition duration-200 sm:px-6 lg:hidden",
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      )}
    >
      <nav className="flex flex-col gap-1">
        {navLinks.map((link) => (
          <NavLink key={link.href} href={link.href} onClick={onClose}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
        {user ? (
          <>
            <p className="px-4 font-medium">{user.name}</p>
            <Link
              href={dashboardPath(user.role)}
              onClick={onClose}
              className="flex h-11 items-center gap-2 rounded-lg px-4 font-medium transition-colors hover:bg-secondary"
            >
              <LayoutDashboard className="size-4" />
              Dashboard
            </Link>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login" onClick={onClose} className={cn(buttonVariants({ variant: "outline" }), "h-11 text-base")}>
              Login
            </Link>
            <Link
              href="/register"
              onClick={onClose}
              className={cn(buttonVariants({ variant: "outline" }), "h-11 border-deep text-base text-deep")}
            >
              Register
            </Link>
          </>
        )}

        {showRequestButton && (
          <Link href="/dashboard/request-pickup" onClick={onClose} className={cn(buttonVariants(), "h-11 text-base")}>
            Request pickup
          </Link>
        )}
      </div>
    </div>
  )
}
