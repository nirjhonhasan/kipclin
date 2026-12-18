import Link from "next/link"
import { ArrowUpRight, Recycle } from "lucide-react"
import { SafeImage } from "@/components/safe-image"
import type { Category } from "@/lib/api"

// One waste category card. Used on the home page, the Categories page and "other categories".
// On hover (no mouse tracking): the card lifts, the picture zooms, a shine sweeps across,
// the recycle badge turns and the Learn More button fills with lime.
export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/waste-categories/${category.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/40 hover:ring-2 hover:ring-primary"
    >
      {/* image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
        {category.image ? (
          <SafeImage src={category.image} alt={category.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        ) : (
          <div className="grid size-full place-items-center text-deep">
            <Recycle className="size-12" />
          </div>
        )}
        {/* a white shine that sweeps across on hover */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/40 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

        {/* price */}
        <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-primary shadow-lg">
          BDT {category.pricePerKg} <span className="font-normal text-white/70">/ kg</span>
        </span>
      </div>

      {/* round badge that sits on the edge of the image and turns on hover */}
      <span aria-hidden className="relative z-10 -mt-5 mr-4 ml-auto grid size-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-card transition-transform duration-700 group-hover:rotate-[360deg]">
        <Recycle className="size-5" />
      </span>

      <div className="flex flex-1 flex-col px-5 pt-0 pb-5">
        <h3 className="-mt-4 pr-12 font-heading text-lg leading-snug font-semibold transition-colors group-hover:text-deep">{category.name}</h3>
        {/* a lime line that grows under the name on hover */}
        <span aria-hidden className="mt-2 block h-1 w-8 rounded-full bg-primary transition-all duration-500 group-hover:w-20" />
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{category.description}</p>

        {/* the first examples, as small tags */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {category.acceptedExamples.slice(0, 2).map((example) => (
            <li key={example} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-deep">
              {example}
            </li>
          ))}
        </ul>

        {/* the button fills with lime on hover */}
        <span className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="relative flex h-10 flex-1 items-center justify-between overflow-hidden rounded-full border border-deep/20 px-5 font-medium text-deep transition-colors duration-300 group-hover:border-primary">
            <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
            <span className="relative">Learn More</span>
            <ArrowUpRight className="relative size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </span>
      </div>

    </Link>
  )
}
