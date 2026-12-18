import Link from "next/link"
import { CircleAlert, CreditCard, ReceiptText, Wallet } from "lucide-react"
import { PayButton } from "@/components/payments/pay-button"
import { Reveal } from "@/components/reveal"
import { Stagger, StaggerItem } from "@/components/stagger"
import { getCustomerRequests, getMyPayments } from "@/lib/api"
import { formatDate, formatMoney } from "@/lib/status"
import { cn } from "@/lib/utils"

export const metadata = { title: "Payments | KipClin" }

const badge: Record<string, string> = {
  PAID: "bg-green-100 text-green-800",
  PENDING: "bg-yellow-100 text-yellow-800",
  FAILED: "bg-red-100 text-red-800",
  CANCELLED: "bg-slate-100 text-slate-700",
  DUPLICATE: "bg-slate-100 text-slate-700",
}

// Payment history of the logged in customer, and the requests that wait for payment.
// Pay opens Stripe Checkout (test mode).
export default async function PaymentsPage() {
  const [payments, requests] = await Promise.all([getMyPayments(), getCustomerRequests()])
  const due = requests.filter((request) => request.status === "AWAITING_PAYMENT")
  const dueTotal = due.reduce((sum, request) => sum + (request.finalFee ?? request.estimatedFee), 0)
  const paid = (payments ?? []).filter((payment) => payment.status === "PAID")
  const paidTotal = paid.reduce((sum, payment) => sum + payment.amount, 0)

  const cards = [
    { icon: CircleAlert, label: "Amount due", value: formatMoney(dueTotal), note: due.length ? `${due.length} ${due.length === 1 ? "request waits" : "requests wait"} for payment` : "Nothing due", tone: "bg-highlight/30" },
    { icon: Wallet, label: "Total paid", value: formatMoney(paidTotal), note: `${paid.length} successful ${paid.length === 1 ? "payment" : "payments"}`, tone: "bg-primary/30" },
    { icon: ReceiptText, label: "All payments", value: String(payments?.length ?? 0), note: "Including failed and cancelled", tone: "bg-secondary" },
  ]

  return (
    <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
      <Reveal immediate>
        <h1 className="font-heading text-3xl font-semibold">Payments</h1>
        <p className="mt-1 text-muted-foreground">Your payment history and the fees you still need to pay.</p>
      </Reveal>

      <Stagger className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <StaggerItem key={card.label}>
            <div className="h-full rounded-2xl bg-card p-5 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className={cn("grid size-11 place-items-center rounded-xl text-deep", card.tone)}>
                <card.icon className="size-5" />
              </span>
              <p className="mt-4 text-sm text-muted-foreground">{card.label}</p>
              <p className="font-heading text-2xl font-semibold">{card.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{card.note}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* requests that wait for payment */}
      {due.length > 0 && (
        <Reveal className="mt-6 rounded-2xl bg-highlight/20 p-5 ring-1 ring-highlight/40">
          <h2 className="font-heading text-lg font-semibold">Waiting for your payment</h2>
          <ul className="mt-3 divide-y divide-foreground/10">
            {due.map((request) => (
              <li key={request.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <Link href={`/dashboard/requests/${request.id}`} className="font-medium text-deep hover:underline">{request.requestNumber}</Link>
                  <p className="text-sm text-muted-foreground">Final fee after collection</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-heading text-lg font-semibold">{formatMoney(request.finalFee ?? request.estimatedFee)}</span>
                  <PayButton id={request.id} amount={formatMoney(request.finalFee ?? request.estimatedFee)} />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {/* history */}
      <Reveal className="mt-6">
        <h2 className="font-heading text-xl font-semibold">Payment history</h2>
        {!payments ? (
          <p className="mt-4 text-center text-muted-foreground">We could not load your payments. Please try again in a moment.</p>
        ) : payments.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-deep/30 p-10 text-center">
            <CreditCard className="mx-auto size-10 text-deep" />
            <p className="mt-3 font-heading text-xl font-semibold">No payments yet</p>
            <p className="mt-1 text-muted-foreground">After we collect your waste, the final fee appears here.</p>
          </div>
        ) : (
          <ul className="mt-4 grid gap-3">
            {payments.map((payment) => (
              <li key={payment.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 transition-shadow hover:shadow-md">
                <div className="min-w-0">
                  <Link href={`/dashboard/requests/${payment.requestId}`} className="font-medium text-deep hover:underline">{payment.requestNumber}</Link>
                  <p className="truncate text-xs text-muted-foreground">
                    {payment.method} · {payment.transactionId}{payment.paidAt ? ` · ${formatDate(payment.paidAt)}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-heading text-lg font-semibold">{formatMoney(payment.amount)}</span>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", badge[payment.status] ?? badge.CANCELLED)}>{payment.status.charAt(0) + payment.status.slice(1).toLowerCase()}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </main>
  )
}
