# 06. UI Plan

## 1. Design direction

**Brand name:** KipClin, used in the logo, navbar, footer and page titles.

Clean and calm, with an environmental feel.

| Token | Value | Use |
|---|---|---|
| Primary | `#15803D` (green) | main buttons, links |
| Secondary | `#0F766E` (teal) | highlights, charts |
| Accent | `#F59E0B` (amber) | warnings, attention |
| Danger | `#DC2626` | destructive actions |
| Background | `#F7FAF8` | page |
| Text | `#0F172A` | body and headings |

**Fonts:** Poppins for headings, Inter for body. Body text is at least 16px.

**Consistency:** one button style set, equal card heights, fixed image ratio (4:3 for cards), one spacing scale, subtle Motion animations, and the current X logo if X is linked.

## 2. Layouts

| Layout | Contents |
|---|---|
| Public | navbar, page, footer, mobile menu |
| Auth | centered card |
| Dashboard | sidebar (drawer on mobile), top bar with notifications and profile, full-width content |

## 3. Pages

| Area | Routes |
|---|---|
| Public | `/`, `/about`, `/services`, `/waste-categories`, `/privacy`, `/terms` |
| Auth | `/login`, `/register` |
| Customer | `/dashboard`, `/dashboard/request-pickup`, `/dashboard/requests`, `/dashboard/requests/[id]`, `/dashboard/payments`, `/dashboard/assistant`, `/dashboard/profile` |
| Payment results | `/payment/success`, `/payment/fail`, `/payment/cancel` |
| Operator | `/operator/dashboard`, `/operator/requests`, `/operator/requests/[id]`, `/operator/recycling`, `/operator/profile` |
| Admin | `/admin/dashboard`, `/admin/categories`, `/admin/operators`, `/admin/areas`, `/admin/recycling-centers`, `/admin/requests`, `/admin/requests/[id]`, `/admin/profile` |
| Errors | 404, 500, `/unauthorized`, `/access-denied` |

Payment result pages only display what the server has confirmed.

## 4. Shared components

Stat card, data table with search, filter and pagination, status badge, status timeline, category card, confirmation dialog, image uploader, chart card, notification list, skeleton loaders, empty state.

## 5. Status badge colors

| Status | Color |
|---|---|
| REQUESTED | gray |
| APPROVED, SCHEDULED | blue |
| COLLECTED | teal |
| AWAITING_PAYMENT | amber |
| PAID, COMPLETED | green |
| REJECTED, CANCELLED | red |

Badges always show the text, not color alone.

## 6. Responsive rules

| Screen | Width | Behavior |
|---|---|---|
| Mobile | below 768px | one column, drawer menu, tables become cards |
| Tablet | 768 to 1023px | two columns |
| Desktop | 1024px and up | fixed sidebar, three or four columns |

No horizontal page scrolling.

## 7. States

Every data screen has loading, empty, error and success states. Every form shows field errors and disables its button while submitting.
