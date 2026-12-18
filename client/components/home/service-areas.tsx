import { MapPin } from "lucide-react"
import { Container } from "@/components/container"
import { Stagger, StaggerItem } from "@/components/stagger"
import { SectionHeading } from "@/components/home/section-heading"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import type { Area } from "@/lib/api"

// Section 6 (extra): the areas where we collect, from MongoDB (through the API)
export function ServiceAreas({ areas }: { areas: Area[] }) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading label="Service Areas" title="Where we collect" text="Check that your area is on the list before you request a pickup." />

        {areas.length === 0 ? (
          <p className="rounded-xl border border-dashed border-deep/30 p-10 text-center text-muted-foreground">
            Service areas will appear here soon.
          </p>
        ) : (
          <Stagger onScroll className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.slice(0, 8).map((area) => (
              <StaggerItem key={area.id} className="h-full">
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <CardContent className="flex flex-col gap-2">
                    <span className="grid size-11 place-items-center rounded-full bg-secondary text-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <MapPin className="size-5" />
                    </span>
                    <CardTitle className="font-heading text-lg">{area.name}</CardTitle>
                    <p className="text-sm font-medium text-deep">{area.city}</p>
                    <CardDescription className="line-clamp-2">{area.description}</CardDescription>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </Container>
    </section>
  )
}
