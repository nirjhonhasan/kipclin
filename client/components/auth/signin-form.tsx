"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { GoogleButton } from "@/components/auth/google-button"
import { SubmitButton } from "@/components/auth/submit-button"
import { Stagger, StaggerItem } from "@/components/stagger"
import { signIn } from "@/lib/auth-client"
import { dashboardPath } from "@/lib/nav"

type Errors = { email?: string; password?: string; form?: string }

export function SignInForm() {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // 1. read the form: { email: "...", password: "..." }
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as { email: string; password: string }

    // 2. check the fields
    const newErrors: Errors = {}
    if (!data.email.trim()) newErrors.email = "Enter your email address."
    if (!data.password) newErrors.password = "Enter your password."
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // 3. ask Better Auth to log in
    setLoading(true)
    const { data: result, error } = await signIn.email({ email: data.email.trim(), password: data.password })
    setLoading(false)

    if (error) {
      setErrors({ form: "Wrong email or password. Check them and try again." })
      return
    }

    // 4. go to the dashboard of this user's role
    router.push(dashboardPath(result.user.role))
    router.refresh()
  }

  return (
    // Stagger: the heading, the fields and the buttons appear one after another
    <Stagger className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <StaggerItem>
        <h1 className="font-heading text-2xl font-semibold">Welcome back</h1>
        <p className="mt-1 text-muted-foreground">Login to manage your pickups.</p>
      </StaggerItem>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <FormField name="email" label="Email" type="email" error={errors.email} autoComplete="email" placeholder="you@example.com" />
        <FormField name="password" label="Password" type="password" error={errors.password} autoComplete="current-password" />
        <FormError message={errors.form} />
        <StaggerItem>
          <SubmitButton loading={loading} loadingText="Logging in...">
            Login
          </SubmitButton>
        </StaggerItem>
      </form>

      <StaggerItem className="my-5 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </StaggerItem>

      <StaggerItem>
        <GoogleButton />
      </StaggerItem>

      <StaggerItem>
        <p className="mt-6 text-center text-muted-foreground">
          New to KipClin?{" "}
          <Link href="/signup" className="font-medium text-deep underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </StaggerItem>
    </Stagger>
  )
}
