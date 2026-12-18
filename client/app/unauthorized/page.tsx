import { LockKeyhole } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"

export const metadata = { title: "Please log in | KipClin" }

// 401: the visitor is not logged in and tried to open a private page.
export default function UnauthorizedPage() {
  return (
    <StatusScreen
      code="401"
      icon={<LockKeyhole />}
      title="Please log in first"
      text="This page is only for logged in users. Log in, or create a free account to continue."
      actions={[{ label: "Log in", href: "/signin" }, { label: "Create account", href: "/signup" }, { label: "Go to home page", href: "/" }]}
    />
  )
}
