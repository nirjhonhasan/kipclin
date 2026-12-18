import { ClipboardList, CreditCard, Recycle, ShieldCheck, Truck } from "lucide-react"
import { Container } from "@/components/container"
import { Stagger, StaggerItem } from "@/components/stagger"
import { SectionHeading } from "@/components/home/section-heading"

const steps = [
  { icon: ClipboardList, title: "Submit request", text: "Customer tells us the waste type, weight and address." },
  { icon: ShieldCheck, title: "Admin approves", text: "Admin checks the request and gives it to an operator." },
  { icon: Truck, title: "Operator collects", text: "The operator comes to your place and weighs the waste." },
  { icon: CreditCard, title: "Customer pays", text: "You pay the final fee online, in a safe way." },
  { icon: Recycle, title: "Sorted and recycled", text: "Waste is sorted and sent for recycling." },
]

// Section 4: the 5 steps of the process, each with a simple icon "illustration"
export function HowItWorks() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading label="How It Works" title="Five easy steps" text="From your request to recycling, this is what happens." />
        <Stagger onScroll className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {/* the line that joins the steps (large screens only) */}
          <div aria-hidden className="absolute top-10 right-[10%] left-[10%] hidden border-t-2 border-dashed border-primary lg:block" />
          {steps.map((step, index) => (
            <StaggerItem key={step.title} className="group relative flex flex-col items-center text-center">
              <div className="relative">
                <span className="grid size-20 place-items-center rounded-full bg-secondary text-deep ring-8 ring-background transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <step.icon className="size-9" />
                </span>
                <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-highlight text-sm font-bold text-ink">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
