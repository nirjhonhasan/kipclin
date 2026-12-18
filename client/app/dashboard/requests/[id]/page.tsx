import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, CalendarClock, MapPin, StickyNote } from "lucide-react"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { PayButton } from "@/components/payments/pay-button"
import { CancelRequest } from "@/components/requests/cancel-request"
import { RecyclingSummary } from "@/components/requests/recycling-summary"
import { RequestTimeline } from "@/components/requests/request-timeline"
import { Reveal } from "@/components/reveal"
import { getMyRequest } from "@/lib/api"
import { formatDate, formatDateTime, formatMoney } from "@/lib/status"

export const metadata = { title: "Request Details | KipClin" }

const card = "rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6"

// One request: status timeline, waste and fees, pickup details and the recycling result (CUS-04).
export default async function RequestDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const request = await getMyRequest(id)
  if (!request) notFound() // missing, or it belongs to another user

  const total = request.finalFee ?? request.estimatedFee

  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6">
      <Link href="/dashboard/requests" className="inline-flex h-11 items-center gap-2 font-medium text-deep hover:underline">
        <ArrowLeft className="size-4" /> My requests
      </Link>

      <Reveal immediate className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl font-semibold">{request.requestNumber}</h1>
          <p className="mt-1 text-muted-foreground">Sent on {formatDateTime(request.createdAt)}</p>
        </div>
        <StatusBadge status={request.status} />
      </Reveal>

      {request.rejectionReason && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
          <strong>This request was rejected.</strong> Reason: {request.rejectionReason}
        </p>
      )}

      {request.status === "AWAITING_PAYMENT" && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-highlight/20 p-5 ring-1 ring-highlight/40">
          <div>
            <p className="font-heading text-lg font-semibold">Your waste was collected. Please pay the final fee.</p>
            <p className="text-sm text-muted-foreground">You pay safely by card with Stripe.</p>
          </div>
          <PayButton id={request.id} amount={formatMoney(total)} />
        </div>
      )}

      <CancelRequest id={request.id} status={request.status} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Reveal immediate delay={0.1} className={`${card} lg:col-span-2`}>
          <h2 className="mb-5 font-heading text-lg font-semibold">Status timeline</h2>
          <RequestTimeline history={request.history ?? []} status={request.status} />
        </Reveal>

        <div className="space-y-6 lg:col-span-3">
          <Reveal immediate delay={0.2} className={card}>
            <h2 className="mb-4 font-heading text-lg font-semibold">Waste and fee</h2>
            <ul className="divide-y">
              {request.items.map((item) => {
                const weight = item.actualWeight ?? item.estimatedWeight
                return (
                  <li key={item.categoryName} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-medium">{item.categoryName}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.actualWeight !== undefined ? `${item.actualWeight} kg collected (estimated ${item.estimatedWeight} kg)` : `${item.estimatedWeight} kg estimated`}
                        {item.description && ` · ${item.description}`}
                      </p>
                    </div>
                    {item.unitPrice !== undefined && <span className="font-medium">{formatMoney(weight * item.unitPrice)}</span>}
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 flex items-center justify-between rounded-xl bg-ink p-4 text-white">
              <span>{request.finalFee ? "Final fee" : "Estimated fee"}</span>
              <span className="font-heading text-2xl font-semibold text-primary">{formatMoney(total)}</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Payment status: <strong className="text-foreground">{request.paymentStatus}</strong></p>
          </Reveal>

          <Reveal immediate delay={0.3} className={card}>
            <h2 className="mb-4 font-heading text-lg font-semibold">Pickup details</h2>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-3"><CalendarClock className="mt-0.5 size-4 shrink-0 text-deep" />
                <span>{request.scheduledDate ? `${formatDate(request.scheduledDate)} · ${request.scheduledSlot}` : `${formatDate(request.preferredDate)} · ${request.preferredSlot} (preferred, waiting to be confirmed)`}</span></p>
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-deep" /><span>{request.address}</span></p>
              {request.instructions && <p className="flex items-start gap-3"><StickyNote className="mt-0.5 size-4 shrink-0 text-deep" /><span>{request.instructions}</span></p>}
              {request.collectionDate && <p className="text-muted-foreground">Collected on {formatDateTime(request.collectionDate)}{request.collectionNotes && ` · ${request.collectionNotes}`}</p>}
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal immediate delay={0.4} className={card}>
        <h2 className="mb-4 font-heading text-lg font-semibold">Recycling summary</h2>
        <RecyclingSummary items={request.items} />
      </Reveal>
    </main>
  )
}
