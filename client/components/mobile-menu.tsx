"use client"

import Link from "next/link"
import { m } from "motion/react"
import { User } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"
import { NavLink } from "@/components/nav-link"
import { StaggerItem } from "@/components/stagger"
import { buttonVariants } from "@/components/ui/button"
import { profilePath } from "@/lib/nav"
import { cn } from "@/lib/utils"

type Props = {
  onClose: () => void
  links: { label: string; href: string }[]
  user: { name: string; role?: string } | null
  showRequestButton: boolean
}

// The menu for small screens. It drops down, then the links appear one after another.
// The navbar mounts it only while it is open, so "exit" animates the closing.
const panel = {
  hidden: { opacity: 0, y: -8, transition: { duration: 0.15 } },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, staggerChildren: 0.05, delayChildren: 0.05 } },
}

export function MobileMenu({ onClose, links, user, showRequestButton }: Props) {
  return (
    <m.div
      variants={panel}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="absolute inset-x-0 top-full border-b border-border bg-background px-4 pb-4 sm:px-6 lg:hidden"
    >
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <StaggerItem key={link.href}>
            <NavLink href={link.href} onClick={onClose} pillId="mobile-pill">
              {link.label}
            </NavLink>
          </StaggerItem>
        ))}
      </nav>

      <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
        {user ? (
          <>
            <StaggerItem>
              <p className="px-4 pb-1 font-medium">{user.name}</p>
              <Link
                href={profilePath(user.role)}
                onClick={onClose}
                className="flex h-11 items-center gap-2 rounded-lg px-4 font-medium transition-colors hover:bg-secondary"
              >
                <User className="size-4" />
                Profile
              </Link>
            </StaggerItem>
            <StaggerItem>
              <LogoutButton />
            </StaggerItem>
          </>
        ) : (
          <>
            <StaggerItem>
              <Link href="/signin" onClick={onClose} className={cn(buttonVariants({ variant: "outline" }), "h-11 w-full text-base")}>
                Login
              </Link>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/signup"
                onClick={onClose}
                className={cn(buttonVariants({ variant: "outline" }), "h-11 w-full border-deep text-base text-deep")}
              >
                Register
              </Link>
            </StaggerItem>
          </>
        )}

        {showRequestButton && (
          <StaggerItem>
            <Link href="/dashboard/request-pickup" onClick={onClose} className={cn(buttonVariants(), "h-11 w-full text-base")}>
              Request pickup
            </Link>
          </StaggerItem>
        )}
      </div>
    </m.div>
  )
}
