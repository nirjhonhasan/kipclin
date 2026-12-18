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

// The sidebar links of each dashboard (icons are added in the sidebar)
export const customerNav = [
  { label: "Overview", href: "/dashboard", icon: "overview" },
  { label: "Request Pickup", href: "/dashboard/request-pickup", icon: "pickup" },
  { label: "My Requests", href: "/dashboard/requests", icon: "requests" },
  { label: "Payments", href: "/dashboard/payments", icon: "payments" },
  { label: "AI Assistant", href: "/dashboard/assistant", icon: "assistant" },
  { label: "Profile", href: "/dashboard/profile", icon: "profile" },
]

export const operatorNav = [
  { label: "Overview", href: "/operator/dashboard", icon: "overview" },
  { label: "My Requests", href: "/operator/requests", icon: "requests" },
  { label: "Recycling", href: "/operator/recycling", icon: "recycling" },
  { label: "Profile", href: "/operator/profile", icon: "profile" },
]

export const adminNav = [
  { label: "Overview", href: "/admin/dashboard", icon: "overview" },
  { label: "Requests", href: "/admin/requests", icon: "requests" },
  { label: "Categories", href: "/admin/categories", icon: "categories" },
  { label: "Operators", href: "/admin/operators", icon: "operators" },
  { label: "Service Areas", href: "/admin/areas", icon: "areas" },
  { label: "Recycling Centers", href: "/admin/recycling-centers", icon: "centers" },
  { label: "Profile", href: "/admin/profile", icon: "profile" },
]
