import { SafeImage } from "@/components/safe-image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check, ChevronRight, Droplets, Layers, PackageCheck } from "lucide-react"
import { CategoryCard } from "@/components/category-card"
import { PriceBadge } from "@/components/category/price-badge"
import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { Stagger, StaggerItem } from "@/components/stagger"
import { buttonVariants } from "@/components/ui/button"
import { getCategories, getCategory } from "@/lib/api"
import { outlineButtonStyle, primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const category = await getCategory((await params).id)
  return { title: category ? `${category.name} | KipClin` : "Category not found | KipClin" }
}

// Simple tips that help for every category
const tips = [
  { icon: Layers, title: "Keep it separate", text: "Do not mix it with other kinds of waste." },
  { icon: Droplets, title: "Keep it clean and dry", text: "Empty and rinse it if you can." },
  { icon: PackageCheck, title: "Pack it safely", text: "Use a strong bag or box, so it is easy to lift." },
]

// One category: top banner with the picture and price, what we accept, how the fee works, other categories.
export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [category, all] = await Promise.all([getCategory(id), getCategories()])
  if (!category) notFound()

  const others = all.filter((item) => item.id !== category.id).slice(0, 3)
  const exampleKg = 10

  return (
    <main>
      {/* top banner */}
      <section className="bg-secondary/60">
        <Container className="grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-2 lg:py-16">
          <Stagger>
            <StaggerItem>
              <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-deep">Home</Link>
                <ChevronRight className="size-4" />
                <Link href="/waste-categories" className="hover:text-deep">Categories</Link>
                <ChevronRight className="size-4" />
                <span className="font-medium text-deep">{category.name}</span>
              </nav>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-5 font-heading text-4xl leading-tight font-semibold sm:text-5xl">{category.name}</h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">{category.description}</p>
            </StaggerItem>
            <StaggerItem className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard/request-pickup" className={cn(buttonVariants(), primaryButtonStyle, "group h-12 px-6 text-base")}>
                Request Waste Pickup
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/waste-categories" className={cn(buttonVariants({ variant: "outline" }), outlineButtonStyle, "h-12 px-6 text-base")}>
                All Categories
              </Link>
            </StaggerItem>
          </Stagger>

          <Reveal immediate delay={0.2} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-secondary shadow-xl ring-1 ring-foreground/10">
              <SafeImage src={category.image} alt={category.name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <PriceBadge price={category.pricePerKg} />
          </Reveal>
        </Container>
      </section>

      {/* what we accept + how the fee works */}
      <section className="py-14 lg:py-20">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10 lg:col-span-3 lg:p-8">
            <h2 className="font-heading text-2xl font-semibold">What we accept</h2>
            <p className="mt-1 text-muted-foreground">Some examples of {category.name.toLowerCase()} we collect.</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {category.acceptedExamples.map((example) => (
                <li key={example} className="flex items-center gap-3 rounded-xl bg-secondary/60 px-4 py-3 font-medium">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" />
                  </span>
                  {example}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl bg-ink p-6 text-white lg:col-span-2 lg:p-8">
            <h2 className="font-heading text-2xl font-semibold">How the fee works</h2>
            <p className="mt-1 text-white/70">The fee is the weight multiplied by the price per kg.</p>
            <div className="mt-6 rounded-xl bg-white/10 p-5">
              <p className="text-sm text-white/70">Example</p>
              <p className="mt-1 text-lg">
                {exampleKg} kg × BDT {category.pricePerKg}
              </p>
              <p className="mt-2 font-heading text-4xl font-semibold text-primary">BDT {exampleKg * category.pricePerKg}</p>
            </div>
            <p className="mt-4 text-sm text-white/70">The final fee uses the real weight, measured by our operator at pickup.</p>
          </Reveal>
        </Container>
      </section>

      {/* tips */}
      <section className="bg-secondary/50 py-14 lg:py-20">
        <Container>
          <Reveal className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Before the pickup</h2>
            <p className="mt-2 text-muted-foreground">Three small steps that help us recycle more.</p>
          </Reveal>
          <Stagger onScroll className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {tips.map((tip) => (
              <StaggerItem key={tip.title} className="h-full">
                <div className="group flex h-full items-start gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <tip.icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{tip.title}</h3>
                    <p className="mt-1 text-muted-foreground">{tip.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* other categories */}
      {others.length > 0 && (
        <section className="py-14 lg:py-20">
          <Container>
            <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Other categories</h2>
              <Link href="/waste-categories" className="inline-flex h-11 items-center gap-1 font-medium text-deep hover:underline">
                See all <ArrowRight className="size-4" />
              </Link>
            </Reveal>
            <Stagger onScroll className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <StaggerItem key={item.id} className="h-full">
                  <CategoryCard category={item} />
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      )}
    </main>
  )
}
