# 06. UI Plan

## 1. Design direction

**Brand name:** KipClin, used in the logo, navbar, footer and page titles.

**Feel:** clean, simple and lively. Three goals, in this order: **easy to use, fast, animated**.

- Lots of white space, flat surfaces, few borders and shadows.
- One main action on each screen section.
- No crowded layouts or decoration without a purpose.

### Colors: Fresh lime

| Token | Value | Use |
|---|---|---|
| Primary | `#A3E635` | main buttons, logo background, active items |
| Deep | `#3F6212` | links, outline buttons, icons, small headings |
| Ink | `#1A2E05` | text on Primary, logo pin |
| Soft | `#ECFCCB` | highlights, stat cards, borders |
| Accent | `#FACC15` | small highlights and attention |
| Background | `#FBFDF5` | page |
| Text | `#1C2414` | body and headings |
| Danger | `#DC2626` | destructive actions |

**Contrast rule:** text on Primary or Accent is always Ink. Never put white text on them, and never use them as text color on a light page; use Deep.

**Fonts:** Poppins for headings, Inter for body. Body text is at least 16px.

**Consistency:** one button style set, equal card heights, fixed image ratio (4:3 for cards), one spacing scale, and the current X logo if X is linked.

## Logo

![KipClin logo](assets/logo.svg)

A swept location pin (we pick up from your place), three recycle arrows (recycling) and a leaf (nature). Wordmark: "Kip" in Text color, "Clin" in Deep, Poppins.

[assets/logo.svg](assets/logo.svg) is the still version, for the browser tab and print. Check it at 16px when making the favicon; if it is unclear, drop the speed lines and leaf there.

| Motion | What moves | Timing |
|---|---|---|
| Drop and bounce | pin | 2.4s loop |
| Ripple | ring where the pin lands | 2.4s, with the bounce |
| Turn | recycle arrows | one turn in 6s |
| Speed lines | three lines, one after another | 1.2s loop |

- Full animation: home hero and loading screen only.
- Navbar and footer: still, animates on hover.

## Animation

Use plenty of motion, but it must never slow a task down.

| Where | Animation |
|---|---|
| Page change | short fade and slide up |
| Home sections | reveal once while scrolling |
| Cards | enter one after another; lift on hover |
| Buttons | small lift on hover, press effect on tap |
| Stat numbers | count up once |
| Status timeline | line fills to the current step |
| How It Works | simple moving illustrations |
| Menu, drawer, dialog | slide or fade |
| Success (request sent, paid) | animated check mark |
| Loading | skeletons, and the animated logo on first load |

- Interface feedback takes 150 to 300ms; scroll reveals up to 500ms.
- Forms and tables stay calm: no moving content while someone types or reads.
- Animate only `transform` and `opacity`.
- Respect the reduced-motion setting: loops stop and content appears at once.

## Speed

- Server Components by default; client code only where something is interactive.
- CSS for simple effects, Motion (lazy loaded) for the rest.
- `next/image` with fixed sizes; images below the fold load lazily.
- Self-host fonts with `next/font`, using only the weights needed.
- Load charts only on dashboard pages.
- Targets on mobile: main content under 2.5s, no layout jumping, Lighthouse performance 90 or more.

## Ease of use

- Plain words and clear button labels, such as "Request pickup".
- "Request pickup" is visible on every public page.
- The request form shows its steps and keeps what was typed when going back.
- Touch targets are at least 44px.
- Keyboard use works everywhere, with a visible focus ring.
- Every error says what to do next.

## Navbar

From the assignment (section 2.1): logo and brand name, Home, About Us, Services, Categories, Login and Register.

