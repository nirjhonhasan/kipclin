import { Container } from "@/components/container"

// Temporary home page. The real sections come in the next step.
export default function HomePage() {
  return (
    <main>
      <Container className="py-16">
        <h1 className="font-heading text-4xl font-semibold">Welcome to KipClin</h1>
        <p className="mt-3 text-muted-foreground">The home page sections will come next.</p>
      </Container>
    </main>
  )
}
