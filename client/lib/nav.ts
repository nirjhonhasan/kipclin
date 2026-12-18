// The links shown in the navbar (from the assignment: Home, About Us, Services, Categories)
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Categories", href: "/waste-categories" },
]

// Where the "Dashboard" link goes for each role
export function dashboardPath(role?: string) {
  if (role === "ADMIN") return "/admin/dashboard"
  if (role === "OPERATOR") return "/operator/dashboard"
  return "/dashboard"
}

// Where the "Profile" link goes for each role
export function profilePath(role?: string) {
  if (role === "ADMIN") return "/admin/profile"
  if (role === "OPERATOR") return "/operator/profile"
  return "/dashboard/profile"
}
