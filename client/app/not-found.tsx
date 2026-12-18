import { SearchX } from "lucide-react"
import { StatusScreen } from "@/components/status-screen"

// The 404 page for every address that does not exist.
export default function NotFound() {
  return (
    <StatusScreen
      code="404"
      icon={<SearchX />}
      title="Page not found"
      text="We could not find this page. It may have moved, or the address may be wrong."
      actions={[{ label: "Go to home page", href: "/" }, { label: "See categories", href: "/waste-categories" }]}
    />
  )
}
