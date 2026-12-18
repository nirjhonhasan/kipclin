import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { buttonVariants } from "@/components/ui/button"
import { getCategory } from "@/lib/api"
import { primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const category = await getCategory((await params).id)
  return { title: category ? `${category.name} | KipClin` : "Category not found | KipClin" }
}

// One category: image, description, what we accept and the price per kg.
export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const category = await getCategory((await params).id)
  if (!category) notFound()

  return (
    <main className="py-10 lg:py-16">
      <Container>
        <Link href="/waste-categories" className="mb-6 inline-flex h-11 items-center gap-2 font-medium text-deep hover:underline">
          <ArrowLeft className="size-4" />
          All categories
        </Link>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal immediate className="aspect-[4/3] overflow-hidden rounded-2xl bg-secondary ring-1 ring-foreground/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={category.image} alt={category.name} className="size-full object-cover" />
          </Reveal>

          <Reveal immediate delay={0.1}>
            <h1 className="font-heading text-4xl font-semibold sm:text-5xl">{category.name}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{category.description}</p>

            <p className="mt-6 inline-flex items-baseline gap-2 rounded-xl bg-secondary px-5 py-3">
              <span className="font-heading text-3xl font-semibold text-deep">BDT {category.pricePerKg}</span>
              <span className="text-sm text-muted-foreground">per kg</span>
            </p>

            {category.acceptedExamples.length > 0 && (
              <>
                <h2 className="mt-8 font-heading text-lg font-semibold">What we accept</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {category.acceptedExamples.map((example) => (
                    <li key={example} className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-4" />
                      </span>
                      {example}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <Link
              href="/dashboard/request-pickup"
              className={cn(buttonVariants(), primaryButtonStyle, "group mt-8 h-12 px-6 text-base")}
            >
              Request Waste Pickup
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </Container>
    </main>
  )
}
