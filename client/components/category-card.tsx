import Link from "next/link"
import { ArrowRight, Recycle } from "lucide-react"
import type { Category } from "@/lib/api"

// One waste category card. Used on the home page, the Categories page and "other categories".
// Every card has the same size, the same image shape and the same layout.
export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/waste-categories/${category.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/40 hover:ring-2 hover:ring-primary"
    >
      {/* image, with the price on top of it */}
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        {category.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={category.image}
            alt={category.name}
            className="size-full scale-105 object-cover transition-transform duration-500 group-hover:scale-125"
          />
        ) : (
          <div className="grid size-full place-items-center text-deep">
            <Recycle className="size-12" />
          </div>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-sm font-semibold text-primary shadow-md">
          BDT {category.pricePerKg} <span className="font-normal text-white/70">/ kg</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-xl font-semibold">{category.name}</h3>
        <p className="mt-2 line-clamp-2 text-muted-foreground">{category.description}</p>

        {/* the first examples, as small tags */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {category.acceptedExamples.slice(0, 2).map((example) => (
            <li key={example} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-deep">
              {example}
            </li>
          ))}
        </ul>

        <span className="mt-auto flex items-center justify-between border-t border-border pt-4 font-medium text-deep">
          Learn More
          <span className="grid size-9 place-items-center rounded-full bg-secondary transition-all duration-300 group-hover:translate-x-1 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight className="size-4" />
          </span>
        </span>
      </div>
    </Link>
  )
}
