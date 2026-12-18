import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/shell"
import { getNotifications } from "@/lib/api"
import { auth } from "@/lib/auth"
import { operatorNav } from "@/lib/nav"

// Every page inside /operator is for logged in operators only. Visitors see the 401 page, other roles see the 403 page.
export default async function OperatorLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/unauthorized")
  if (session.user.role !== "OPERATOR") redirect("/access-denied")

  const notifications = await getNotifications()

  return (
    <DashboardShell nav={operatorNav} roleLabel="Operator" notifications={notifications}>
      {children}
    </DashboardShell>
  )
}
