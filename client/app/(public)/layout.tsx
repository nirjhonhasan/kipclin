import { Navbar } from "@/components/navbar"

// Public pages have the navbar on top. (The footer will come later.)
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}
