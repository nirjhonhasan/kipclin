import { LoaderCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

// The main form button. While it works it shows a spinning circle.
export function SubmitButton({ loading, loadingText, children }: { loading: boolean; loadingText: string; children: React.ReactNode }) {
  return (
    <Button type="submit" disabled={loading} className="h-11 w-full text-base">
      {loading && <LoaderCircle className="animate-spin" />}
      {loading ? loadingText : children}
    </Button>
  )
}
