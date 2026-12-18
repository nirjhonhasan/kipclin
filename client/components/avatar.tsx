"use client"

import { useState } from "react"
import { SafeImage } from "@/components/safe-image"
import { cn } from "@/lib/utils"

// The user's photo. If there is no photo (or the link is broken), it shows a friendly default
// avatar: a person on a lime circle. The size comes from className (for example "size-12").
export function Avatar({ name, image, className }: { name: string; image?: string | null; className?: string }) {
  // remember a link that failed, so we do not show a broken picture
  const [failed, setFailed] = useState<string | null>(null)
  const showPhoto = image && failed !== image

  return (
    <span className={cn("relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-primary", className)}>
      {showPhoto ? (
        <SafeImage src={image} alt={name} fill sizes="128px" className="object-cover" onError={() => setFailed(image)} />
      ) : (
        <svg viewBox="0 0 64 64" role="img" aria-label={name} className="size-full">
          <rect width="64" height="64" fill="#A3E635" />
          {/* shoulders and head */}
          <path d="M8 64c0-14 10-22 24-22s24 8 24 22z" fill="#1A2E05" />
          <circle cx="32" cy="24" r="11" fill="#1A2E05" />
          {/* a small white leaf, like the logo */}
          <path d="M40 40c0-6 4-8 9-7 0 6-3 8-9 7z" fill="#ECFCCB" />
        </svg>
      )}
    </span>
  )
}
