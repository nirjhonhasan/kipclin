"use client"

import { useState } from "react"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import { Stagger } from "@/components/stagger"
import { Button } from "@/components/ui/button"
import { adminCall } from "@/lib/actions"
import type { Center } from "@/lib/api"

type Errors = { name?: string; address?: string; contactNumber?: string; form?: string }

// Add a new recycling center, or change an old one.
export function CenterForm({ center, onDone }: { center: Center | null; onDone: (message: string) => void }) {
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>

    const found: Errors = {}
    if (!data.name.trim()) found.name = "Enter the center name."
    if (!data.address.trim()) found.address = "Enter the address."
    if (data.contactNumber.trim() && !/^01[3-9]\d{8}$/.test(data.contactNumber.trim())) found.contactNumber = "Enter an 11 digit mobile number, like 01712345678."
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    const body = { name: data.name.trim(), address: data.address.trim(), contactNumber: data.contactNumber.trim() }
    const result = await adminCall(center ? `recycling-centers/${center.id}` : "recycling-centers", center ? "PATCH" : "POST", body)
    setLoading(false)
    if (!result.success) return setErrors({ form: result.message })
    onDone(center ? "The center is saved." : "The center is added.")
  }

  return (
    <div className="mt-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
      <h2 className="mb-4 font-heading text-xl font-semibold">{center ? `Edit ${center.name}` : "Add a recycling center"}</h2>
      <Stagger>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <FormField name="name" label="Center name" defaultValue={center?.name} error={errors.name} />
          <FormField name="address" label="Address" defaultValue={center?.address} error={errors.address} />
          <FormField name="contactNumber" label="Contact number (optional)" type="tel" defaultValue={center?.contactNumber} error={errors.contactNumber} placeholder="01712345678" />
          <FormError message={errors.form} />
          <div className="flex gap-3">
            <div className="w-48"><SubmitButton loading={loading} loadingText="Saving...">{center ? "Save changes" : "Add center"}</SubmitButton></div>
            <Button type="button" variant="outline" onClick={() => onDone("")} className="h-11 px-5">Cancel</Button>
          </div>
        </form>
      </Stagger>
    </div>
  )
}
