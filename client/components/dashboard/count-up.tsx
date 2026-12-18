"use client"

import { useEffect, useState } from "react"
import { animate } from "motion/react"

// A number that counts up from 0 when the page opens.
export function CountUp({ value, decimals = 0, prefix = "", suffix = "" }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const controls = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: setShown })
    return () => controls.stop()
  }, [value])

  const text = shown.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span>
      {prefix}
      {text}
      {suffix}
    </span>
  )
}
