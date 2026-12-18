import { statusInfo } from "@/lib/status"
import { cn } from "@/lib/utils"

// A small colored label for a request status, for example "Scheduled".
export function StatusBadge({ status }: { status: string }) {
  const info = statusInfo[status] ?? { label: status, badge: "bg-secondary text-deep" }
  return <span className={cn("inline-block rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap", info.badge)}>{info.label}</span>
}
