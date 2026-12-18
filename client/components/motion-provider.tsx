"use client"

import { LazyMotion, MotionConfig } from "motion/react"

// Loads the Motion library once for the whole site.
// reducedMotion="user" turns movement off for people who ask their system for less motion.
const loadFeatures = () => import("@/lib/motion-features").then((module) => module.default)

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
