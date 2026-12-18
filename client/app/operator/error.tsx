"use client"

import { ErrorScreen } from "@/components/error-screen"

// The 500 page inside this dashboard (the menu stays on screen).
export default function OperatorError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorScreen compact error={error} retry={retry} home={{ label: "Back to dashboard", href: "/operator/dashboard" }} />
}
