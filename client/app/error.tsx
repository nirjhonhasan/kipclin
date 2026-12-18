"use client"

import { ErrorScreen } from "@/components/error-screen"

// The 500 page for the public website.
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorScreen error={error} retry={retry} home={{ label: "Go to home page", href: "/" }} />
}
