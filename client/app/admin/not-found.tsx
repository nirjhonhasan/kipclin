import { SearchX } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"

// A page or record inside this dashboard was not found (the menu stays on screen).
export default function AdminNotFound() {
  return (
    <StatusScreen
      compact
      code="404"
      icon={<SearchX />}
      title="Nothing found here"
      text="This page or record does not exist, or it is not yours to see."
      actions={[{ label: "Back to admin dashboard", href: "/admin/dashboard" }, { label: "Go to website", href: "/" }]}
    />
  )
}
