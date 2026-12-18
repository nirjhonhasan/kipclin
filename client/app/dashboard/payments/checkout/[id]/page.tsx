import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react"
import { StripeCheckout } from "@/components/payments/stripe-checkout"
import { Reveal } from "@/components/reveal"
import { createCheckout, getMyRequest } from "@/lib/api"
import { formatMoney } from "@/lib/status"

export const metadata = { title: "Pay for your pickup | KipClin" }

// Our own payment page: the request summary on the left, Stripe's card form on the right.
// The session is made here on the server, and Express uses the fee saved in the database.
export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const request = await getMyRequest(id)
  if (!request) notFound()
  if (request.paymentStatus === "PAID") redirect(`/dashboard/requests/${request.id}`)

  const checkout = request.status === "AWAITING_PAYMENT" ? await createCheckout(id) : { message: "This request is not waiting for payment." }
  if (checkout.paid) redirect(`/dashboard/requests/${request.id}`)

  const total = request.finalFee ?? request.estimatedFee

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">
      <Link href={`/dashboard/requests/${request.id}`} className="inline-flex h-11 items-center gap-2 font-medium text-deep hover:underline">
        <ArrowLeft className="size-4" /> Back to {request.requestNumber}
      </Link>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
        {/* summary */}
        <Reveal immediate className="rounded-3xl bg-ink p-6 text-white lg:col-span-2 lg:sticky lg:top-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-primary ring-1 ring-white/15">
            <LockKeyhole className="size-4" /> Secure payment
          </p>
          <h1 className="mt-4 font-heading text-2xl font-semibold">Pay for your pickup</h1>
          <p className="mt-1 text-sm text-white/60">{request.requestNumber}</p>

          <ul className="mt-6 divide-y divide-white/10 text-sm">
            {request.items.map((item) => (
              <li key={item.categoryId} className="flex items-center justify-between gap-3 py-3">
                <span>
                  {item.categoryName}
                  <span className="block text-xs text-white/50">{item.actualWeight ?? item.estimatedWeight} kg × {formatMoney(item.unitPrice ?? 0)}</span>
                </span>
                <span>{formatMoney((item.actualWeight ?? item.estimatedWeight) * (item.unitPrice ?? 0))}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 flex items-end justify-between border-t border-white/20 pt-4">
            <span className="text-white/70">Total to pay</span>
            <span className="font-heading text-3xl font-semibold text-primary">{formatMoney(total)}</span>
          </p>
          <p className="mt-5 flex items-start gap-2 text-xs text-white/50">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
            Your card details go straight to Stripe. We never see or save them.
          </p>
        </Reveal>

        {/* card form */}
        <Reveal immediate delay={0.1} className="min-w-0 lg:col-span-3">
          {checkout.clientSecret ? (
            <StripeCheckout clientSecret={checkout.clientSecret} />
          ) : (
            <div className="rounded-2xl bg-card p-8 text-center ring-1 ring-foreground/10">
              <p className="font-heading text-xl font-semibold">We cannot start the payment</p>
              <p className="mt-2 text-muted-foreground">{checkout.message ?? "Please try again in a moment."}</p>
              <Link href={`/dashboard/requests/${request.id}`} className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground">
                Back to my request
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </main>
  )
}
