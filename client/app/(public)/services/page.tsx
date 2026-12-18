import { Calculator, Home, Recycle, Smartphone } from "lucide-react"
import { CategoryCard } from "@/components/category-card"
import { Container } from "@/components/container"
import { HowItWorks } from "@/components/home/how-it-works"
import { SectionHeading } from "@/components/home/section-heading"
import { PageBanner } from "@/components/page-banner"
import { Stagger, StaggerItem } from "@/components/stagger"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { getCategories } from "@/lib/api"

export const metadata = { title: "Services | KipClin" }

// What we do. These four services are always the same.
const services = [
  { icon: Home, title: "Home and office pickup", text: "Choose a date and a time slot. Our operator comes to your door and collects the waste." },
  { icon: Calculator, title: "Weighing and fair price", text: "We weigh your waste at pickup. You pay only for the real weight, at the price of each category." },
  { icon: Recycle, title: "Sorting and recycling", text: "Waste is sorted. Recyclable material goes to a recycling center and the rest is handled safely." },
  { icon: Smartphone, title: "Online tracking and payment", text: "See every step of your request online, and pay safely after the waste is collected." },
]

// The Services page (PUB-05): our services, then the kinds of waste we collect (from MongoDB through the API).
export default async function ServicesPage() {
  const categories = await getCategories()

  return (
    <main>
      <PageBanner label="Our Services" title="Waste collection made simple" text="We pick up, weigh, sort and recycle your waste. You request online and pay after collection." />

      {/* 1. the four services */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading label="What We Do" title="Four services, one platform" text="Everything you need to get rid of your waste in a clean and fair way." />
          <Stagger onScroll className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <StaggerItem key={service.title} className="h-full">
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <CardContent className="flex flex-col gap-3">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <service.icon className="size-6" />
                    </span>
                    <CardTitle className="font-heading text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.text}</CardDescription>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 2. the waste we collect: one card for each active category */}
      <section className="bg-secondary/50 py-16 lg:py-24">
        <Container>
          <SectionHeading label="Waste We Collect" title="Pick the waste you have" text="Each category has its own price per kg. Open a card to see what is accepted." />
          {categories.length === 0 ? (
            <p className="rounded-xl border border-dashed border-deep/30 p-10 text-center text-muted-foreground">No categories yet. Please check again soon.</p>
          ) : (
            <Stagger onScroll className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <StaggerItem key={category.id} className="h-full">
                  <CategoryCard category={category} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </Container>
      </section>

      {/* 3. the steps */}
      <HowItWorks />
    </main>
  )
}
