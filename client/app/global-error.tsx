"use client"

import "./globals.css"
import { ErrorScreen } from "@/components/error-screen"
import { MotionProvider } from "@/components/motion-provider"

// The last safety net: it is used when even the main layout breaks, so it has its own html and body.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <MotionProvider>
          <ErrorScreen error={error} retry={retry} home={{ label: "Go to home page", href: "/" }} />
        </MotionProvider>
      </body>
    </html>
  )
}
