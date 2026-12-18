# AGENTS.md

Instructions for AI coding agents working on this project.

## Project

**KipClin** is a Smart Waste Collection & Recycling Platform with three roles: Customer, Operator and Admin. Features and business rules follow the assignment PDF in `docs/`.

## Working rules

1. Go step by step. Do only the step that was asked for.
2. Do not write code until the owner asks for it.
3. Keep the structure small. Create a file or folder only when it is needed; no empty placeholders.
4. The owner reviews each step before the next one starts.
5. Update the documents when a decision changes.

## Read before coding

| Document | Covers |
|---|---|
| [docs/01-requirements.md](docs/01-requirements.md) | features, business rules, approved decisions |
| [docs/02-architecture.md](docs/02-architecture.md) | stack, authentication, security, environment variables |
| [docs/03-database-design.md](docs/03-database-design.md) | collections and indexes |
| [docs/04-workflows.md](docs/04-workflows.md) | status changes and payment flow |
| [docs/05-api-design.md](docs/05-api-design.md) | endpoints and error codes |
| [docs/06-ui-plan.md](docs/06-ui-plan.md) | design and pages |
| [docs/07-development-plan.md](docs/07-development-plan.md) | build order and tests |

## Stack

TypeScript, Express 5, MongoDB (official `mongodb` driver), Better Auth, Next.js (App Router), Tailwind CSS, ShadCN UI, Stripe (Checkout, test mode), Google Gemini, Cloudinary.

## Current state

