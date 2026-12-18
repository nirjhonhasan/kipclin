// The links shown in the navbar
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Waste Categories", href: "/waste-categories" },
  { label: "About", href: "/about" },
]

// Where the "Dashboard" link goes for each role
export function dashboardPath(role?: string) {
  if (role === "ADMIN") return "/admin/dashboard"
  if (role === "OPERATOR") return "/operator/dashboard"
  return "/dashboard"
}
