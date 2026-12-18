"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Container } from "@/components/container"
import { Logo } from "@/components/logo"
import { MobileMenu } from "@/components/mobile-menu"
import { NavLink } from "@/components/nav-link"
import { UserMenu } from "@/components/user-menu"
import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { navLinks } from "@/lib/nav"
import { cn } from "@/lib/utils"

// The top bar of the public pages. It changes when the user logs in.
export function Navbar() {
  const { data: session, isPending } = useSession() // who is logged in?
  const [menuOpen, setMenuOpen] = useState(false) // is the mobile menu open?

  const user = session?.user ?? null
  // The "Request pickup" button is for visitors and customers only
  const showRequestButton = !user || user.role === "CUSTOMER"

  const requestButton = (
    <Link
      href="/dashboard/request-pickup"
      className={cn(buttonVariants(), "h-11 px-5 text-base transition-transform hover:-translate-y-0.5")}
    >
      Request pickup
    </Link>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        {/* Links in the middle (large screens) */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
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
              <Link href="/login" className={cn(buttonVariants({ variant: "ghost" }), "h-11 px-4 text-base")}>
                Login
              </Link>
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 border-deep px-4 text-base text-deep transition-transform hover:-translate-y-0.5"
                )}
              >
                Register
              </Link>
              {requestButton}
            </>
          )}
        </div>

        {/* Menu button (small screens) */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-secondary lg:hidden"
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        user={user}
        showRequestButton={showRequestButton}
      />
    </header>
  )
}