- Backend: all backend code is in the `api/` folder (own `package.json`). The APIs of [docs/05-api-design.md](docs/05-api-design.md) exist in `api/src/modules/<name>/`, connected in `api/src/routes/index.ts`. Data is saved in MongoDB Atlas (database `kipclin`, collections: users, categories, areas, recyclingCenters, requests, payments, notifications, counters). `api/src/utils/store.ts` wraps a collection with numeric ids; `api/src/db.ts` connects and creates indexes; `api/src/config.ts` reads `api/.env`.
- Login check: the website sends the Better Auth JWT (`client/lib/TokenFromServer.ts`, `TokenFromClient.ts`, Better Auth `jwt` plugin) as `Authorization: Bearer`. `api/src/utils/auth.ts` verifies it with the public keys at `CLIENT_URL/api/auth/jwks` (`jose`), and `api/src/routes/index.ts` allows `/customer` for CUSTOMER, `/operator` for OPERATOR (recycling centers also for ADMIN) and `/admin` for ADMIN. Requests, payments, notifications and stats are filtered by the user id from the token, so a new account starts empty. Admin notifications are still saved for sample admin id 3. `PATCH /me` answers 501: Better Auth saves the profile.
- Request rules for card payment: at least 5 kg in total per request (D12, `MIN_WEIGHT` in `request.service.ts`), category price at least BDT 15 per kg (D13, `MIN_PRICE` in `category.service.ts`), final fee at least BDT 70 (D8). The forms use `client/lib/rules.ts`. All requests were deleted on 2026-12-18 for a clean start.
- Payment uses Stripe Checkout embedded in our own page (decision D11; SSLCommerz was dropped): `POST /customer/requests/:id/pay` creates an `embedded_page` session and returns its client secret, the page `/dashboard/payments/checkout/[id]` shows the Stripe card form (`components/payments/stripe-checkout.tsx`), Stripe sends the customer to `/dashboard/payments/result`, and `POST /customer/payments/verify` reads the session from Stripe and marks PAID once. Keys: `STRIPE_SECRET_KEY` in `api/.env`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in `client/.env.local` (restart `next dev` after changing it). The minimum charge is BDT 70 (D8). AI assistant: `POST /ai/chat` (`api/src/modules/chat/`, Gemini through `@google/genai`, model `GEMINI_AI_MODEL`, customer only, 10 messages per minute) and the page `/dashboard/assistant` (`components/assistant/chat.tsx`, server action `askAssistant`). Placeholder that answers 501: `/uploads`.
- Operator create, update and delete belong to the future Next.js app.
- `package.json`, `tsconfig.json` and `.env` are in `api/`. `docs/`, `AGENTS.md` and `README.md` stay in the project root. The frontend is in `client/` (Next.js, created by the owner with ShadCN, its own `package.json`). CORS allows `CLIENT_URL`.
- Image uploads: the client route `client/app/api/upload/route.ts` sends images to imgbb with `IMGBB_API_KEY` (in `client/.env.local`, server only, logged-in users only, max 5 MB). The customer profile page is `/dashboard/profile` (photo, name, phone, password); everything under `/dashboard` needs a login (`client/app/dashboard/layout.tsx`).
- Secrets are in `api/.env` (`DB_USERNAME`, `DB_PASSWORD`, optional `PORT`, `DB_NAME`, `CLIENT_URL`); it is not committed.
- Admin dashboard: `/admin/dashboard` (approvals banner, cards, revenue, status, monthly, recycling, category, area and center charts, requests waiting for approval; layout allows ADMIN only; `/admin/stats` also returns toApprove, awaitingPayment and activeOperators). Sample requests are spread over 5 areas. Operator dashboard: `/operator/dashboard` (work queue, cards, charts, task list; layout `client/app/operator/layout.tsx` allows OPERATOR only; `/operator/stats` returns the work counts and recycling numbers for the logged-in operator). Customer dashboard: `/dashboard` (overview with cards and Recharts charts; sidebar shell in `client/components/dashboard/shell.tsx`, reusable for operator and admin). `/customer/stats` also returns amountDue, activeRequests, recyclable kg and monthly numbers. Sample data: categories (12, images are SVG files in `client/public/categories/`), 8 areas in Dhaka and 3 recycling centers stay in the database; prices (BDT 15 to 45 per kg; the minimum is BDT 15 per kg, D13), addresses and phone numbers are made up for development. The sample requests, SAMPLE payments, sample `users` and notifications were deleted on 2026-12-18, so dashboards show only real activity. Admin and operator dashboards count real accounts from the Better Auth `user` collection.
- Request pickup form: `/dashboard/request-pickup` (3 steps in one form: waste and weight, pickup details, review; reads `Object.fromEntries(new FormData(form).entries())`; sends through the server action `createPickupRequest` in `client/lib/actions.ts`, which posts to `/customer/requests` with the token). The waste photo per item is not in the form yet (imgbb).
- My Requests page: `/dashboard/requests` (cards with search, status filter, date sort and pages of 6; filters live in the address, `RequestFilters` reads them with FormData). Request details: `/dashboard/requests/[id]` (status timeline, items and fee, pickup details, recycling summary; another user's request gives 404). Cancel button: only while REQUESTED (`CancelRequest`, server action `cancelMyRequest`); after approval the page explains that only the operator or admin can cancel. Pay is not built.
- Admin requests: `/admin/requests` (table with search, status and payment filters, date sort, pages of 8) and `/admin/requests/[id]` (details, timeline and actions: approve and assign, reassign, reject with reason, cancel; `RequestActions` reads the forms with FormData and calls the server action `changeRequest`). Operators are real accounts: the API reads them from the Better Auth `user` collection (role OPERATOR, id is the text id from the token) and saves `operatorId` and `operatorName` on the request. Operators: `/admin/operators` (cards with counts, add operator with a one-time temporary password, make an operator from an existing customer (`components/admin/promote-customer.tsx`, route `app/api/admin/operators/promote`), activate, deactivate, delete only when unused) and `/admin/operators/[id]` (edit name and phone, statistics, assigned requests). They use the Next.js routes `client/app/api/admin/operators` (admin session checked in `client/lib/admin-operators.ts`); a deactivated operator is `banned: true`, cannot log in (hook in `client/lib/auth.ts`), and Express loads the user on every request (`api/src/utils/auth.ts`) so the old token stops working at once; role also comes from the database there. Admin categories: `/admin/categories` (cards with image, price and examples; add, edit, activate, deactivate, delete; image link or upload through `/api/upload`; a category used by a request is only deactivated). Admin forms call Express through the server action `adminCall` in `client/lib/actions.ts`. Admin service areas: `/admin/areas` (cards; add, edit, activate, deactivate, delete; an area used by a request is only deactivated; duplicate name and city is refused). Admin recycling centers: `/admin/recycling-centers` (cards with address and contact number; add, edit, activate, deactivate, delete; a center used by a processed item is only deactivated). All admin pages are built. Operator pages: `/operator/requests` (own assigned requests, search, filters, pages of 8), `/operator/requests/[id]` (next step by status: confirm pickup date and slot, record collected weights with optional notes and proof photo, record recycling per item, complete; actions go through the server action `operatorCall` in `client/lib/actions.ts`) and `/operator/recycling` (paid requests waiting for recycling, and completed ones). Cancel rule (D10): the customer only while REQUESTED; the assigned operator (APPROVED or SCHEDULED) and the admin (REQUESTED, APPROVED or SCHEDULED) until collection; `cancel(request, by)` in `api/src/modules/request/request.service.ts` also notifies the other people. The recycling step needs a PAID request, and payment is not built yet.
- Loading and error screens (GEN-04): `components/loading-screen.tsx`, `status-screen.tsx`, `error-screen.tsx`; `loading.tsx`, `error.tsx`, `not-found.tsx` in the root, `/dashboard`, `/admin`, `/operator`; `app/global-error.tsx`; `/unauthorized` (401, not logged in) and `/access-denied` (403, wrong role). The role guards in the three layouts redirect there (customer layout now needs role CUSTOMER). In this Next.js version the error file gets a `retry` prop (not `reset`).
- Mobile: every responsive grid has `grid-cols-1` first (see docs/06-ui-plan.md, Mobile layout rules); the request list is cards below 1280px.
- Images: all pictures use `components/safe-image.tsx` (Next.js `Image`). Our own files, imgbb (`i.ibb.co`) and Google profile photos are optimized (hosts in `client/next.config.ts`); a picture from any other website is shown unoptimized so the page never breaks. Do not use `<img>`.
- Customer payments page: `/dashboard/payments` (cards for amount due, total paid, all payments; requests waiting for payment; payment history from `GET /customer/payments`). The Pay button opens the checkout page. 
- Not started: authentication, payment, uploads, AI, createdAt and updatedAt fields, pagination for lists other than requests, the frontend pages (`client/` has the navbar, sign in, sign up, the home page, the footer, the waste category pages (`/waste-categories`, `/waste-categories/[id]`), `/services` (four services, categories from the API, how it works) and `/about` (mission, real counts of categories and areas, values, roles); both use `components/page-banner.tsx`; `/privacy-policy` and `/terms` (shared layout `components/legal-page.tsx`, numbered cards; the text is our own simple draft and the contact email is the sample footer value); the home page reads categories and areas from the API using `API_URL`, default `http://localhost:8000/api/v1`).

Keep this section up to date after each step.

## Commands

Run from the `api/` folder (`cd api`).

| Command | Purpose |
|---|---|
| `npm run dev` | run the server with restart on changes (port 8000) |
| `npm run typecheck` | check types |
| `npm run build` | type check only, because `tsconfig.json` sets `noEmit` |
| `npm start` | run the server; Node executes the TypeScript directly |

## Code conventions

- Module pattern: `<name>.model.ts`, `<name>.service.ts`, `<name>.controller.ts`, `<name>.route.ts`. Keep the code short and simple.
- ES modules. Relative imports include the `.ts` ending.
- Node runs the TypeScript directly in development, so avoid `enum`, `namespace` and constructor parameter properties.
- Use `import type` for type-only imports.
- API routes start with `/api/v1`; responses include `success`.

## Rules that must not break

- Secrets stay in environment variables and are never committed.
- Fees are calculated on the backend from prices saved on the request.
- A payment becomes PAID only after Express reads the Stripe session with the secret key and sees it paid.
- Request status and payment status are separate fields.
- Express checks role and ownership on every protected request.
- The AI assistant never invents records, payments or statistics.
