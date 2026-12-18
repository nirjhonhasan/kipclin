import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Footer } from "@/components/footer/footer"
import { Navbar } from "@/components/navbar"
import { auth } from "@/lib/auth"

// Every page inside /dashboard needs a login. Visitors go to Sign in.
// (The dashboard sidebar will be added here later.)
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
