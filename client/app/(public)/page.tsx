import { Awareness } from "@/components/home/awareness"
import { Categories } from "@/components/home/categories"
import { Faq } from "@/components/home/faq"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { ServiceAreas } from "@/components/home/service-areas"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { getAreas, getCategories } from "@/lib/api"

// The home page. Categories and areas come from MongoDB, the other sections are fixed text.
export default async function HomePage() {
  const [categories, areas] = await Promise.all([getCategories(), getAreas()])

  return (
    <main>
      <Hero />
      <Categories categories={categories} />
      <WhyChooseUs />
      <HowItWorks />
      <Awareness />
      <ServiceAreas areas={areas} />
      <Faq />
    </main>
  )
}
