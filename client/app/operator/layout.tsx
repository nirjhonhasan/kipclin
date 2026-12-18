import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/shell"
import { auth } from "@/lib/auth"
import { operatorNav } from "@/lib/nav"

// Every page inside /operator is for logged in operators only.
export default async function OperatorLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")
  if (session.user.role === "ADMIN") redirect("/admin/dashboard")
  if (session.user.role !== "OPERATOR") redirect("/dashboard")

  // Notifications of the operator are not built yet, so the bell is empty
  return (
    <DashboardShell nav={operatorNav} roleLabel="Operator" notifications={[]}>
      {children}
    </DashboardShell>
  )
}
