import { PageTransition } from "@/components/page-transition"

export default function OperatorTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}
