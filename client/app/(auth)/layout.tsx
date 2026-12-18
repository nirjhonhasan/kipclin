import { Logo } from "@/components/logo"
import { Reveal } from "@/components/reveal"

// Login and Register pages: a centered card with the logo on top.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-svh place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <Reveal className="mb-6 flex justify-center">
          <Logo />
        </Reveal>
        {children}
      </div>
    </main>
  )
}
