import { Container } from "@/components/container"
import { PageBanner } from "@/components/page-banner"
import { Stagger, StaggerItem } from "@/components/stagger"

export type LegalSection = { title: string; text: string; points?: string[] }

// The layout of a legal page (Privacy Policy, Terms): a banner, then numbered cards that appear one by one.
export function LegalPage({ label, title, text, updated, sections }: { label: string; title: string; text: string; updated: string; sections: LegalSection[] }) {
  return (
    <main>
      <PageBanner label={label} title={title} text={text} />

      <section className="py-12 lg:py-16">
        <Container className="max-w-3xl">
          <p className="mb-6 text-center text-sm text-muted-foreground">Last updated: {updated}</p>
          <Stagger className="space-y-4">
            {sections.map((section, index) => (
              <StaggerItem key={section.title}>
                <article className="flex gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-primary sm:p-6">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-heading font-semibold text-primary-foreground">{index + 1}</span>
                  <div>
                    <h2 className="font-heading text-xl font-semibold">{section.title}</h2>
                    <p className="mt-2 text-muted-foreground">{section.text}</p>
                    {section.points && (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground marker:text-deep">
                        {section.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </main>
  )
}
