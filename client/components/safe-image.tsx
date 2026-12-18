import Image, { type ImageProps } from "next/image"

// The Next.js Image tag, with one safety rule.
// Images from our own site, imgbb (uploads) and Google (profile photos) are resized and
// made smaller by Next.js. A picture from any other website (an admin can paste any link)
// is shown as it is, because Next.js would refuse a host that is not allowed.
const optimizedHosts = ["i.ibb.co", "lh3.googleusercontent.com"]

function canOptimize(src: ImageProps["src"]) {
  if (typeof src !== "string") return true
  if (src.startsWith("/")) return true
  try {
    return optimizedHosts.includes(new URL(src).hostname)
  } catch {
    return false
  }
}

export function SafeImage(props: ImageProps) {
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} unoptimized={props.unoptimized ?? !canOptimize(props.src)} />
}
