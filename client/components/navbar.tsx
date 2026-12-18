"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, m } from "motion/react"
import { Menu, X } from "lucide-react"
import { Container } from "@/components/container"
import { Logo } from "@/components/logo"
import { MobileMenu } from "@/components/mobile-menu"
import { NavLink } from "@/components/nav-link"
import { UserMenu } from "@/components/user-menu"
import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { dashboardPath, navLinks } from "@/lib/nav"
import { outlineButtonStyle, primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

// The top bar of the public pages. It changes when the user logs in.
export function Navbar() {
  const { data: session, isPending } = useSession() // who is logged in?
  const [menuOpen, setMenuOpen] = useState(false) // is the mobile menu open?
  const [hovered, setHovered] = useState<string | null>(null) // which link has the mouse on it?

  const user = session?.user ?? null
  // Logged in users also get a Dashboard link (it goes to the dashboard of their role)
  const links = user ? [...navLinks, { label: "Dashboard", href: dashboardPath(user.role) }] : navLinks
  // The "Request pickup" button is for visitors and customers only
  const showRequestButton = !user || user.role === "CUSTOMER"

  const requestButton = (
    <Link
      href="/dashboard/request-pickup"
      className={cn(buttonVariants(), primaryButtonStyle, "h-11 px-5 text-base")}
    >
      Request pickup
    </Link>
  )

  return (
    // The navbar drops in from the top when the page opens
    <m.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-border bg-background"
    >
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        {/* Links in the middle (large screens) */}
        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)} onBlur={() => setHovered(null)}>
          {links.map((link) => (
            <NavLink key={link.href} href={link.href} hovered={hovered === link.href} onHover={() => setHovered(link.href)}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Buttons on the right (large screens) */}
        <div className="hidden items-center gap-2 lg:flex">
          {isPending ? (
            <div className="h-11 w-40 animate-pulse rounded-lg bg-secondary" />
          ) : user ? (
            <>
              {showRequestButton && requestButton}
              <UserMenu user={user} />
            </>
          ) : (
            <>
              <Link href="/signin" className={cn(buttonVariants({ variant: "ghost" }), "h-11 px-4 text-base")}>
                Login
              </Link>
              <Link
                href="/signup"
                className={cn(buttonVariants({ variant: "outline" }), outlineButtonStyle, "h-11 px-4 text-base")}
              >
                Register
              </Link>
              {requestButton}
            </>
          )}
        </div>

        {/* Menu button (small screens). The icon turns when it changes. */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-secondary lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={menuOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </m.span>
          </AnimatePresence>
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} links={links} user={user} showRequestButton={showRequestButton} />}
      </AnimatePresence>
    </m.header>
  )
}
