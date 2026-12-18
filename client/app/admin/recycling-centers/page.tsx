import { CenterManager } from "@/components/admin/center-manager"
import { getAdminCenters } from "@/lib/api"

export const metadata = { title: "Recycling Centers | KipClin" }

// Recycling center management (ADM-05): add, edit, activate, deactivate and delete centers.
export default async function AdminCentersPage() {
  const centers = await getAdminCenters()
  const active = centers.filter((center) => center.isActive !== false).length

  return (
    <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">Recycling centers</h1>
      <p className="mt-1 text-muted-foreground">{centers.length} {centers.length === 1 ? "center" : "centers"} · {active} active. Operators can choose only active ones.</p>
      <CenterManager centers={centers} />
    </main>
  )
}
