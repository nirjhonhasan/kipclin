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
- No login or role checks yet: fixed user ids 1 (customer), 2 (operator) and 3 (admin) stand in (those users must exist in the `users` collection), and the server listens on `localhost` only. Add authentication before any deployment.
- Placeholders that answer 501: payment (`pay` and SSLCommerz callbacks), `/uploads`, `/ai/chat`.
- Operator create, update and delete belong to the future Next.js app.
- `package.json`, `tsconfig.json` and `.env` are in `api/`. `docs/`, `AGENTS.md` and `README.md` stay in the project root. The frontend is in `client/` (Next.js, created by the owner with ShadCN, its own `package.json`). CORS allows `CLIENT_URL`.
- Secrets are in `api/.env` (`DB_USERNAME`, `DB_PASSWORD`, optional `PORT`, `DB_NAME`, `CLIENT_URL`); it is not committed.
- There is no sample data. Collections stay empty until data is added through the APIs.
- Not started: authentication, payment, uploads, AI, createdAt and updatedAt fields, pagination for lists other than requests, the frontend pages (`client/` has only the ShadCN starter).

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
