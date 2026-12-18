import type { Metadata, Viewport } from "next"
import { Inter, Poppins, Geist_Mono } from "next/font/google"

import "./globals.css"
import { MotionProvider } from "@/components/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

// Poppins for headings, Inter for normal text (only the weights we need)
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "KipClin | Smart Waste Collection & Recycling",
  description: "Request a waste pickup, pay online and track your recycling.",
  applicationName: "KipClin",
  openGraph: { title: "KipClin | Smart Waste Collection & Recycling", description: "Request a waste pickup, pay online and track your recycling.", siteName: "KipClin", type: "website" },
}

// the browser bar colour on phones
export const viewport: Viewport = { themeColor: "#A3E635" }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", inter.variable, poppins.variable, fontMono.variable, "font-sans")}
    >
      <body>
        {/* Light theme only for now (the UI plan has no dark colors) */}
        <ThemeProvider defaultTheme="light" enableSystem={false}>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
