import { CategoryCard } from "@/components/category-card"
import { Container } from "@/components/container"
import { PageBanner } from "@/components/page-banner"
import { Stagger, StaggerItem } from "@/components/stagger"
import { getCategories } from "@/lib/api"

export const metadata = { title: "Waste Categories | KipClin" }

// All active waste categories, from MongoDB (through the API).
export default async function WasteCategoriesPage() {
  const categories = await getCategories()

  return (
    <main>
      <PageBanner
        label={`${categories.length} categories`}
        title="Waste Categories"
        text="These are all the kinds of waste we collect. Open a category to see what is accepted and the price per kg."
      />

      <section className="py-12 lg:py-16">
        <Container>
          {categories.length === 0 ? (
            <p className="rounded-xl border border-dashed border-deep/30 p-10 text-center text-muted-foreground">
              No categories yet. Please check again soon.
            </p>
          ) : (
            <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <StaggerItem key={category.id} className="h-full">
                  <CategoryCard category={category} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </Container>
      </section>
    </main>
  )
}
