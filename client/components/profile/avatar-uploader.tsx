"use client"

import { useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { Camera, LoaderCircle, Trash2 } from "lucide-react"
import { Avatar } from "@/components/avatar"
import { FormError } from "@/components/auth/form-error"
import { authClient } from "@/lib/auth-client"

// The big round photo. Click it to choose a new picture.
// Steps: show a preview at once -> upload to imgbb (through /api/upload) -> save the link on the user.
export function AvatarUploader({ name, image }: { name: string; image: string | null }) {
  const input = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = "" // so the same file can be chosen again
    if (!file) return

    if (!file.type.startsWith("image/")) return setError("Please choose an image file.")
    if (file.size > 5 * 1024 * 1024) return setError("The image must be smaller than 5 MB.")

    setError("")
    setLoading(true)
    setPreview(URL.createObjectURL(file))

    // 1. upload to imgbb
    const body = new FormData()
    body.append("image", file)
    const response = await fetch("/api/upload", { method: "POST", body })
    const result = await response.json().catch(() => null)
    if (!result?.success) {
      setPreview(null)
      setLoading(false)
      return setError(result?.message ?? "The upload failed. Please try again.")
    }

    // 2. save the link on the user
    const { error: saveError } = await authClient.updateUser({ image: result.url })
    setLoading(false)
    if (saveError) {
      setPreview(null)
      return setError("We could not save your photo. Please try again.")
    }
    setPreview(null)
  }

  async function handleRemove() {
    setError("")
    setLoading(true)
    const { error: saveError } = await authClient.updateUser({ image: null })
    setLoading(false)
    if (saveError) setError("We could not remove your photo. Please try again.")
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        {/* a lime ring that turns slowly */}
        <m.span
          aria-hidden
          className="absolute -inset-2 rounded-full border-2 border-dashed border-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <button
          type="button"
          onClick={() => input.current?.click()}
          disabled={loading}
          aria-label="Change profile photo"
          className="group relative block rounded-full"
        >
          <Avatar name={name} image={preview ?? image} className="size-32 text-5xl shadow-lg" />
          {/* on hover (and while uploading) a dark layer with a camera comes up */}
          <span
            className={`absolute inset-0 grid place-items-center rounded-full bg-ink/60 text-white transition-opacity duration-300 ${loading ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
          >
            {loading ? <LoaderCircle className="size-8 animate-spin" /> : <Camera className="size-8" />}
          </span>
        </button>
        <input ref={input} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </div>

      <div className="flex items-center gap-4 text-sm">
        <button type="button" onClick={() => input.current?.click()} disabled={loading} className="h-11 font-medium text-deep hover:underline">
          {loading ? "Uploading..." : "Change photo"}
        </button>
        <AnimatePresence>
          {image && !loading && (
            <m.button
              type="button"
              onClick={handleRemove}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex h-11 items-center gap-1 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-4" />
              Remove
            </m.button>
          )}
        </AnimatePresence>
      </div>
      <FormError message={error} />
    </div>
  )
}
