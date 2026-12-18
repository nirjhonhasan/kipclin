import { PickupForm } from "@/components/pickup/pickup-form"
import { getAreas, getCategories } from "@/lib/api"

export const metadata = { title: "Request Pickup | KipClin" }

export default async function RequestPickupPage() {
  const [categories, areas] = await Promise.all([getCategories(), getAreas()])

  return (
    <main className="mx-auto w-full max-w-4xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">Request a pickup</h1>
      <p className="mt-1 text-muted-foreground">Tell us what waste you have and where we should collect it.</p>
      <PickupForm categories={categories} areas={areas} />
    </main>
  )
}
