import { cn } from "@/lib/utils"

// Button looks we use in many places. Add them to a button's className.

// On hover the button lifts up. On click it presses down.
const lift = "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"

// The main lime button: it glows, and a white shine sweeps across it on hover.
export const primaryButtonStyle = cn(
  lift,
  "relative overflow-hidden hover:shadow-lg hover:shadow-primary/50",
  "after:absolute after:inset-y-0 after:-left-full after:w-1/2 after:-skew-x-[20deg] after:bg-white/40",
  "after:transition-transform after:duration-700 hover:after:translate-x-[320%]"
)

// The outline button: it lifts and fills with a soft lime color.
export const outlineButtonStyle = cn(lift, "border-deep text-deep hover:bg-secondary hover:shadow-md")
