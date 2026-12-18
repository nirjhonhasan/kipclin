import { Container } from "@/components/container"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/home/section-heading"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const questions = [
  {
    question: "How do I request a pickup?",
    answer: "Create an account, open Request Pickup, choose your waste categories, estimated weight, address and time, then submit.",
  },
  {
    question: "How is the fee calculated?",
    answer:
      "The fee is the weight of each category multiplied by its price per kg. You see an estimate when you request, and the final fee after the operator weighs your waste.",
  },
  {
    question: "When do I pay?",
    answer: "You pay online after the waste is collected and the final fee is ready. If a payment fails, you can try again.",
  },
  {
    question: "Can I cancel a request?",
    answer: "Yes. You can cancel while your request is waiting, approved or scheduled. After collection it cannot be cancelled.",
  },
  {
    question: "Where do you collect?",
    answer: "We collect in the service areas listed on this page. If your area is not there yet, please check again later.",
  },
]

// Section 7 (extra): common questions, opens and closes with an animation
export function Faq() {
  return (
    <section className="bg-secondary/50 py-16 lg:py-24">
      <Container>
        <SectionHeading label="FAQ" title="Questions people ask" text="Quick answers about requests, fees and payment." />
        <Reveal className="mx-auto max-w-3xl">
          <Accordion className="gap-3">
            {questions.map((item) => (
              <AccordionItem
                key={item.question}
                value={item.question}
                className="rounded-xl bg-card px-5 ring-1 ring-foreground/10 transition-shadow hover:shadow-md not-last:border-b-0"
              >
                <AccordionTrigger className="py-4 text-base hover:no-underline">{item.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  )
}
