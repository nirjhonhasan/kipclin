import { cn } from "@/lib/utils"

// Keeps the content in the middle of the screen, with space on the left and right.
// Use it on every section, so all pages line up with the navbar.
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>
}
