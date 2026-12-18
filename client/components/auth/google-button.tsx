"use client"

import { useState } from "react"
import { LoaderCircle } from "lucide-react"
import { signIn } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"

// "Continue with Google". Better Auth sends the user to Google, then back to the dashboard.
export function GoogleButton() {
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    await signIn.social({ provider: "google", callbackURL: "/dashboard" })
    setLoading(false)
  }

  return (
    <Button type="button" variant="outline" onClick={handleClick} disabled={loading} className="h-11 w-full text-base">
      {loading ? <LoaderCircle className="animate-spin" /> : <span className="font-bold text-deep">G</span>}
      {loading ? "Opening Google..." : "Continue with Google"}
    </Button>
  )
}
