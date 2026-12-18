import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/shell"
import { auth } from "@/lib/auth"
import { getNotifications } from "@/lib/api"
import { customerNav } from "@/lib/nav"

// Every page inside /dashboard is for logged in customers.
// Visitors see the 401 page, and operators and admins (who have their own dashboards) see the 403 page.
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/unauthorized")
  if (session.user.role !== "CUSTOMER") redirect("/access-denied")

  const notifications = await getNotifications()

  return (
    <DashboardShell nav={customerNav} roleLabel="Customer" notifications={notifications}>
      {children}
    </DashboardShell>
  )
}
