"use client"

import { MIN_WEIGHT } from "@/lib/rules"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { m } from "motion/react"
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Send } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { SubmitButton } from "@/components/auth/submit-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createPickupRequest } from "@/lib/actions"
import type { Area, Category } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"
import { formatMoney } from "@/lib/status"

const SLOTS = ["09:00-12:00", "12:00-15:00", "15:00-18:00"]
const STEPS = ["Waste", "Pickup details", "Review"]
const box = "w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"

type Errors = Record<string, string>
type Data = Record<string, string>

// A form with 3 steps. All the steps stay inside ONE <form>, so FormData can read every field.
export function PickupForm({ categories, areas }: { categories: Category[]; areas: Area[] }) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [errors, setErrors] = useState<Errors>({})
  const [review, setReview] = useState<Data | null>(null)
  const [loading, setLoading] = useState(false)
  const [requestNumber, setRequestNumber] = useState("")

  const today = new Date().toLocaleDateString("en-CA") // 2026-12-18

  const toggle = (id: number) => {
    setErrors({})
    setSelected((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  }
  const chosen = (data: Data) => categories.filter((c) => data[`category-${c.id}`]).map((c) => ({ category: c, weight: Number(data[`weight-${c.id}`]), description: data[`description-${c.id}`] ?? "" }))

  // check one step, and return the errors
  function check(data: Data, which: number) {
    const found: Errors = {}
    if (which === 0) {
      const items = chosen(data)
      if (items.length === 0) found.items = "Choose at least one waste category."
      for (const item of items) if (!(item.weight > 0)) found[`weight-${item.category.id}`] = "Enter the weight in kg."
      const total = items.reduce((sum, item) => sum + (item.weight > 0 ? item.weight : 0), 0)
      if (items.length > 0 && Object.keys(found).length === 0 && total < MIN_WEIGHT) found.items = `We collect at least ${MIN_WEIGHT} kg in one request. You entered ${total} kg in total.`
    } else {
      if (!data.areaId) found.areaId = "Choose your area."
      if ((data.address ?? "").trim().length < 5) found.address = "Enter your full address."
      if (!data.preferredDate || data.preferredDate < today) found.preferredDate = "Choose today or a later date."
      if (!SLOTS.includes(data.preferredSlot)) found.preferredSlot = "Choose a time slot."
    }
    return found
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Data

    // steps 1 and 2: check, then go to the next step
    if (step < 2) {
      const found = check(data, step)
      setErrors(found)
      if (Object.keys(found).length > 0) return
      setReview(data)
      return setStep(step + 1)
    }

    // step 3: send
    setLoading(true)
    const result = await createPickupRequest({
      areaId: Number(data.areaId),
      address: data.address.trim(),
      instructions: data.instructions ?? "",
      preferredDate: data.preferredDate,
      preferredSlot: data.preferredSlot,
      items: chosen(data).map((item) => ({ categoryId: item.category.id, estimatedWeight: item.weight, description: item.description })),
    })
    setLoading(false)
    if (!result.success) return setErrors({ form: result.message })
    setRequestNumber(result.requestNumber)
  }

  if (requestNumber) {
    return (
      <m.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 rounded-3xl bg-card p-8 text-center ring-1 ring-foreground/10">
        <CheckCircle2 className="mx-auto size-16 text-deep" />
        <h2 className="mt-4 font-heading text-2xl font-semibold">Request sent!</h2>
        <p className="mt-2 text-muted-foreground">
          Your request number is <strong className="text-foreground">{requestNumber}</strong>. We will approve it soon.
        </p>
        <Button render={<Link href="/dashboard" />} nativeButton={false} className={`mt-6 h-11 px-6 ${primaryButtonStyle}`}>
          Back to overview
        </Button>
      </m.div>
    )
  }

  // the review step shows what the user typed
  const items = review ? chosen(review) : []
  const estimate = items.reduce((sum, item) => sum + item.weight * item.category.pricePerKg, 0)
  const panel = (index: number) => ({ hidden: step !== index, initial: false, animate: step === index ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 } })

  return (
    <div className="mt-8">
      {/* the 3 steps on top */}
      <ol className="mb-6 grid grid-cols-3 gap-2">
        {STEPS.map((name, index) => (
          <li key={name} className="flex flex-col gap-2">
            <span className="h-1.5 overflow-hidden rounded-full bg-secondary">
              <m.span className="block h-full origin-left rounded-full bg-primary" initial={false} animate={{ scaleX: index <= step ? 1 : 0 }} transition={{ duration: 0.4 }} />
            </span>
            <span className={`flex items-center gap-2 text-sm font-medium ${index <= step ? "text-deep" : "text-muted-foreground"}`}>
              <span className={`grid size-6 place-items-center rounded-full text-xs ${index <= step ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{index < step ? <Check className="size-3.5" /> : index + 1}</span>
              <span className="hidden sm:inline">{name}</span>
            </span>
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-card p-5 ring-1 ring-foreground/10 sm:p-8">
        {/* STEP 1: categories and weight */}
        <m.div {...panel(0)}>
          <h2 className="font-heading text-xl font-semibold">What waste do you have?</h2>
          <p className="text-sm text-muted-foreground">Choose the categories and tell us the weight. This is only an estimate. The total must be at least {MIN_WEIGHT} kg.</p>
          <div className="mt-5 grid items-start gap-3 sm:grid-cols-2">
            {categories.map((category) => {
              const on = selected.includes(category.id)
              return (
                <div key={category.id} className={`rounded-2xl p-4 ring-1 transition-colors ${on ? "bg-secondary ring-primary" : "ring-foreground/10"}`}>
                  <label className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" name={`category-${category.id}`} checked={on} onChange={() => toggle(category.id)} className="size-5 accent-[#65a30d]" />
                    {category.image && <Image src={category.image} alt="" width={40} height={40} className="size-10 rounded-lg object-cover" />}
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{category.name}</span>
                      <span className="block text-sm text-muted-foreground">{formatMoney(category.pricePerKg)} per kg</span>
                    </span>
                  </label>
                  {on && (
                    <div className="mt-3 grid gap-2">
                      <Input name={`weight-${category.id}`} type="number" step="0.1" min="0" placeholder="Weight in kg" aria-label={`${category.name} weight in kg`} aria-invalid={errors[`weight-${category.id}`] ? true : undefined} className="h-11 bg-card" />
                      {errors[`weight-${category.id}`] && <p className="text-sm text-destructive">{errors[`weight-${category.id}`]}</p>}
                      <Input name={`description-${category.id}`} placeholder="What is it? (optional)" aria-label={`${category.name} description`} className="h-11 bg-card" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          {errors.items && <p className="mt-3 text-sm text-destructive">{errors.items}</p>}
        </m.div>

        {/* STEP 2: pickup details */}
        <m.div {...panel(1)}>
          <h2 className="font-heading text-xl font-semibold">Where and when?</h2>
          <p className="text-sm text-muted-foreground">We collect from your door in these areas.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="areaId" className="text-base">Area</Label>
              <select id="areaId" name="areaId" defaultValue="" aria-invalid={errors.areaId ? true : undefined} className={`${box} h-11`}>
                <option value="" disabled>Choose your area</option>
                {areas.map((area) => <option key={area.id} value={area.id}>{area.name}, {area.city}</option>)}
              </select>
              {errors.areaId && <p className="text-sm text-destructive">{errors.areaId}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="preferredDate" className="text-base">Pickup date</Label>
              <Input id="preferredDate" name="preferredDate" type="date" min={today} aria-invalid={errors.preferredDate ? true : undefined} className="h-11" />
              {errors.preferredDate && <p className="text-sm text-destructive">{errors.preferredDate}</p>}
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="address" className="text-base">Full address</Label>
              <Input id="address" name="address" placeholder="House, road, area" autoComplete="street-address" aria-invalid={errors.address ? true : undefined} className="h-11" />
              {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="preferredSlot" className="text-base">Time slot</Label>
              <select id="preferredSlot" name="preferredSlot" defaultValue="" aria-invalid={errors.preferredSlot ? true : undefined} className={`${box} h-11`}>
                <option value="" disabled>Choose a time</option>
                {SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
              </select>
              {errors.preferredSlot && <p className="text-sm text-destructive">{errors.preferredSlot}</p>}
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="instructions" className="text-base">Instructions (optional)</Label>
              <textarea id="instructions" name="instructions" rows={3} placeholder="For example: call when you arrive" className={`${box} py-2`} />
            </div>
          </div>
        </m.div>

        {/* STEP 3: review */}
        <m.div {...panel(2)}>
          <h2 className="font-heading text-xl font-semibold">Check your request</h2>
          <p className="text-sm text-muted-foreground">If everything is right, send it.</p>
          {review && (
            <div className="mt-5 space-y-4">
              <ul className="divide-y rounded-2xl ring-1 ring-foreground/10">
                {items.map((item) => (
                  <li key={item.category.id} className="flex items-center justify-between gap-3 p-4">
                    <span>
                      <span className="block font-medium">{item.category.name}</span>
                      <span className="block text-sm text-muted-foreground">{item.weight} kg × {formatMoney(item.category.pricePerKg)}{item.description && ` · ${item.description}`}</span>
                    </span>
                    <span className="font-medium">{formatMoney(item.weight * item.category.pricePerKg)}</span>
                  </li>
                ))}
              </ul>
              <dl className="grid gap-3 rounded-2xl bg-secondary p-4 text-sm sm:grid-cols-2">
                <div><dt className="text-muted-foreground">Address</dt><dd className="font-medium">{review.address}, {areas.find((a) => String(a.id) === review.areaId)?.name}</dd></div>
                <div><dt className="text-muted-foreground">Pickup</dt><dd className="font-medium">{review.preferredDate} · {review.preferredSlot}</dd></div>
                {review.instructions && <div className="sm:col-span-2"><dt className="text-muted-foreground">Instructions</dt><dd className="font-medium">{review.instructions}</dd></div>}
              </dl>
              <p className="flex items-center justify-between rounded-2xl bg-ink p-4 text-white">
                <span>Estimated fee</span>
                <span className="font-heading text-2xl font-semibold text-primary">{formatMoney(estimate)}</span>
              </p>
              <p className="text-sm text-muted-foreground">The final fee is calculated from the real weight when we collect.</p>
            </div>
          )}
        </m.div>

        <div className="mt-6"><FormError message={errors.form} /></div>

        <div className="mt-6 flex items-center justify-between gap-3">
          {step > 0 ? (
            <Button type="button" variant="outline" onClick={() => { setErrors({}); setStep(step - 1) }} className="h-11 px-5">
              <ArrowLeft /> Back
            </Button>
          ) : <span />}
          {step < 2 ? (
            <Button type="submit" className={`h-11 px-6 ${primaryButtonStyle}`}>Next <ArrowRight /></Button>
          ) : (
            <div className="w-48"><SubmitButton loading={loading} loadingText="Sending..."><Send /> Send request</SubmitButton></div>
          )}
        </div>
      </form>
    </div>
  )
}
