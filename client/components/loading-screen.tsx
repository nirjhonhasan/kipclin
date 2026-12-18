"use client"

import { m } from "motion/react"
import { Recycle } from "lucide-react"
import { cn } from "@/lib/utils"

// The loading screen: a lime ring with a turning recycle icon, three bouncing dots,
// and (for dashboard pages) grey boxes that shimmer where the cards will be.
export function LoadingScreen({ cards = false, className }: { cards?: boolean; className?: string }) {
  return (
    <div role="status" aria-label="Loading" className={cn("mx-auto flex w-full max-w-6xl flex-col items-center p-4 sm:p-6", className)}>
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
        <div className="relative grid size-20 place-items-center">
          {/* the ring turns around the icon */}
          <m.span aria-hidden className="absolute inset-0 rounded-full border-4 border-secondary border-t-primary" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
          <m.span animate={{ rotate: -360, scale: [1, 1.1, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="text-deep">
            <Recycle className="size-8" />
          </m.span>
        </div>
        <p className="flex items-center gap-1 font-medium text-deep">
          Loading
          {[0, 1, 2].map((dot) => (
            <m.span key={dot} aria-hidden className="size-1.5 rounded-full bg-primary" animate={{ y: [0, -6, 0] }} transition={{ duration: 0.7, repeat: Infinity, delay: dot * 0.15 }} />
          ))}
        </p>
      </div>

      {cards && (
        <div aria-hidden className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((card) => (
            <m.div key={card} className="h-28 rounded-2xl bg-secondary" animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 1.4, repeat: Infinity, delay: card * 0.15 }} />
          ))}
        </div>
      )}
    </div>
  )
}
