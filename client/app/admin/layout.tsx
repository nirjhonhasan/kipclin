import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/shell"
import { auth } from "@/lib/auth"
import { adminNav } from "@/lib/nav"

// Every page inside /admin is for logged in admins only.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")
  if (session.user.role === "OPERATOR") redirect("/operator/dashboard")
  if (session.user.role !== "ADMIN") redirect("/dashboard")

  // Notifications of the admin are not built yet, so the bell is empty
  return (
    <DashboardShell nav={adminNav} roleLabel="Admin" notifications={[]}>
      {children}
    </DashboardShell>
  )
}
