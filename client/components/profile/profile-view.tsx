"use client"

import { useState } from "react"
import { m } from "motion/react"
import { CalendarDays, Mail, Phone, ShieldCheck } from "lucide-react"
import { Container } from "@/components/container"
import { Stagger, StaggerItem } from "@/components/stagger"
import { AvatarUploader } from "@/components/profile/avatar-uploader"
import { PasswordForm } from "@/components/profile/password-form"
import { ProfileForm } from "@/components/profile/profile-form"
import { useSession } from "@/lib/auth-client"

export type ProfileUser = { name: string; email: string; image: string | null; phone: string; role: string; createdAt: string }

// The whole profile page. It shows the latest data from the session,
// so the name and photo change on the screen right after they are saved.
export function ProfileView({ initialUser }: { initialUser: ProfileUser }) {
  const { data } = useSession()
  const [now] = useState(() => new Date())
  const live = data?.user
  const user: ProfileUser = live
    ? { name: live.name, email: live.email, image: live.image ?? null, phone: live.phone ?? "", role: live.role ?? "CUSTOMER", createdAt: new Date(live.createdAt).toISOString() }
    : initialUser

  const joined = new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
  const days = Math.max(1, Math.ceil((now.getTime() - new Date(user.createdAt).getTime()) / 86400000))

  return (
    <main className="pb-16">
      {/* top banner with soft moving shapes */}
      <section className="relative isolate overflow-hidden bg-ink pt-12 pb-28 text-white">
        <m.div
          aria-hidden
          className="absolute -top-20 -left-16 -z-10 size-72 rounded-full bg-primary/30 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <m.div
          aria-hidden
          className="absolute -right-10 -bottom-24 -z-10 size-80 rounded-full bg-highlight/20 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <Container>
          <Stagger>
            <StaggerItem>
              <p className="text-sm font-medium text-primary">My Account</p>
              <h1 className="mt-1 font-heading text-3xl font-semibold sm:text-4xl">My Profile</h1>
              <p className="mt-2 max-w-xl text-white/70">Change your photo, name and phone number, and keep your password safe.</p>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      <Container className="relative -mt-20 grid items-start gap-6 lg:grid-cols-3">
        {/* left: photo and facts */}
        <m.aside
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="rounded-3xl bg-card p-6 text-center shadow-xl ring-1 ring-foreground/10"
        >
          <AvatarUploader name={user.name} image={user.image} />
          <h2 className="mt-4 font-heading text-xl font-semibold">{user.name}</h2>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-deep">
            <ShieldCheck className="size-4" />
            {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
          </span>

          <ul className="mt-6 space-y-3 text-left text-sm">
            <Fact icon={Mail} label="Email" value={user.email} />
            <Fact icon={Phone} label="Phone" value={user.phone || "Not added yet"} />
            <Fact icon={CalendarDays} label="Member since" value={joined} />
          </ul>

          <p className="mt-6 rounded-xl bg-secondary/70 px-4 py-3 text-sm text-deep">
            You have been with KipClin for <strong>{days}</strong> {days === 1 ? "day" : "days"}. Thank you for recycling!
          </p>
        </m.aside>

        {/* right: forms */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <ProfileForm user={user} />
          <PasswordForm />
        </div>
      </Container>
    </main>
  )
}

function Fact({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <li className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-secondary/60">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-deep transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="block truncate font-medium">{value}</span>
      </span>
    </li>
  )
}
