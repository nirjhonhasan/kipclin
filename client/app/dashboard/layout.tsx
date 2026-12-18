import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/shell"
import { auth } from "@/lib/auth"
import { getNotifications } from "@/lib/api"
import { customerNav } from "@/lib/nav"

// Every page inside /dashboard is for logged in customers. Visitors go to Sign in.
// Operators and admins have their own dashboards (/operator and /admin), so they are sent there.
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")
  if (session.user.role === "ADMIN") redirect("/admin/dashboard")
  if (session.user.role === "OPERATOR") redirect("/operator/dashboard")

  const notifications = await getNotifications()

  return (
    <DashboardShell nav={customerNav} roleLabel="Customer" notifications={notifications}>
      {children}
    </DashboardShell>
  )
}
