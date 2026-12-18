"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import { SavedMessage } from "@/components/profile/saved-message"
import { Stagger } from "@/components/stagger"
import type { Operator } from "@/lib/api"

type Errors = { name?: string; phone?: string; form?: string }

// The admin can fix the name and the phone of an operator. The email stays the same.
export function OperatorEdit({ operator }: { operator: Operator }) {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [saved, setSaved] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as { name: string; phone: string }

    const found: Errors = {}
    if (!data.name.trim()) found.name = "Enter the full name."
    if (!/^01[3-9]\d{8}$/.test(data.phone.trim())) found.phone = "Enter an 11 digit mobile number, like 01712345678."
    setErrors(found)
    setSaved("")
    if (Object.keys(found).length > 0) return

    setLoading(true)
    const response = await fetch(`/api/admin/operators/${operator.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
    const result = await response.json().catch(() => null)
    setLoading(false)
    if (!result?.success) return setErrors({ form: result?.message ?? "We could not save. Please try again." })
    setSaved("The details are saved.")
    router.refresh()
  }

  return (
    <Stagger>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField name="name" label="Full name" defaultValue={operator.name} error={errors.name} />
          <FormField name="phone" label="Phone" type="tel" defaultValue={operator.phone} error={errors.phone} />
        </div>
        <FormField name="email" label="Email" type="email" defaultValue={operator.email} disabled hint="The email cannot be changed." />
        <FormError message={errors.form} />
        <SavedMessage message={saved} />
        <div className="sm:w-48"><SubmitButton loading={loading} loadingText="Saving...">Save changes</SubmitButton></div>
      </form>
    </Stagger>
  )
}
