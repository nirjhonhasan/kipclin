"use client"

import { useState } from "react"
import { UserRound } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import type { ProfileUser } from "@/components/profile/profile-view"
import { Spotlight } from "@/components/profile/mouse-effects"
import { SavedMessage } from "@/components/profile/saved-message"
import { Stagger, StaggerItem } from "@/components/stagger"
import { authClient } from "@/lib/auth-client"

type Errors = { name?: string; phone?: string; form?: string }

// Change the name and the phone number. The email can not be changed.
export function ProfileForm({ user }: { user: ProfileUser }) {
  const [errors, setErrors] = useState<Errors>({})
  const [saved, setSaved] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as { name: string; phone: string }

    const newErrors: Errors = {}
    if (!data.name.trim()) newErrors.name = "Enter your full name."
    if (!/^01[3-9]\d{8}$/.test(data.phone.trim())) newErrors.phone = "Enter an 11 digit mobile number, like 01712345678."
    setErrors(newErrors)
    setSaved("")
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    const { error } = await authClient.updateUser({ name: data.name.trim(), phone: data.phone.trim() })
    setLoading(false)

    if (error) return setErrors({ form: "We could not save your details. Please try again." })
    setSaved("Your details are saved.")
  }

  return (
    <Spotlight className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-foreground/10 sm:p-8">
    <Stagger>
      <StaggerItem className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
          <UserRound className="size-5" />
        </span>
        <div>
          <h2 className="font-heading text-xl font-semibold">Personal details</h2>
          <p className="text-sm text-muted-foreground">This is how we know you at pickup.</p>
        </div>
      </StaggerItem>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField name="name" label="Full name" defaultValue={user.name} error={errors.name} autoComplete="name" />
          <FormField name="phone" label="Phone" type="tel" defaultValue={user.phone} error={errors.phone} autoComplete="tel" placeholder="01712345678" />
        </div>
        <FormField name="email" label="Email" type="email" defaultValue={user.email} disabled hint="Your email cannot be changed." />
        <FormError message={errors.form} />
        <SavedMessage message={saved} />
        <StaggerItem>
          <div className="sm:w-48">
            <SubmitButton loading={loading} loadingText="Saving...">
              Save changes
            </SubmitButton>
          </div>
        </StaggerItem>
      </form>
    </Stagger>
    </Spotlight>
  )
}
