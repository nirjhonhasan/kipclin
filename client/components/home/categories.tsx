import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CategoryCard } from "@/components/category-card"
import { Container } from "@/components/container"
import { Stagger, StaggerItem } from "@/components/stagger"
import { SectionHeading } from "@/components/home/section-heading"
import { buttonVariants } from "@/components/ui/button"
import { outlineButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"
import type { Category } from "@/lib/api"

// Section 2: the active waste categories, from MongoDB (through the API).
// Every card has the same size and the same image shape.
export function Categories({ categories }: { categories: Category[] }) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          label="Waste Categories"
          title="What we collect"
          text="We pick up many kinds of waste. Choose the categories that match your waste when you request a pickup."
        />

        {categories.length === 0 ? (
          <p className="rounded-xl border border-dashed border-deep/30 p-10 text-center text-muted-foreground">
            Waste categories will appear here soon.
          </p>
        ) : (
          <Stagger onScroll className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((category) => (
              <StaggerItem key={category.id} className="h-full">
                <CategoryCard category={category} />
              </StaggerItem>
            ))}
          </Stagger>
        )}

        {categories.length > 0 && (
          <div className="mt-10 text-center">
            <Link href="/waste-categories" className={cn(buttonVariants({ variant: "outline" }), outlineButtonStyle, "h-11 px-6 text-base")}>
              View All Categories
              <ArrowRight />
            </Link>
          </div>
        )}
      </Container>
    </section>
  )
}
