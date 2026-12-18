import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"

// Temporary home page. The real sections come in the next step.
// <Reveal> makes each part fade in and slide up when it comes into view.
export default function HomePage() {
  return (
    <main>
      <Container className="py-16">
        <Reveal>
          <h1 className="font-heading text-4xl font-semibold">Welcome to KipClin</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-muted-foreground">The home page sections will come next.</p>
        </Reveal>
      </Container>
    </main>
  )
}
