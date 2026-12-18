import Link from "next/link"
import { Container } from "@/components/container"
import { buttonVariants } from "@/components/ui/button"

export default function CategoryNotFound() {
  return (
    <main className="py-24 text-center">
      <Container>
        <h1 className="font-heading text-3xl font-semibold">Category not found</h1>
        <p className="mt-2 text-muted-foreground">This category does not exist or is not available now.</p>
        <Link href="/waste-categories" className={`${buttonVariants()} mt-6 h-11 px-6`}>
          See all categories
        </Link>
      </Container>
    </main>
  )
}
