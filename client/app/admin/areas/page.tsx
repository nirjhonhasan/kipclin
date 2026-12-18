import { AreaManager } from "@/components/admin/area-manager"
import { getAdminAreas } from "@/lib/api"

export const metadata = { title: "Service Areas | KipClin" }

// Service area management (ADM-04): add, edit, activate, deactivate and delete areas.
export default async function AdminAreasPage() {
  const areas = await getAdminAreas()
  const active = areas.filter((area) => area.isActive !== false).length

  return (
    <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">Service areas</h1>
      <p className="mt-1 text-muted-foreground">{areas.length} {areas.length === 1 ? "area" : "areas"} · {active} active. Customers can choose only active ones.</p>
      <AreaManager areas={areas} />
    </main>
  )
}
