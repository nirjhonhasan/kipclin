import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"
import type { auth } from "./auth"

// The browser side of Better Auth. It talks to /api/auth on this same website.
// inferAdditionalFields lets TypeScript know about our extra "role" field.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
})

export const { signIn, signUp, signOut, useSession } = authClient
