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

Every data screen has loading, empty, error and success states. Every form shows field errors and disables its button while submitting.
