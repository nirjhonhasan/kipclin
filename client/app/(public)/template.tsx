import { PageTransition } from "@/components/page-transition"

// Wraps every public page, so each page change gets the transition.
export default function PublicTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}
