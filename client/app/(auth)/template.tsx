import { PageTransition } from "@/components/page-transition"

// The login and register cards already animate themselves, so here we only add the lime line.
export default function AuthTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition withFade={false}>{children}</PageTransition>
}
