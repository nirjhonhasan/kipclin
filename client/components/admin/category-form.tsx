"use client"

import { MIN_PRICE } from "@/lib/rules"
import { useRef, useState } from "react"
import { ImageUp } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import { Stagger } from "@/components/stagger"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { adminCall } from "@/lib/actions"
import type { Category } from "@/lib/api"

type Errors = { name?: string; pricePerKg?: string; description?: string; image?: string; form?: string }

// Add a new category, or change an old one. Prices of old requests do not change, because they are saved on the request.
export function CategoryForm({ category, onDone }: { category: Category | null; onDone: (message: string) => void }) {
  const imageInput = useRef<HTMLInputElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)

  // choose a file: it goes to imgbb and the link fills the image box
  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    setUploading(true)
    const body = new FormData()
    body.append("image", file)
    const response = await fetch("/api/upload", { method: "POST", body })
    const result = await response.json().catch(() => null)
    setUploading(false)
    if (!result?.success) return setErrors({ image: result?.message ?? "The upload failed. You can paste an image link instead." })
    imageInput.current!.value = result.url
    setErrors({})
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>

    const found: Errors = {}
    if (!data.name.trim()) found.name = "Enter the category name."
    if (!(Number(data.pricePerKg) >= MIN_PRICE)) found.pricePerKg = `The price must be at least BDT ${MIN_PRICE} per kg.`
    if (!data.description.trim()) found.description = "Write a short description."
    if (!data.image.trim()) found.image = "Add an image link or upload an image."
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    const result = await adminCall(category ? `categories/${category.id}` : "categories", category ? "PATCH" : "POST", {
      name: data.name.trim(),
      description: data.description.trim(),
      image: data.image.trim(),
      pricePerKg: Number(data.pricePerKg),
      acceptedExamples: data.acceptedExamples.split(",").map((item) => item.trim()).filter(Boolean),
    })
    setLoading(false)
    if (!result.success) return setErrors({ form: result.message })
    onDone(category ? "The category is saved." : "The category is added.")
  }

  return (
    <div className="mt-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
      <h2 className="mb-4 font-heading text-xl font-semibold">{category ? `Edit ${category.name}` : "Add a category"}</h2>
      <Stagger>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField name="name" label="Name" defaultValue={category?.name} error={errors.name} />
            <FormField name="pricePerKg" label="Price per kg (BDT)" type="number" defaultValue={category ? String(category.pricePerKg) : ""} error={errors.pricePerKg} hint={`At least BDT ${MIN_PRICE} per kg, so a 5 kg request can be paid by card.`} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="description" className="text-base">Description</Label>
            <textarea id="description" name="description" rows={3} defaultValue={category?.description} aria-invalid={errors.description ? true : undefined} className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive" />
            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
          </div>
          <FormField name="acceptedExamples" label="Accepted examples" defaultValue={category?.acceptedExamples.join(", ")} hint="Separate with commas, for example: Bottles, Bags, Containers" />
          <div className="flex flex-col gap-2">
            <Label htmlFor="image" className="text-base">Image</Label>
            <div className="flex gap-2">
              <input ref={imageInput} id="image" name="image" defaultValue={category?.image} placeholder="Image link, or upload a file" aria-invalid={errors.image ? true : undefined} className="h-11 min-w-0 flex-1 rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive" />
              <Button type="button" variant="outline" disabled={uploading} onClick={() => document.getElementById("category-file")?.click()} className="h-11 px-4"><ImageUp /> {uploading ? "Uploading..." : "Upload"}</Button>
              <input id="category-file" type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </div>
            {errors.image && <p className="text-sm text-destructive">{errors.image}</p>}
          </div>
          <FormError message={errors.form} />
          <div className="flex gap-3">
            <div className="w-48"><SubmitButton loading={loading} loadingText="Saving...">{category ? "Save changes" : "Add category"}</SubmitButton></div>
            <Button type="button" variant="outline" onClick={() => onDone("")} className="h-11 px-5">Cancel</Button>
          </div>
        </form>
      </Stagger>
    </div>
  )
}
