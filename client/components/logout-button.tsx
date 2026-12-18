"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { signOut } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

// Logs the user out, then goes to the home page.
export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter()

  async function handleLogout() {
    await signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className={cn(
        "group flex h-11 w-full items-center gap-2 rounded-lg px-4 font-medium text-destructive transition-colors hover:bg-destructive/10",
        className
      )}
    >
      <LogOut className="size-4 transition-transform group-hover:translate-x-1" />
      Logout
    </button>
  )
}
