import { Reveal } from "@/components/reveal"

// The title on top of every home section: small label, big title, short text.
export function SectionHeading({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-deep">{label}</span>
      <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">{title}</h2>
      <p className="mt-3 text-muted-foreground">{text}</p>
    </Reveal>
  )
}
