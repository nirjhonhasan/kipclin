import { Chat } from "@/components/assistant/chat"

export const metadata = { title: "AI Assistant | KipClin" }

// Recycling assistant (AI-02). It answers with general advice only and cannot see your records.
export default function AssistantPage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">AI Assistant</h1>
      <p className="mt-1 text-muted-foreground">Ask how to sort, prepare and recycle your waste.</p>
      <Chat />
    </main>
  )
}
