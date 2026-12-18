import Link from "next/link"
import { CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { primaryButtonStyle } from "@/lib/styles"

// Pay Now: opens our own checkout page. The amount is never sent from the browser.
export function PayButton({ id, amount }: { id: number; amount: string }) {
  return (
    <Button render={<Link href={`/dashboard/payments/checkout/${id}`} prefetch={false} />} nativeButton={false} className={`h-11 px-6 text-base ${primaryButtonStyle}`}>
      <CreditCard /> Pay {amount}
    </Button>
  )
}
