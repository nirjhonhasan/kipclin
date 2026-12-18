import { headers } from "next/headers"
import { auth } from "@/lib/auth"

const MAX_SIZE = 5 * 1024 * 1024 // 5 MB

// Uploads one image to imgbb and returns its link.
// The imgbb key stays here on the server, so the browser never sees it.
export async function POST(request: Request) {
  // only logged in users can upload
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) return Response.json({ success: false, message: "Please log in first." }, { status: 401 })

  const file = (await request.formData()).get("image")
  if (!(file instanceof File)) return Response.json({ success: false, message: "Choose an image." }, { status: 400 })
  if (!file.type.startsWith("image/")) return Response.json({ success: false, message: "The file must be an image." }, { status: 400 })
  if (file.size > MAX_SIZE) return Response.json({ success: false, message: "The image must be smaller than 5 MB." }, { status: 400 })

  // send it to imgbb
  const body = new FormData()
  body.append("key", process.env.IMGBB_API_KEY ?? "")
  body.append("image", file)
  const response = await fetch("https://api.imgbb.com/1/upload", { method: "POST", body })
  const result = await response.json().catch(() => null)

  if (!response.ok || !result?.success) {
    // imgbb says why (for example "down for maintenance"), so we show that to the user
    const reason = typeof result?.error?.message === "string" ? ` (${result.error.message})` : ""
    return Response.json({ success: false, message: `The image service could not save the picture${reason}. Please try again later.` }, { status: 502 })
  }
  return Response.json({ success: true, url: result.data.display_url as string })
}
