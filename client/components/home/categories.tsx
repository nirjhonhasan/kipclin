import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CategoryCard } from "@/components/category-card"
import { SectionLabel } from "@/components/section-label"
import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { Stagger, StaggerItem } from "@/components/stagger"
import { buttonVariants } from "@/components/ui/button"
import { outlineButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"
import type { Category } from "@/lib/api"

// Section 2: the active waste categories, from MongoDB (through the API).
export function Categories({ categories }: { categories: Category[] }) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        {/* title on the left, "view all" on the right */}
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <SectionLabel align="left">Waste Categories</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">What we collect</h2>
            <p className="mt-3 text-muted-foreground">
              Choose the categories that match your waste. Each one shows the price per kg.
            </p>
          </div>
          {categories.length > 0 && (
            <Link href="/waste-categories" className={cn(buttonVariants({ variant: "outline" }), outlineButtonStyle, "group h-11 px-6 text-base")}>
              View All Categories
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </Reveal>

        {categories.length === 0 ? (
          <p className="rounded-xl border border-dashed border-deep/30 p-10 text-center text-muted-foreground">
            Waste categories will appear here soon.
          </p>
        ) : (
          <Stagger onScroll className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 8).map((category) => (
              <StaggerItem key={category.id} className="h-full">
                <CategoryCard category={category} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </Container>
    </section>
  )
}
