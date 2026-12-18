import { CircleCheck, Clock, TriangleAlert } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"
import { verifyPayment } from "@/lib/api"
import { formatMoney } from "@/lib/status"

export const metadata = { title: "Payment result | KipClin" }

// Stripe sends the customer here. We never trust the address: Express asks Stripe what really happened.
export default async function PaymentResultPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams
  const result = session_id ? await verifyPayment(session_id) : { payment: null, message: "This page needs a payment." }
  const payment = result.payment

  if (payment?.status === "PAID" || payment?.status === "DUPLICATE") {
    return (
      <StatusScreen
        compact
        code="Paid"
        icon={<CircleCheck />}
        title="Payment received. Thank you!"
        text={`We received ${formatMoney(payment.amount)} for ${payment.requestNumber}. The operator will now send your waste to recycling.`}
        note={`Transaction: ${payment.transactionId.slice(-12)}`}
        actions={[{ label: "View my request", href: `/dashboard/requests/${payment.requestId}` }, { label: "All payments", href: "/dashboard/payments" }]}
      />
    )
  }

  const waiting = payment?.status === "PENDING"
  return (
    <StatusScreen
      compact
      code={waiting ? "Wait" : "Oops"}
      icon={waiting ? <Clock /> : <TriangleAlert />}
      title={waiting ? "We are still checking your payment" : "We could not confirm this payment"}
      text={waiting ? "Stripe has not told us that the money arrived yet. Please refresh this page in a moment." : (result.message ?? "The payment was not completed. You were not charged.")}
      actions={[{ label: "Go to payments", href: "/dashboard/payments" }, { label: "My requests", href: "/dashboard/requests" }]}
    />
  )
}
