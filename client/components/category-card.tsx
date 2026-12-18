import Link from "next/link"
import { ArrowRight, Recycle } from "lucide-react"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import type { Category } from "@/lib/api"

// One waste category card. Used on the home page and on the Categories page.
// Every card has the same size and the same image shape.
export function CategoryCard({ category }: { category: Category }) {
  return (
    <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/30 hover:ring-primary">
      <div className="aspect-[4/3] overflow-hidden bg-secondary">
        {category.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={category.image}
            alt={category.name}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="grid size-full place-items-center text-deep">
            <Recycle className="size-12" />
          </div>
        )}
      </div>
      <CardContent className="flex flex-1 flex-col gap-2">
        <CardTitle className="font-heading text-lg">{category.name}</CardTitle>
        <CardDescription className="line-clamp-2">{category.description}</CardDescription>
        <Link href={`/waste-categories/${category.id}`} className="mt-auto inline-flex h-11 items-center gap-1 pt-2 font-medium text-deep">
          Learn More
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
        </Link>
      </CardContent>
    </Card>
  )
}
