"use client"

import { useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { KeyRound } from "lucide-react"
import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/auth/form-field"
import { SubmitButton } from "@/components/auth/submit-button"
import { SavedMessage } from "@/components/profile/saved-message"
import { Spotlight } from "@/components/profile/mouse-effects"
import { Stagger, StaggerItem } from "@/components/stagger"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

type Errors = { currentPassword?: string; newPassword?: string; confirmPassword?: string; form?: string }

// Change the password. It is hidden at first, so people do not change it by mistake.
// They press "Change" only when they really need to. People who use Google to log in have no password here.
export function PasswordForm() {
  const form = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false) // is the form open?
  const [errors, setErrors] = useState<Errors>({})
  const [saved, setSaved] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as {
      currentPassword: string
      newPassword: string
      confirmPassword: string
      logoutOthers?: string
    }

    const newErrors: Errors = {}
    if (!data.currentPassword) newErrors.currentPassword = "Enter your current password."
    if (data.newPassword.length < 8) newErrors.newPassword = "Use at least 8 characters."
    else if (data.newPassword === data.currentPassword) newErrors.newPassword = "The new password must be different."
    if (data.confirmPassword !== data.newPassword) newErrors.confirmPassword = "The two passwords do not match."
    setErrors(newErrors)
    setSaved("")
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    const { error } = await authClient.changePassword({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
      revokeOtherSessions: data.logoutOthers === "on", // log out the other devices
    })
    setLoading(false)

    if (error) {
      const wrong = error.message?.toLowerCase().includes("invalid")
      return setErrors({ form: wrong ? "Your current password is not correct." : "We could not change your password. If you log in with Google, you have no password here." })
    }
    form.current?.reset()
    setOpen(false)
    setSaved("Your password is changed.")
  }

  function close() {
    setOpen(false)
    setErrors({})
    form.current?.reset()
  }

  return (
    <Spotlight className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-foreground/10 sm:p-8">
      {/* the small row that is always visible */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-ink text-primary">
            <KeyRound className="size-5" />
          </span>
          <div>
            <h2 className="font-heading text-xl font-semibold">Password</h2>
            <p className="text-sm text-muted-foreground">••••••••••  Change it only when you need to.</p>
          </div>
        </div>
        {!open && (
          <Button type="button" variant="outline" onClick={() => { setSaved(""); setOpen(true) }} className="h-11 px-5 text-deep">
            Change
          </Button>
        )}
      </div>

      <SavedMessage message={saved} className="mt-4" />

      {/* the form opens like a drawer */}
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            key="form"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <Stagger>
              <form ref={form} onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
                <FormField name="currentPassword" label="Current password" type="password" error={errors.currentPassword} autoComplete="current-password" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField name="newPassword" label="New password" type="password" error={errors.newPassword} autoComplete="new-password" />
                  <FormField name="confirmPassword" label="Confirm new password" type="password" error={errors.confirmPassword} autoComplete="new-password" />
                </div>
                <StaggerItem>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                    <input type="checkbox" name="logoutOthers" className="size-5 accent-[#65A30D]" />
                    Log me out from my other devices
                  </label>
                </StaggerItem>
                <FormError message={errors.form} />
                <StaggerItem className="flex flex-wrap gap-3">
                  <div className="w-full sm:w-56">
                    <SubmitButton loading={loading} loadingText="Changing...">
                      Change password
                    </SubmitButton>
                  </div>
                  <Button type="button" variant="ghost" onClick={close} className="h-11 w-full px-5 sm:w-auto">
                    Cancel
                  </Button>
                </StaggerItem>
              </form>
            </Stagger>
          </m.div>
        )}
      </AnimatePresence>
    </Spotlight>
  )
}
