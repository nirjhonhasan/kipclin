import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/shell"
import { getNotifications } from "@/lib/api"
import { auth } from "@/lib/auth"
import { adminNav } from "@/lib/nav"

// Every page inside /admin is for logged in admins only. Visitors see the 401 page, other roles see the 403 page.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/unauthorized")
  if (session.user.role !== "ADMIN") redirect("/access-denied")

  const notifications = await getNotifications()

  return (
    <DashboardShell nav={adminNav} roleLabel="Admin" notifications={notifications}>
      {children}
    </DashboardShell>
  )
}
