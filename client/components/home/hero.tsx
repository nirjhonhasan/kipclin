"use client"

import Link from "next/link"
import { m } from "motion/react"
import { ArrowRight, ListChecks, Recycle, Truck, Wallet } from "lucide-react"
import { Container } from "@/components/container"
import { HeroIllustration } from "@/components/home/hero-illustration"
import { Stagger, StaggerItem } from "@/components/stagger"
import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { dashboardPath } from "@/lib/nav"
import { outlineButtonStyle, primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

// The big heading, split into words so each word can slide up one after another.
// "simple" gets a lime line that draws itself under it.
const words = [
  { text: "Waste" },
  { text: "pickup" },
  { text: "made" },
  { text: "simple.", underline: true, lineBreak: true },
  { text: "Recycling" },
  { text: "made" },
  { text: "real." },
]

const headingVariants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }
const wordVariants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}

const perks = [
  { icon: Truck, text: "Pickup at your door" },
  { icon: Wallet, text: "Pay after collection" },
  { icon: ListChecks, text: "Track every step" },
]

export function Hero() {
  const { data: session } = useSession()
  const user = session?.user

  // Request Waste Pickup: visitors go to Login, customers go to the request page
  const requestHref = !user ? "/signin" : user.role === "CUSTOMER" ? "/dashboard/request-pickup" : dashboardPath(user.role)

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.0625rem)] items-center overflow-hidden">
      {/* two soft blobs that drift slowly in the background */}
      <m.div
        aria-hidden
        className="absolute -top-24 -left-24 -z-10 size-96 rounded-full bg-primary/25 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        aria-hidden
        className="absolute -right-24 bottom-0 -z-10 size-96 rounded-full bg-highlight/20 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-2 lg:gap-12">
        {/* Text side: everything appears one after another */}
        <Stagger>
          <StaggerItem>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-deep">
              <Recycle className="size-4" />
              Smart Waste Collection &amp; Recycling
            </span>
          </StaggerItem>

          <m.h1 variants={headingVariants} className="mt-5 font-heading text-4xl leading-tight font-semibold sm:text-5xl">
            {words.map((word, index) => (
              <span key={index}>
                <span className="relative isolate inline-block overflow-hidden pb-2 align-bottom">
                  <m.span variants={wordVariants} className="inline-block">
                    {word.text}
                  </m.span>
                  {word.underline && (
                    <svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden className="absolute bottom-1 left-0 -z-10 h-3 w-full">
                      <m.path
                        d="M2 8C30 2 70 2 118 7"
                        fill="none"
                        stroke="#A3E635"
                        strokeWidth="7"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, delay: 1.1, ease: "easeOut" }}
                      />
                    </svg>
                  )}
                </span>{" "}
                {word.lineBreak && <br />}
              </span>
            ))}
          </m.h1>

          <StaggerItem>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Request a pickup from your home or office. We collect, sort and recycle your waste, and you pay online after collection.
            </p>
          </StaggerItem>

          <StaggerItem className="mt-8 flex flex-wrap gap-3">
            <Link
              href={requestHref}
              className={cn(buttonVariants(), primaryButtonStyle, "group h-12 px-6 text-base")}
            >
              Request Waste Pickup
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className={cn(buttonVariants({ variant: "outline" }), outlineButtonStyle, "h-12 px-6 text-base")}
            >
              Explore Services
            </Link>
          </StaggerItem>

          <StaggerItem>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
              {perks.map((perk) => (
                <li key={perk.text} className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-secondary text-deep">
                    <perk.icon className="size-4" />
                  </span>
                  {perk.text}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        {/* Picture side: it grows in with a small spring */}
        <m.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.3 }}
        >
          <HeroIllustration />
        </m.div>
      </Container>
    </section>
  )
}
