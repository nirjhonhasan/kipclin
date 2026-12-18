"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, m } from "motion/react"
import { Bot, CreditCard, Factory, Globe, LayoutDashboard, ListChecks, Menu, PackagePlus, Recycle, Tags, UserRound, Users, MapPinned, X } from "lucide-react"
import { NotificationsBell } from "@/components/dashboard/notifications-bell"
import { Logo } from "@/components/logo"
import { UserMenu } from "@/components/user-menu"
import type { AppNotification } from "@/lib/api"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const icons = {
  overview: LayoutDashboard,
  pickup: PackagePlus,
  requests: ListChecks,
  payments: CreditCard,
  assistant: Bot,
  profile: UserRound,
  recycling: Recycle,
  categories: Tags,
  operators: Users,
  areas: MapPinned,
  centers: Factory,
}

type NavItem = { label: string; href: string; icon: string }

// The dashboard frame: a dark sidebar on the left (a drawer on phones), a top bar, and the page.
// Every role (customer, operator, admin) can use it with its own links.
export function DashboardShell({ nav, roleLabel, notifications, children }: { nav: NavItem[]; roleLabel: string; notifications: AppNotification[]; children: React.ReactNode }) {
  const [drawer, setDrawer] = useState(false)
  const { data } = useSession()
  const pathname = usePathname()
  const current = nav.find((item) => (item.href === nav[0].href ? pathname === item.href : pathname.startsWith(item.href)))

  const sidebar = (
    <div className="flex h-full flex-col bg-ink p-4 text-white">
      <div className="flex items-center justify-between px-2 py-2">
        <Logo dark />
        <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full hover:bg-white/10 lg:hidden">
          <X className="size-5" />
        </button>
      </div>
      <p className="mt-6 mb-2 px-3 text-xs font-medium tracking-wider text-white/50 uppercase">{roleLabel} menu</p>
      <nav className="flex flex-col gap-1">
        {nav.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons]
          const active = item.href === current?.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawer(false)}
              className={cn("group relative isolate flex h-12 items-center gap-3 rounded-xl px-4 font-medium transition-colors", active ? "text-primary-foreground" : "text-white/75 hover:text-white")}
            >
              {active && <m.span layoutId="sidebar-pill" transition={{ type: "spring", stiffness: 450, damping: 35 }} className="absolute inset-0 -z-10 rounded-xl bg-primary" />}
              {!active && <span className="absolute inset-0 -z-10 rounded-xl bg-white/0 transition-colors group-hover:bg-white/10" />}
              <Icon className="size-5 transition-transform duration-300 group-hover:scale-110" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <Link href="/" className="mt-auto flex h-11 items-center gap-3 rounded-xl px-4 text-white/60 transition-colors hover:bg-white/10 hover:text-white">
        <Globe className="size-5" />
        Back to website
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* sidebar for big screens */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">{sidebar}</aside>

      {/* drawer for phones and tablets */}
      <AnimatePresence>
        {drawer && (
          <>
            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-50 bg-black/50 lg:hidden" />
            <m.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden"
            >
              {sidebar}
            </m.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        {/* top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="grid size-11 place-items-center rounded-full hover:bg-secondary lg:hidden">
              <Menu className="size-5" />
            </button>
            <h2 className="font-heading text-lg font-semibold">{current?.label ?? "Dashboard"}</h2>
          </div>
          <div className="flex items-center gap-1">
            <NotificationsBell notifications={notifications} />
            {data?.user && <UserMenu user={data.user} />}
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}
