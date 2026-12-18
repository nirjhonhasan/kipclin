import { CalendarCheck, CreditCard, Leaf, MapPinned, ShieldCheck, Smartphone } from "lucide-react"
import { Container } from "@/components/container"
import { Stagger, StaggerItem } from "@/components/stagger"
import { SectionHeading } from "@/components/home/section-heading"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"

const reasons = [
  { icon: Smartphone, title: "Easy online request", text: "Ask for a pickup in a few steps from your phone or computer." },
  { icon: CalendarCheck, title: "Pickup at your time", text: "Choose a date and a time slot that fits your day." },
  { icon: MapPinned, title: "Track every step", text: "See when your request is approved, scheduled and collected." },
  { icon: CreditCard, title: "Simple online payment", text: "Pay securely online after your waste is collected and weighed." },
  { icon: ShieldCheck, title: "Fair and clear price", text: "The fee comes from the real weight and the price of each category." },
  { icon: Leaf, title: "Real recycling", text: "Your waste is sorted, and recyclable material goes to recycling centers." },
]

// Section 3: why people should choose KipClin
export function WhyChooseUs() {
  return (
    <section className="bg-secondary/50 py-16 lg:py-24">
      <Container>
        <SectionHeading
          label="Why Choose Us"
          title="Waste collection you can trust"
          text="We keep every step simple, clear and fair, from the first request to the final recycling."
        />
        <Stagger onScroll className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title} className="h-full">
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                <CardContent className="flex flex-col gap-3">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <reason.icon className="size-6" />
                  </span>
                  <CardTitle className="font-heading text-lg">{reason.title}</CardTitle>
                  <CardDescription>{reason.text}</CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
