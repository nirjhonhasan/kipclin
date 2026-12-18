import { Eye, Leaf, Scale, ShieldCheck, UserRound, Wrench } from "lucide-react"
import { Container } from "@/components/container"
import { CountUp } from "@/components/dashboard/count-up"
import { SectionHeading } from "@/components/home/section-heading"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { SectionLabel } from "@/components/section-label"
import { Stagger, StaggerItem } from "@/components/stagger"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { getAreas, getCategories } from "@/lib/api"

export const metadata = { title: "About Us | KipClin" }

const values = [
  { icon: Leaf, title: "Clean city", text: "We want less waste on the streets and in the landfill." },
  { icon: Scale, title: "Fair price", text: "The fee comes from the real weight. There are no hidden costs." },
  { icon: Eye, title: "Clear steps", text: "You can see every step of your request, from approval to recycling." },
]

const roles = [
  { icon: UserRound, title: "Customers", text: "Request a pickup, follow it, pay online and see how much of your waste was recycled." },
  { icon: Wrench, title: "Operators", text: "Collect the waste, weigh it and record what goes to recycling." },
  { icon: ShieldCheck, title: "Admins", text: "Approve requests, give them to operators and manage categories, areas and recycling centers." },
]

// The About Us page (PUB-07). The two numbers are real: they come from the database.
export default async function AboutPage() {
  const [categories, areas] = await Promise.all([getCategories(), getAreas()])

  return (
    <main>
      <PageBanner label="About Us" title="We make recycling easy" text="KipClin connects people who have waste with a team that collects it and sends it to recycling." />

      {/* mission and the two real numbers */}
      <section className="py-16 lg:py-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionLabel align="left">Our Mission</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">Less waste, more recycling</h2>
            <p className="mt-3 text-muted-foreground">
              Many families and offices do not know where to send their waste. KipClin gives them one simple place: ask for a pickup, and we collect, weigh, sort and recycle it.
            </p>
            <p className="mt-3 text-muted-foreground">
              We record every step, so you always know what happened to your waste and how much of it was recycled.
            </p>
          </Reveal>

          <Stagger onScroll className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { value: categories.length, label: "Waste categories" },
              { value: areas.length, label: "Service areas" },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <div className="rounded-2xl bg-ink p-8 text-center text-white transition-transform duration-300 hover:-translate-y-1.5">
                  <p className="font-heading text-5xl font-semibold text-primary"><CountUp value={item.value} /></p>
                  <p className="mt-2 text-white/70">{item.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* our values */}
      <section className="bg-secondary/50 py-16 lg:py-24">
        <Container>
          <SectionHeading label="Our Values" title="What we believe in" text="Three simple ideas guide everything we build." />
          <Stagger onScroll className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((value) => (
              <StaggerItem key={value.title} className="h-full">
                <Card className="group h-full text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <CardContent className="flex flex-col items-center gap-3">
                    <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <value.icon className="size-7" />
                    </span>
                    <CardTitle className="font-heading text-lg">{value.title}</CardTitle>
                    <CardDescription>{value.text}</CardDescription>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* who uses the platform */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading label="Who Is Here" title="Three roles, one team" text="Each person has their own dashboard and sees only what they need." />
          <Stagger onScroll className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <StaggerItem key={role.title} className="h-full">
                <div className="h-full rounded-2xl bg-card p-6 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:ring-2 hover:ring-primary">
                  <role.icon className="size-8 text-deep" />
                  <h3 className="mt-4 font-heading text-xl font-semibold">{role.title}</h3>
                  <p className="mt-2 text-muted-foreground">{role.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </main>
  )
}
