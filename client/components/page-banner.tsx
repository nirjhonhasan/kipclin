import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { SectionLabel } from "@/components/section-label"

// The top banner of a public page: small label, big title and a short text.
export function PageBanner({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="bg-secondary/60 py-12 lg:py-16">
      <Container>
        <Reveal immediate className="mx-auto max-w-2xl text-center">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-3 text-muted-foreground">{text}</p>
        </Reveal>
      </Container>
    </section>
  )
}
