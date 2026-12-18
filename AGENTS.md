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

TypeScript, Express 5, MongoDB (official `mongodb` driver), Better Auth, Next.js (App Router), Tailwind CSS, ShadCN UI, SSLCommerz, Google Gemini, Cloudinary.

## Current state

- Backend: all backend code is in the `api/` folder (own `package.json`). The APIs of [docs/05-api-design.md](docs/05-api-design.md) exist in `api/src/modules/<name>/`, connected in `api/src/routes/index.ts`. Data is saved in MongoDB Atlas (database `kipclin`, collections: users, categories, areas, recyclingCenters, requests, payments, notifications, counters). `api/src/utils/store.ts` wraps a collection with numeric ids; `api/src/db.ts` connects and creates indexes; `api/src/config.ts` reads `api/.env`.
- Login check: the website sends the Better Auth JWT (`client/lib/TokenFromServer.ts`, `TokenFromClient.ts`, Better Auth `jwt` plugin) as `Authorization: Bearer`. `api/src/utils/auth.ts` verifies it with the public keys at `CLIENT_URL/api/auth/jwks` (`jose`), and `api/src/routes/index.ts` allows `/customer` for CUSTOMER, `/operator` for OPERATOR (recycling centers also for ADMIN) and `/admin` for ADMIN. Requests, payments, notifications and stats are filtered by the user id from the token, so a new account starts empty. Admin notifications are still saved for sample admin id 3. `PATCH /me` answers 501: Better Auth saves the profile.
- Placeholders that answer 501: payment (`pay` and SSLCommerz callbacks), `/uploads`, `/ai/chat`.
- Operator create, update and delete belong to the future Next.js app.
- `package.json`, `tsconfig.json` and `.env` are in `api/`. `docs/`, `AGENTS.md` and `README.md` stay in the project root. The frontend is in `client/` (Next.js, created by the owner with ShadCN, its own `package.json`). CORS allows `CLIENT_URL`.
- Image uploads: the client route `client/app/api/upload/route.ts` sends images to imgbb with `IMGBB_API_KEY` (in `client/.env.local`, server only, logged-in users only, max 5 MB). The customer profile page is `/dashboard/profile` (photo, name, phone, password); everything under `/dashboard` needs a login (`client/app/dashboard/layout.tsx`).
- Secrets are in `api/.env` (`DB_USERNAME`, `DB_PASSWORD`, optional `PORT`, `DB_NAME`, `CLIENT_URL`); it is not committed.
- Admin dashboard: `/admin/dashboard` (approvals banner, cards, revenue, status, monthly, recycling, category, area and center charts, requests waiting for approval; layout allows ADMIN only; `/admin/stats` also returns toApprove, awaitingPayment and activeOperators). Sample requests are spread over 5 areas. Operator dashboard: `/operator/dashboard` (work queue, cards, charts, task list; layout `client/app/operator/layout.tsx` allows OPERATOR only; `/operator/stats` returns the work counts and recycling numbers for the logged-in operator). Customer dashboard: `/dashboard` (overview with cards and Recharts charts; sidebar shell in `client/components/dashboard/shell.tsx`, reusable for operator and admin). `/customer/stats` also returns amountDue, activeRequests, recyclable kg and monthly numbers. Sample data: categories (6, images are SVG files in `client/public/categories/`), 8 areas in Dhaka and 3 recycling centers stay in the database; prices, addresses and phone numbers are made up for development. The sample requests, SAMPLE payments, sample `users` and notifications were deleted on 2026-12-18, so dashboards show only real activity. Admin and operator dashboards count real accounts from the Better Auth `user` collection.
- Request pickup form: `/dashboard/request-pickup` (3 steps in one form: waste and weight, pickup details, review; reads `Object.fromEntries(new FormData(form).entries())`; sends through the server action `createPickupRequest` in `client/lib/actions.ts`, which posts to `/customer/requests` with the token). The waste photo per item is not in the form yet (imgbb).
- My Requests page: `/dashboard/requests` (cards with search, status filter, date sort and pages of 6; filters live in the address, `RequestFilters` reads them with FormData). Request details: `/dashboard/requests/[id]` (status timeline, items and fee, pickup details, recycling summary; another user's request gives 404). Cancel and pay are not built.
- Not started: authentication, payment, uploads, AI, createdAt and updatedAt fields, pagination for lists other than requests, the frontend pages (`client/` has the navbar, sign in, sign up, the home page, the footer and the waste category pages (`/waste-categories`, `/waste-categories/[id]`); the home page reads categories and areas from the API using `API_URL`, default `http://localhost:8000/api/v1`).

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
- A payment becomes PAID only after SSLCommerz server-side verification.
- Request status and payment status are separate fields.
- Express checks role and ownership on every protected request.
- The AI assistant never invents records, payments or statistics.
