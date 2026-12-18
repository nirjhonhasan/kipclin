import { CategoryCard } from "@/components/category-card"
import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { Stagger, StaggerItem } from "@/components/stagger"
import { getCategories } from "@/lib/api"

export const metadata = { title: "Waste Categories | KipClin" }

// All active waste categories, from MongoDB (through the API).
export default async function WasteCategoriesPage() {
  const categories = await getCategories()

  return (
    <main>
      {/* top banner */}
      <section className="bg-secondary/60 py-12 lg:py-16">
        <Container>
          <Reveal immediate className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground">
              {categories.length} categories
            </span>
            <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">Waste Categories</h1>
            <p className="mt-3 text-muted-foreground">
              These are all the kinds of waste we collect. Open a category to see what is accepted and the price per kg.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          {categories.length === 0 ? (
            <p className="rounded-xl border border-dashed border-deep/30 p-10 text-center text-muted-foreground">
              No categories yet. Please check again soon.
            </p>
          ) : (
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
