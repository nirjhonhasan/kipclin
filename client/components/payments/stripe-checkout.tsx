"use client"

import { useState } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"

// The public key is safe in the browser: it can only show the card form.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "")

// Stripe's card form, shown inside our own page. After paying, Stripe sends the customer to the result page.
export function StripeCheckout({ clientSecret }: { clientSecret: string }) {
  const [options] = useState({ clientSecret })
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl bg-white ring-1 ring-foreground/10 [&_iframe]:!w-full">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
