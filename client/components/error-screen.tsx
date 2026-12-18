"use client"

import { useEffect } from "react"
import { TriangleAlert } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"

// The 500 page. Next.js gives it the error and a retry function (see error.tsx files).
// The real error is only written to the console. The visitor sees a friendly message and a short code.
export function ErrorScreen({ error, retry, home, compact = false }: { error: unknown; retry: () => void; home: { label: string; href: string }; compact?: boolean }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  const digest = error instanceof Error && "digest" in error ? String((error as Error & { digest?: string }).digest) : undefined

  return (
    <StatusScreen
      code="500"
      icon={<TriangleAlert />}
      title="Something went wrong"
      text="We had a problem on our side. Please try again. If it keeps happening, come back in a few minutes."
      note={digest ? `Error code: ${digest}` : undefined}
      actions={[home]}
      retry={retry}
      compact={compact}
    />
  )
}
