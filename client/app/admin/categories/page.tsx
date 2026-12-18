import { CategoryManager } from "@/components/admin/category-manager"
import { getAdminCategories } from "@/lib/api"

export const metadata = { title: "Categories | KipClin" }

// Category management (ADM-02): add, edit, activate, deactivate and delete waste categories.
export default async function AdminCategoriesPage() {
  const categories = await getAdminCategories()
  const active = categories.filter((category) => category.isActive !== false).length

  return (
    <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
      <h1 className="font-heading text-3xl font-semibold">Waste categories</h1>
      <p className="mt-1 text-muted-foreground">{categories.length} {categories.length === 1 ? "category" : "categories"} · {active} active. Customers can choose only active ones.</p>
      <CategoryManager categories={categories} />
    </main>
  )
}
