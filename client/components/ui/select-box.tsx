"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export type SelectOption = { value: string; label: string }

// A dropdown that is drawn inside the page, so it looks the same on every phone and browser
// (the browser's own list is tiny in phone emulation). A hidden input keeps the value,
// so forms can still read it with FormData.
export function SelectBox({ name, options, defaultValue = "", placeholder = "Choose", id, label, invalid, className, onChange }: {
  name: string
  options: SelectOption[]
  defaultValue?: string
  placeholder?: string
  id?: string
  label?: string
  invalid?: boolean
  className?: string
  onChange?: (value: string) => void
}) {
  const [value, setValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const current = options.find((option) => option.value === value)

  // close when the user touches outside or presses Escape
  useEffect(() => {
    const outside = (event: Event) => box.current && !box.current.contains(event.target as Node) && setOpen(false)
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [])

  function pick(next: string) {
    setValue(next)
    setOpen(false)
    onChange?.(next)
  }

  function openList() {
    setActive(Math.max(0, options.findIndex((option) => option.value === value)))
    setOpen(true)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") return setOpen(false)
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      if (!open) return openList()
      setActive((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length)
    }
    if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault()
      pick(options[active].value)
    }
  }

  return (
    <div ref={box} className="relative" onKeyDown={onKeyDown}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-invalid={invalid || undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        className={cn("flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-3 text-left text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-invalid:border-destructive", className)}
      >
        <span className={cn("min-w-0 truncate", !current && "text-muted-foreground")}>{current?.label ?? placeholder}</span>
        <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.12 }}
            className="absolute inset-x-0 z-50 mt-1 max-h-64 overflow-y-auto rounded-xl border border-border bg-card p-1 shadow-lg"
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onClick={() => pick(option.value)}
                onMouseEnter={() => setActive(index)}
                className={cn("flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm sm:text-base", index === active && "bg-secondary", option.value === value && "font-medium text-deep")}
              >
                <span className="min-w-0 break-words">{option.label}</span>
                {option.value === value && <Check className="size-4 shrink-0" />}
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
