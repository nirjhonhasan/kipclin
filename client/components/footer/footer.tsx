import Link from "next/link"
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { Container } from "@/components/container"
import { BackToTop } from "@/components/footer/back-to-top"
import { InstagramIcon, SocialIcon, socials } from "@/components/footer/social-icons"
import { Logo } from "@/components/logo"
import { Reveal } from "@/components/reveal"
import { Stagger, StaggerItem } from "@/components/stagger"
import { buttonVariants } from "@/components/ui/button"
import { getCategories } from "@/lib/api"
import { navLinks } from "@/lib/nav"
import { primaryButtonStyle } from "@/lib/styles"
import { cn } from "@/lib/utils"

// A link in a footer list. On hover a small lime line grows and the text slides.
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex h-9 items-center gap-0 text-white/70 transition-all duration-300 hover:gap-2 hover:text-primary">
      <span className="h-0.5 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-3" />
      {children}
    </Link>
  )
}

const contacts = [
  { icon: MapPin, text: "House 12, Road 5, Dhanmondi, Dhaka 1209" },
  { icon: Phone, text: "+880 1700-000000", href: "tel:+8801700000000" },
  { icon: Mail, text: "support@kipclin.com", href: "mailto:support@kipclin.com" },
  { icon: Clock, text: "Sat - Thu, 8:00 AM - 8:00 PM" },
]

// The footer: logo and text, quick links, category links (from MongoDB), contact, social links, policies, copyright.
export async function Footer() {
  const categories = (await getCategories()).slice(0, 6)

  return (
    <footer className="relative isolate mt-24 bg-ink text-white">
      {/* soft glow in the corner */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 size-96 rounded-full bg-highlight/10 blur-3xl" />
      </div>

      {/* call to action band */}
      <Container>
        <Reveal className="-translate-y-1/2">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-8 text-primary-foreground shadow-2xl shadow-primary/30 sm:flex-row sm:items-center lg:p-10">
            <div>
              <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Ready to clean up and recycle?</h2>
              <p className="mt-1 text-primary-foreground/80">Request a pickup in a few minutes. We come to you.</p>
            </div>
            <Link
              href="/dashboard/request-pickup"
              className={cn(buttonVariants(), primaryButtonStyle, "group h-12 bg-ink px-6 text-base text-primary hover:bg-ink/90")}
            >
              Request Waste Pickup
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </Container>

      <Container className="-mt-4 pb-10">
        <Stagger onScroll className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* logo, description, social links */}
          <StaggerItem className="lg:col-span-4">
            <Logo dark />
            <p className="mt-4 max-w-sm text-white/70">
              KipClin makes waste pickup simple. Request online, we collect from your door, and your waste is sorted and sent for recycling.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid size-11 place-items-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1.5 hover:rotate-6 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/40"
                >
                  <SocialIcon path={social.path} />
                </a>
              ))}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1.5 hover:rotate-6 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/40"
              >
                <InstagramIcon />
              </a>
            </div>
          </StaggerItem>

          {/* quick links */}
          <StaggerItem className="lg:col-span-2">
            <h3 className="font-heading text-lg font-semibold">Quick Links</h3>
            <ul className="mt-3 flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
              <li>
                <FooterLink href="/signin">Login</FooterLink>
              </li>
            </ul>
          </StaggerItem>

          {/* category links */}
          <StaggerItem className="lg:col-span-3">
            <h3 className="font-heading text-lg font-semibold">Waste Categories</h3>
            <ul className="mt-3 flex flex-col">
              {categories.map((category) => (
                <li key={category.id}>
                  <FooterLink href={`/waste-categories/${category.id}`}>{category.name}</FooterLink>
                </li>
              ))}
              {categories.length === 0 && (
                <li>
                  <FooterLink href="/waste-categories">All categories</FooterLink>
                </li>
              )}
            </ul>
          </StaggerItem>

          {/* contact details */}
          <StaggerItem className="lg:col-span-3">
            <h3 className="font-heading text-lg font-semibold">Contact Us</h3>
            <ul className="mt-3 flex flex-col gap-3">
              {contacts.map((contact) => (
                <li key={contact.text} className="group flex items-start gap-3 text-white/70">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <contact.icon className="size-4" />
                  </span>
                  {contact.href ? (
                    <a href={contact.href} className="pt-1.5 transition-colors hover:text-primary">
                      {contact.text}
                    </a>
                  ) : (
                    <span className="pt-1.5">{contact.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        {/* bottom bar: copyright, policies, back to top */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} KipClin. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-primary">
              Terms &amp; Conditions
            </Link>
            <BackToTop />
          </div>
        </div>
      </Container>
    </footer>
  )
}
