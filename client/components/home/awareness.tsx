import { Droplets, Layers, PackageOpen, Trash2 } from "lucide-react"
import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { Stagger, StaggerItem } from "@/components/stagger"

const tips = [
  { icon: Layers, title: "Separate your waste", text: "Keep paper, plastic, glass and metal apart from food waste." },
  { icon: Droplets, title: "Keep it clean and dry", text: "Empty and rinse bottles and cans. Wet paper cannot be recycled well." },
  { icon: PackageOpen, title: "Flatten boxes", text: "Flat boxes take less space, so we can carry more in one trip." },
  { icon: Trash2, title: "Reduce and reuse first", text: "The best waste is the waste you never make. Reuse bags and bottles." },
]

// Section 5: Recycling Awareness - simple habits that help
export function Awareness() {
  return (
    <section className="bg-ink py-16 text-white lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground">
            Recycling Awareness
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">Small habits make a clean city</h2>
          <p className="mt-3 max-w-lg text-white/70">
            Recycling starts at home. When waste is sorted well, more of it can become something new, and less of it ends in the
            landfill.
          </p>
        </Reveal>
        <Stagger onScroll className="grid gap-4 sm:grid-cols-2">
          {tips.map((tip) => (
            <StaggerItem key={tip.title} className="h-full">
              <div className="h-full rounded-xl bg-white/5 p-5 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:ring-primary">
                <tip.icon className="size-7 text-primary" />
                <h3 className="mt-3 font-heading font-semibold">{tip.title}</h3>
                <p className="mt-1 text-sm text-white/70">{tip.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
