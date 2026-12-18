"use client"

import { useState } from "react"
import { m } from "motion/react"
import { CalendarDays, Leaf, Mail, Phone, ShieldCheck, Truck, UserRound } from "lucide-react"
import { Container } from "@/components/container"
import { Stagger, StaggerItem } from "@/components/stagger"
import { AvatarUploader } from "@/components/profile/avatar-uploader"
import { Depth, MouseBanner } from "@/components/profile/mouse-effects"
import { PasswordForm } from "@/components/profile/password-form"
import { ProfileForm } from "@/components/profile/profile-form"
import { useSession } from "@/lib/auth-client"

// the sentence under the title is different for each role
const roleText: Record<string, string> = {
  CUSTOMER: "Change your photo, name and phone number, and keep your password safe.",
  OPERATOR: "Keep your details up to date so customers can reach you on pickup day.",
  ADMIN: "Manage your admin account. Keep your photo, details and password up to date.",
}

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
  const joinedShort = new Date(user.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" })
  const roleName = user.role.charAt(0) + user.role.slice(1).toLowerCase()
  const RoleIcon = user.role === "ADMIN" ? ShieldCheck : user.role === "OPERATOR" ? Truck : UserRound
  const days = Math.max(1, Math.ceil((now.getTime() - new Date(user.createdAt).getTime()) / 86400000))

  return (
    <main className="pb-16">
      {/* top banner: dots light up around the mouse, the chips float at different depths */}
      <MouseBanner className="bg-ink pt-12 pb-28 text-white">
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <Stagger>
            <StaggerItem>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-primary ring-1 ring-white/15">
                <RoleIcon className="size-4" />
                {roleName} account
              </p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">
                Hello, <span className="text-primary">{user.name.split(" ")[0]}</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-3 max-w-md text-white/70">{roleText[user.role] ?? roleText.CUSTOMER}</p>
            </StaggerItem>
          </Stagger>

          {/* three small glass chips; each one floats and moves at its own depth */}
          <div className="hidden gap-4 md:flex">
            {[
              { icon: RoleIcon, label: "Role", value: roleName, depth: 10, delay: 0 },
              { icon: CalendarDays, label: "Member since", value: joinedShort, depth: 18, delay: 0.6 },
              { icon: Leaf, label: "With us", value: `${days} ${days === 1 ? "day" : "days"}`, depth: 26, delay: 1.2 },
            ].map((chip) => (
              <Depth key={chip.label} strength={chip.depth}>
                <m.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: chip.delay }} className="w-36 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-sm">
                  <chip.icon className="size-5 text-primary" />
                  <p className="mt-3 text-xs text-white/60">{chip.label}</p>
                  <p className="font-heading font-semibold">{chip.value}</p>
                </m.div>
              </Depth>
            ))}
          </div>
        </Container>
      </MouseBanner>

      <Container className="relative -mt-20 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* left: photo and facts */}
        <m.aside
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="rounded-3xl bg-card p-6 text-center shadow-xl ring-1 ring-foreground/10"
        >
          <AvatarUploader name={user.name} image={user.image} />
          <h2 className="mt-4 font-heading text-xl font-semibold">{user.name}</h2>
          <m.span whileHover={{ scale: 1.08 }} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-deep">
            <RoleIcon className="size-4" />
            {roleName}
          </m.span>

          <ul className="mt-6 space-y-3 text-left text-sm">
            <Fact icon={Mail} label="Email" value={user.email} />
            <Fact icon={Phone} label="Phone" value={user.phone || "Not added yet"} />
            <Fact icon={CalendarDays} label="Member since" value={joined} />
          </ul>

          <p className="mt-6 rounded-xl bg-secondary/70 px-4 py-3 text-sm text-deep">
            You have been with KipClin for <strong>{days}</strong> {days === 1 ? "day" : "days"}. Thank you for keeping our city clean!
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
