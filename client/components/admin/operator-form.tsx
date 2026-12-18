"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, m } from "motion/react"
import { Check, Copy, KeyRound, UserPlus } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import { Stagger } from "@/components/stagger"
import { Button } from "@/components/ui/button"
import { primaryButtonStyle } from "@/lib/styles"

type Errors = { name?: string; email?: string; phone?: string; form?: string }

// "Add operator": the admin gives a name, email and phone. We make a temporary password and show it once.
export function OperatorForm() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState<{ email: string; password: string } | null>(null)
  const [copied, setCopied] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as { name: string; email: string; phone: string }

    const found: Errors = {}
    if (!data.name.trim()) found.name = "Enter the full name."
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) found.email = "Enter a correct email address."
    if (!/^01[3-9]\d{8}$/.test(data.phone.trim())) found.phone = "Enter an 11 digit mobile number, like 01712345678."
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    const response = await fetch("/api/admin/operators", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
    const result = await response.json().catch(() => null)
    setLoading(false)
    if (!result?.success) return setErrors({ form: result?.message ?? "We could not create the operator. Please try again." })

    form.reset()
    setCreated({ email: result.email, password: result.password })
    router.refresh() // the new operator appears in the list
  }

  async function copy(text: string) {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="mt-6">
      <Button type="button" onClick={() => { setOpen(!open); setCreated(null); setErrors({}) }} className={`h-11 px-5 ${primaryButtonStyle}`}>
        <UserPlus /> {open ? "Close" : "Add operator"}
      </Button>

      <AnimatePresence initial={false}>
        {open && (
          <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="mt-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
              {created ? (
                <div className="space-y-4">
                  <p className="flex items-center gap-2 font-heading text-lg font-semibold"><Check className="size-5 text-deep" /> Operator created</p>
                  <p className="text-sm text-muted-foreground">Give these login details to the operator. <strong>The password is shown only once.</strong></p>
                  <dl className="grid grid-cols-1 gap-3 rounded-xl bg-secondary p-4 text-sm sm:grid-cols-2">
                    <div><dt className="text-muted-foreground">Email</dt><dd className="font-medium">{created.email}</dd></div>
                    <div><dt className="flex items-center gap-1 text-muted-foreground"><KeyRound className="size-3.5" /> Temporary password</dt><dd className="font-mono font-medium">{created.password}</dd></div>
                  </dl>
                  <div className="flex flex-wrap gap-3">
                    <Button type="button" variant="outline" onClick={() => copy(`Email: ${created.email}\nPassword: ${created.password}`)} className="h-11 px-5">{copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy details"}</Button>
                    <Button type="button" onClick={() => setCreated(null)} className="h-11 px-5">Add another</Button>
                  </div>
                </div>
              ) : (
                <Stagger>
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField name="name" label="Full name" error={errors.name} autoComplete="off" />
                      <FormField name="phone" label="Phone" type="tel" error={errors.phone} placeholder="01712345678" autoComplete="off" />
                    </div>
                    <FormField name="email" label="Email" type="email" error={errors.email} autoComplete="off" hint="The operator logs in with this email." />
                    <FormError message={errors.form} />
                    <div className="sm:w-56"><SubmitButton loading={loading} loadingText="Creating...">Create operator</SubmitButton></div>
                  </form>
                </Stagger>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
