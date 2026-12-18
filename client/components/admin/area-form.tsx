"use client"

import { useState } from "react"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import { Stagger } from "@/components/stagger"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { adminCall } from "@/lib/actions"
import type { Area } from "@/lib/api"

type Errors = { name?: string; city?: string; description?: string; form?: string }

// Add a new service area, or change an old one.
export function AreaForm({ area, onDone }: { area: Area | null; onDone: (message: string) => void }) {
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>

    const found: Errors = {}
    if (!data.name.trim()) found.name = "Enter the area name."
    if (!data.city.trim()) found.city = "Enter the city."
    if (!data.description.trim()) found.description = "Write a short description."
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    const body = { name: data.name.trim(), city: data.city.trim(), description: data.description.trim() }
    const result = await adminCall(area ? `areas/${area.id}` : "areas", area ? "PATCH" : "POST", body)
    setLoading(false)
    if (!result.success) return setErrors({ form: result.message })
    onDone(area ? "The area is saved." : "The area is added.")
  }

  return (
    <div className="mt-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
      <h2 className="mb-4 font-heading text-xl font-semibold">{area ? `Edit ${area.name}` : "Add a service area"}</h2>
      <Stagger>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField name="name" label="Area name" defaultValue={area?.name} error={errors.name} />
            <FormField name="city" label="City" defaultValue={area?.city ?? "Dhaka"} error={errors.city} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="description" className="text-base">Description</Label>
            <textarea id="description" name="description" rows={3} defaultValue={area?.description} aria-invalid={errors.description ? true : undefined} className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive" />
            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
          </div>
          <FormError message={errors.form} />
          <div className="flex gap-3">
            <div className="w-48"><SubmitButton loading={loading} loadingText="Saving...">{area ? "Save changes" : "Add area"}</SubmitButton></div>
            <Button type="button" variant="outline" onClick={() => onDone("")} className="h-11 px-5">Cancel</Button>
          </div>
        </form>
      </Stagger>
    </div>
  )
}
