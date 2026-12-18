"use client"

import { useRef } from "react"
import { m, useMotionValue, useSpring } from "motion/react"
import { cn } from "@/lib/utils"

// Small mouse effects for the profile page. They work only with a mouse (not on touch screens).

// 1. Spotlight: a soft lime light follows the mouse inside the card.
export function Spotlight({ className, children }: { className?: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !box.current) return
    const rect = box.current.getBoundingClientRect()
    box.current.style.setProperty("--x", `${event.clientX - rect.left}px`)
    box.current.style.setProperty("--y", `${event.clientY - rect.top}px`)
  }

  return (
    <div ref={box} onPointerMove={move} className={cn("group/spot relative overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:ring-primary/60", className)}>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(163,230,53,0.16), transparent 70%)" }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

// 2. The banner: a grid of dots. Near the mouse the dots turn bright lime (like a torch),
// a soft glow follows the mouse, and things marked with <Depth> move a little as the mouse moves.
export function MouseBanner({ className, children }: { className?: string; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null)
  const glowX = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const glowY = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })

  function move(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !box.current) return
    const rect = box.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    box.current.style.setProperty("--x", `${x}px`)
    box.current.style.setProperty("--y", `${y}px`)
    // from -1 to 1, 0 is the centre (used by <Depth>)
    box.current.style.setProperty("--px", String((x / rect.width - 0.5) * 2))
    box.current.style.setProperty("--py", String((y / rect.height - 0.5) * 2))
    glowX.set(x - 160)
    glowY.set(y - 160)
  }
  function leave() {
    box.current?.style.setProperty("--px", "0")
    box.current?.style.setProperty("--py", "0")
  }

  const dots = "radial-gradient(circle, currentColor 1.5px, transparent 1.6px)"
  return (
    <section ref={box} onPointerMove={move} onPointerLeave={leave} className={cn("group/banner relative isolate overflow-hidden", className)}>
      {/* soft glow that follows the mouse */}
      <m.div aria-hidden style={{ x: glowX, y: glowY }} className="absolute top-0 left-0 -z-10 size-80 rounded-full bg-primary/25 blur-3xl" />
      {/* quiet white dots everywhere */}
      <div aria-hidden className="absolute inset-0 -z-10 text-white/15" style={{ backgroundImage: dots, backgroundSize: "26px 26px" }} />
      {/* bright lime dots, only around the mouse */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 text-primary opacity-0 transition-opacity duration-300 group-hover/banner:opacity-100"
        style={{
          backgroundImage: dots,
          backgroundSize: "26px 26px",
          WebkitMaskImage: "radial-gradient(200px circle at var(--x, 50%) var(--y, 50%), black, transparent)",
          maskImage: "radial-gradient(200px circle at var(--x, 50%) var(--y, 50%), black, transparent)",
        }}
      />
      {children}
    </section>
  )
}

// Moves a little with the mouse inside <MouseBanner>. strength = how far it moves (pixels).
// Things with a bigger strength look closer, so the banner feels deep.
export function Depth({ strength, className, children }: { strength: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={className} style={{ transform: `translate(calc(var(--px, 0) * ${-strength}px), calc(var(--py, 0) * ${-strength}px))`, transition: "transform 0.3s ease-out" }}>
      {children}
    </div>
  )
}
