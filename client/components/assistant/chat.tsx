"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { Bot, LoaderCircle, SendHorizontal, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { askAssistant } from "@/lib/actions"
import { cn } from "@/lib/utils"

type Message = { role: "user" | "assistant"; text: string }

const ideas = ["Can I recycle greasy pizza boxes?", "How should I sort my plastic?", "What happens after you collect my waste?"]

// Chat screen: one input, the list of messages, a loading dots bubble and a clear error message.
export function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [interactionId, setInteractionId] = useState("") // Gemini keeps the chat; we only send the last id
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }) }, [messages, loading])

  async function send(text: string) {
    const message = text.trim()
    if (!message || loading) return
    setError("")
    setMessages((old) => [...old, { role: "user", text: message }])
    setLoading(true)
    const result = await askAssistant(message, interactionId)
    setLoading(false)
    if (!result.success) return setError(result.message)
    setInteractionId(result.interactionId)
    setMessages((old) => [...old, { role: "assistant", text: result.reply }])
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const { message } = Object.fromEntries(new FormData(form).entries()) as { message: string }
    form.reset()
    send(message)
  }

  return (
    <div className="mt-6 flex h-[65vh] min-h-96 flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
      <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
        {messages.length === 0 && (
          <div className="grid h-full place-items-center text-center">
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary text-ink"><Bot className="size-7" /></span>
              <p className="mt-3 font-heading text-lg font-semibold">How can I help you?</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">I give general recycling advice. I cannot see your requests or payments, so please do not type personal data.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {ideas.map((idea) => (
                  <button key={idea} type="button" onClick={() => send(idea)} className="min-h-11 rounded-full bg-secondary px-4 text-sm font-medium text-deep transition-colors hover:bg-primary">{idea}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <m.div key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={cn("flex gap-2", message.role === "user" && "flex-row-reverse")}>
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", message.role === "user" ? "bg-ink text-primary" : "bg-primary text-ink")}>
                {message.role === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
              </span>
              <p className={cn("max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed", message.role === "user" ? "bg-ink text-white" : "bg-secondary text-foreground")}>{message.text}</p>
            </m.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="size-4 animate-spin" /> Thinking...</div>
        )}
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <div ref={end} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t p-3">
        <Input name="message" required maxLength={1000} autoComplete="off" placeholder="Ask about recycling..." aria-label="Your message" className="h-11 bg-card" />
        <Button type="submit" disabled={loading} aria-label="Send" className="h-11 px-4"><SendHorizontal /></Button>
      </form>
    </div>
  )
}