| User | Shows |
|---|---|
| Logged out | Login and Register buttons, public pages, and the "Request pickup" button |
| Logged in | no Login or Register; a Dashboard link (goes to the role's dashboard); the user's avatar and name; a dropdown with Profile and Logout |

Animations (Motion, loaded lazily): the navbar drops in when the page opens; the lime pill glides to the active link; the dropdown and the mobile menu open and close with fade and scale; mobile links appear one after another; the menu icon turns. Login and Register pages: the card and its fields appear one after another. All of it stops when the system asks for reduced motion.

## Home hero

From the assignment (section 4.1): heading, short description, banner image, **Request Waste Pickup** and **Explore Services** buttons. Request Waste Pickup goes to Login for visitors and to the request page for customers; Explore Services goes to `/services`.

The banner image is an SVG drawing (a bottle, paper and a can falling into a recycling bin), so no photo is needed. It can be replaced by a real photo later. Animation: the heading words slide up one by one and a lime line draws under "simple"; the picture grows in with a spring; items fall into the bin in a loop; leaves, the pin and sparkles float; two soft blobs drift in the background.

### Home page sections

1 Hero (fills the screen under the navbar), 2 Waste Categories (active categories from the API, equal cards, Learn More), 3 Why Choose Us, 4 How It Works (5 steps), 5 Recycling Awareness, 6 Service Areas (from the API), 7 FAQ. Sections 2 and 6 show a short message when the database has no data. Cards lift on hover, sections animate when scrolled into view.

### Services and About pages

Both start with a lime banner (`PageBanner`) and use cards that lift on hover and appear one by one when scrolled into view. **Services** (`/services`): four fixed services (home pickup, weighing and fair price, sorting and recycling, online tracking and payment), then one card for each active category from the API (same card as the categories page), then the five "How It Works" steps. **About Us** (`/about`): mission text with two counting numbers that come from the database (active categories and service areas), three values, and three roles (Customers, Operators, Admins). The "Request Waste Pickup" band of the footer closes both pages.

### Privacy Policy and Terms pages

`/privacy-policy` and `/terms` (the footer links use these addresses) share one layout, `LegalPage`: the lime banner, the date of the last update, and numbered cards that appear one by one and lift on hover. Privacy Policy: what we collect, how we use it, who can see it, payments (SSLCommerz, no card data stored), other services, safety, your choices, contact. Terms: using KipClin, accepted waste, how a request works, prices and fees, payment, cancelling, recycling results, our responsibility, changes. The text is a simple draft of our own; the contact email is the sample value from the footer.

### Section labels

The name above a section title (for example "Our Mission") is the `SectionLabel` component: small spaced capital letters in deep green with a lime line and a yellow dot on each side. The lines grow out from the text when the section comes into view. It has a left-aligned form (line on the left only) and a dark form for the dark sections. It replaces the old lime pill, and it is used by the page banner, the home sections and the About page.

### Footer

From the assignment: logo, short description, quick links, category links (from the API), contact details, social links (the X logo for X), Privacy Policy and Terms links, copyright. Extra: a lime "Request Waste Pickup" band on top and a Back to top button. Dark Ink background; links slide with a lime line on hover, social icons lift and turn lime, columns appear one by one on scroll. The address, phone and email are sample values.

### Customer dashboard overview

Dark sidebar (drawer on mobile), top bar with notification bell and account menu. The overview has a welcome banner (payment due alert), four counting number cards, a monthly activity area chart (switch between kg, spent and requests), next pickup card, status donut, waste by category bars, recycling rate meter and the 5 latest requests with progress bars. Charts use Recharts through the ShadCN chart component.

### Operator dashboard overview

Same frame as the customer dashboard with the operator menu (Overview, My Requests, Recycling, Profile). The overview has a work queue (to schedule, to collect, to process), four number cards, monthly collection bars, status donut, recyclable vs non-recyclable stacked bars, recycling rate meter, waste by category, kg per recycling center, and a task list that shows the next action for each request.

### Admin dashboard overview

Same frame with the admin menu (Overview, Requests, Categories, Operators, Service Areas, Recycling Centers, Profile). The overview has a control-room banner (to approve, awaiting payment, active operators), four number cards (revenue, requests, customers, waste), monthly revenue area chart, status donut, monthly collection bars, recycling rate meter, waste by category, waste by area, kg per recycling center, and the list of requests waiting for approval.

## 2. Layouts

| Layout | Contents |
|---|---|
| Public | navbar, page, footer, mobile menu |
| Auth | centered card |
| Dashboard | sidebar (drawer on mobile), top bar with notifications and profile, full-width content |

## 3. Pages

| Area | Routes |
|---|---|
| Public | `/`, `/about`, `/services`, `/waste-categories`, `/privacy-policy`, `/terms` |
| Auth | `/signin`, `/signup` (in the `(auth)` route group) |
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
| PAID, COMPLETED | green (darker than Primary, so it is not mistaken for a button) |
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

Every data screen has loading, empty, error and success states.

### Dashboard number cards
Each overview has the cards the assignment lists, built from the same stats endpoint (no new API):
- **Customer** (6): Total requests, Pending (REQUESTED), Scheduled, Completed, Total waste collected, Total amount paid.
- **Operator** (6): Total assigned, New assigned (APPROVED), Scheduled, Collected (picked up so far: COLLECTED, AWAITING_PAYMENT, PAID or COMPLETED), Completed, Total waste collected.
- **Admin** (9): Total customers, Total operators, Total requests, Pending (REQUESTED), Scheduled, Completed, Total waste collected, Total recycled waste, Total revenue.
The cards sit in 1, 2 or 3 columns by screen width, and the charts stay below them.

### Mobile layout rules
- Every grid that changes at `sm`, `md` or `lg` also has `grid-cols-1`; without it a wide child (chart, card form) makes the whole page wider than the phone.
- Chart cards and the Stripe form box have `min-w-0`.
- The request list is a table only from 1280px (`xl`); phones and tablets show one card for each request.
- The notification dropdown is a full-width panel below the top bar on phones and a 320px dropdown from `sm`.
- Checked at 320, 360, 768, 1024 and 1280px.

### AI Assistant
`/dashboard/assistant`: one chat card with example questions, message bubbles, a "Thinking..." state and an error message. The server action `askAssistant` calls `POST /ai/chat`.

### Make operator from a customer
`/admin/operators` has a second button, "Make operator from a customer": the admin searches the registered customers and confirms. The route `POST /api/admin/operators/promote` (admin only) changes the role on the server and ends the person's sessions, so they log in again as an operator.

### Checkout page
`/dashboard/payments/checkout/[id]`: our own payment page. Left: request summary (items, final fee, secure note). Right: Stripe's embedded card form. After paying, Stripe sends the customer to `/dashboard/payments/result`.

### Customer payments page
`/dashboard/payments`: three cards (amount due, total paid, all payments), a yellow box for requests that wait for payment, and the payment history with a status label. Pay button comes with SSLCommerz.

### Profile page (customer, operator, admin)
Same page for all roles (`components/profile/profile-view.tsx`). Banner: a dot grid where the dots turn lime around the mouse (like a torch), a soft glow follows the pointer, the title says "Hello, <first name>", and three glass chips (role, member since, days) float and move at different depths with the mouse (`Depth`). The left card stays still. The form cards get a soft lime spotlight that follows the mouse (`components/profile/mouse-effects.tsx`, mouse only). `components/avatar.tsx` shows a default avatar (person on a lime circle) when there is no photo or the photo link is broken.

### Category card
`components/category-card.tsx` (home, Categories page, other categories): smaller card, 4 per row on large screens (home shows 8). On hover it lifts, the picture zooms, a shine sweeps across, the round recycle badge turns and the Learn More button fills with lime. No mouse tracking or tilt.

### Loading and error screens (GEN-04)
- `components/loading-screen.tsx`: turning recycle ring, bouncing dots and shimmering boxes. Used by `loading.tsx` in `(public)`, `/dashboard`, `/admin` and `/operator` (the menu stays on screen).
- `components/status-screen.tsx`: one animated screen (floating icon, big code dropping in letter by letter, drifting blobs) for all messages. `compact` is used inside dashboards.
- 404: `app/not-found.tsx` and `not-found.tsx` in each dashboard. 500: `error.tsx` (uses `components/error-screen.tsx`, Try again button, only a short error code is shown) in the root and each dashboard, plus `app/global-error.tsx`.
- 401 `/unauthorized`: visitors who are not logged in. 403 `/access-denied`: logged in users who open another role's area. The `/dashboard`, `/admin` and `/operator` layouts redirect to them. Every form shows field errors and disables its button while submitting.
