import { Footer } from "@/components/footer/footer"
import { Navbar } from "@/components/navbar"

// Public pages have the navbar on top and the footer at the bottom.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}
