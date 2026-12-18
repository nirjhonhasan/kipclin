import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { ProfileView } from "@/components/profile/profile-view"
import { auth } from "@/lib/auth"

export const metadata = { title: "My Profile | KipClin" }

// The operator profile is the same page as the customer profile (photo, name, phone, password).
export default async function OperatorProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")

  const { name, email, image, phone, role, createdAt } = session.user
  return <ProfileView initialUser={{ name, email, image: image ?? null, phone: phone ?? "", role: role ?? "OPERATOR", createdAt: new Date(createdAt).toISOString() }} />
}
