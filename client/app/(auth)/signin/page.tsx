import type { Metadata } from "next"
import { SignInForm } from "@/components/auth/signin-form"

export const metadata: Metadata = { title: "Sign in | KipClin" }

export default function SignInPage() {
  return <SignInForm />
}
