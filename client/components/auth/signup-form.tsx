"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { GoogleButton } from "@/components/auth/google-button"
import { SubmitButton } from "@/components/auth/submit-button"
import { Stagger, StaggerItem } from "@/components/stagger"
import { signUp } from "@/lib/auth-client"

type Errors = { name?: string; email?: string; phone?: string; password?: string; form?: string }

export function SignUpForm() {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // 1. read the form: { name: "...", email: "...", phone: "...", password: "..." }
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as {
      name: string
      email: string
      phone: string
      password: string
    }

    // 2. check every field and say what to fix
    const newErrors: Errors = {}
    if (!data.name.trim()) newErrors.name = "Enter your full name."
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) newErrors.email = "Enter a valid email, like you@example.com."
    if (!/^01[3-9]\d{8}$/.test(data.phone.trim())) newErrors.phone = "Enter an 11 digit mobile number, like 01712345678."
    if (data.password.length < 8) newErrors.password = "Use at least 8 characters."
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // 3. ask Better Auth to create the account (the role is always CUSTOMER)
    setLoading(true)
    const { error } = await signUp.email({
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      password: data.password,
    })
    setLoading(false)

    if (error) {
      const exists = error.message?.toLowerCase().includes("exist")
      setErrors({
        form: exists ? "This email already has an account. Try logging in instead." : "We could not create your account. Please try again.",
      })
      return
    }

    // 4. the new customer is logged in, so go to the dashboard
    router.push("/dashboard")
    router.refresh()
  }

  return (
    <Stagger className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <StaggerItem>
        <h1 className="font-heading text-2xl font-semibold">Create your account</h1>
        <p className="mt-1 text-muted-foreground">It takes one minute. Then you can request a pickup.</p>
      </StaggerItem>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <FormField name="name" label="Full name" error={errors.name} autoComplete="name" />
        <FormField name="email" label="Email" type="email" error={errors.email} autoComplete="email" placeholder="you@example.com" />
        <FormField name="phone" label="Phone" type="tel" error={errors.phone} autoComplete="tel" placeholder="01712345678" />
        <FormField name="password" label="Password" type="password" error={errors.password} autoComplete="new-password" />
        <FormError message={errors.form} />
        <StaggerItem>
          <SubmitButton loading={loading} loadingText="Creating account...">
            Register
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
          Already have an account?{" "}
          <Link href="/signin" className="font-medium text-deep underline-offset-4 hover:underline">
            Login
          </Link>
        </p>
      </StaggerItem>
    </Stagger>
  )
}
