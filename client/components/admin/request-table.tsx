import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StatusBadge } from "@/components/dashboard/status-badge"
import type { PickupRequest } from "@/lib/api"
import { formatDate, formatMoney } from "@/lib/status"

const payment: Record<string, string> = {
  PAID: "bg-lime-100 text-lime-800",
  UNPAID: "bg-slate-100 text-slate-700",
  PENDING: "bg-yellow-100 text-yellow-800",
  FAILED: "bg-red-100 text-red-800",
}

// All requests in a table: number, customer, status, payment, operator, fee and date.
export function RequestTable({ requests, basePath = "/admin/requests", hideOperator = false }: { requests: PickupRequest[]; basePath?: string; hideOperator?: boolean }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl bg-card ring-1 ring-foreground/10">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead className="border-b bg-secondary/60 text-muted-foreground">
          <tr>
            {["Request", "Customer", "Status", "Payment", "Operator", "Fee", ""].filter((head) => !(hideOperator && head === "Operator")).map((head) => (
              <th key={head} className="px-4 py-3 font-medium">{head}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {requests.map((request) => (
            <tr key={request.id} className="transition-colors hover:bg-secondary/40">
              <td className="px-4 py-3">
                <p className="font-medium">{request.requestNumber}</p>
                <p className="text-xs text-muted-foreground">{formatDate(request.createdAt)}</p>
              </td>
              <td className="px-4 py-3">{request.customerName}</td>
              <td className="px-4 py-3"><StatusBadge status={request.status} /></td>
              <td className="px-4 py-3">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${payment[request.paymentStatus] ?? payment.UNPAID}`}>{request.paymentStatus}</span>
              </td>
              {!hideOperator && <td className="px-4 py-3">{request.operatorName ?? <span className="text-muted-foreground">Not assigned</span>}</td>}
              <td className="px-4 py-3 font-medium">{formatMoney(request.finalFee ?? request.estimatedFee)}</td>
              <td className="px-4 py-3 text-right">
                <Link href={`${basePath}/${request.id}`} className="group inline-flex h-11 items-center gap-1 font-medium text-deep">
                  Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
