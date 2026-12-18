"use client"

import Link from "next/link"
import { m } from "motion/react"
import { ArrowRight, CreditCard, PackagePlus } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { formatMoney } from "@/lib/status"
import { primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

// The big dark welcome card on top: a greeting, two quick buttons and, if money is due, a payment alert.
export function WelcomeBanner({ greeting, name, amountDue, activeRequests }: { greeting: string; name: string; amountDue: number; activeRequests: number }) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8">
      <m.div aria-hidden className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-primary/30 blur-3xl" animate={{ x: [0, -30, 0], y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <m.div aria-hidden className="absolute -bottom-28 left-1/3 -z-10 size-72 rounded-full bg-highlight/15 blur-3xl" animate={{ x: [0, 40, 0] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <m.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-medium text-primary">
            {greeting} 👋
          </m.p>
          <m.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-1 font-heading text-3xl font-semibold sm:text-4xl">
            Welcome back, {name}!
          </m.h1>
          <m.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-2 max-w-lg text-white/70">
            {activeRequests > 0 ? `You have ${activeRequests} active ${activeRequests === 1 ? "request" : "requests"} right now.` : "You have no active requests. Ready for a new pickup?"}
          </m.p>
          <m.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-6 flex flex-wrap gap-3">
            <Link href="/dashboard/request-pickup" className={cn(buttonVariants(), primaryButtonStyle, "group h-12 px-6 text-base")}>
              <PackagePlus />
              New Pickup Request
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/dashboard/requests" className="inline-flex h-12 items-center rounded-lg border border-white/25 px-6 font-medium transition-all hover:-translate-y-0.5 hover:bg-white/10">
              See My Requests
            </Link>
          </m.div>
        </div>

        {/* payment alert: only when there is money to pay */}
        {amountDue > 0 && (
          <m.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 16 }}>
            <Link href="/dashboard/payments" className="group block rounded-2xl bg-highlight p-5 text-ink transition-transform hover:-translate-y-1 lg:w-64">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <m.span animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
                  <CreditCard className="size-5" />
                </m.span>
                Payment due
              </span>
              <span className="mt-1 block font-heading text-3xl font-semibold">{formatMoney(amountDue)}</span>
              <span className="mt-2 flex items-center gap-1 text-sm font-medium">
                Pay now <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </m.div>
        )}
      </div>
    </section>
  )
}
