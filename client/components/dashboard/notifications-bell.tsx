"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { AnimatePresence, m } from "motion/react"
import { Bell, CheckCheck } from "lucide-react"
import { markAllNotificationsRead } from "@/lib/actions"
import type { AppNotification } from "@/lib/api"
import { cn } from "@/lib/utils"

// The bell in the top bar. A red number shows how many are unread. Click it to see the latest ones.
export function NotificationsBell({ notifications }: { notifications: AppNotification[] }) {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()
  const box = useRef<HTMLDivElement>(null)
  const unread = notifications.filter((item) => !item.isRead).length
  const latest = [...notifications].reverse().slice(0, 6)

  // close when clicking outside or pressing Escape
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  return (
    <div ref={box} className="sm:relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={`Notifications, ${unread} unread`}
        aria-expanded={open}
        className="relative grid size-11 place-items-center rounded-full transition-colors hover:bg-secondary"
      >
        {/* the bell swings a little when there is something new */}
        <m.span animate={unread > 0 ? { rotate: [0, -14, 12, -8, 6, 0] } : {}} transition={{ duration: 1, delay: 1, repeat: Infinity, repeatDelay: 5 }}>
          <Bell className="size-5" />
        </m.span>
        {unread > 0 && (
          <span className="absolute top-1 right-1 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[11px] font-bold text-white">{unread}</span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.15 }}
            style={{ transformOrigin: "top right" }}
            className="fixed inset-x-3 top-[4.25rem] z-50 rounded-xl border border-border bg-card p-2 shadow-lg sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-80"
          >
            <div className="flex items-center justify-between px-3 py-2">
              <p className="font-heading font-semibold">Notifications</p>
              {unread > 0 && (
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => startTransition(() => markAllNotificationsRead())}
                  className="flex h-9 items-center gap-1 text-sm font-medium text-deep hover:underline disabled:opacity-50"
                >
                  <CheckCheck className="size-4" />
                  Mark all read
                </button>
              )}
            </div>
            {latest.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">No notifications yet.</p>
            ) : (
              <ul className="max-h-80 overflow-y-auto">
                {latest.map((item) => (
                  <li key={item.id} className={cn("flex gap-3 rounded-lg px-3 py-2.5", !item.isRead && "bg-secondary/60")}>
                    <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.isRead ? "bg-border" : "bg-primary")} />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{item.title}</span>
                      <span className="block truncate text-sm text-muted-foreground">{item.message}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
