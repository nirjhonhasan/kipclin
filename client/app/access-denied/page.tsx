import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { ShieldBan } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"
import { auth } from "@/lib/auth"
import { dashboardPath } from "@/lib/nav"

export const metadata = { title: "Access denied | KipClin" }

// 403: the user is logged in, but this page belongs to another role.
export default async function AccessDeniedPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/unauthorized")

  return (
    <StatusScreen
      code="403"
      icon={<ShieldBan />}
      title="Access denied"
      text="Your account does not have permission to open this page. Each role has its own area."
      actions={[{ label: "Go to my dashboard", href: dashboardPath(session.user.role) }, { label: "Go to home page", href: "/" }]}
    />
  )
}
