"use client"

import { m } from "motion/react"

// Used by the template.tsx files. A template starts again on every page change,
// so the animation below plays each time you go to another page:
// 1. a lime line sweeps across the top of the screen
// 2. the new page fades in and slides up a little
export function PageTransition({ withFade = true, children }: { withFade?: boolean; children: React.ReactNode }) {
  return (
    <>
      <m.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-primary"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: [1, 1, 0] }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      {withFade ? (
        <m.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>
          {children}
        </m.div>
      ) : (
        children
      )}
    </>
  )
}
