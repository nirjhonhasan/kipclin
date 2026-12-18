# 02. Architecture

## 1. Tech stack

| Area | Choice | Reason |
|---|---|---|
| Frontend | Next.js (App Router), TypeScript | Required; type safety |
| UI | Tailwind CSS, ShadCN UI, Motion, Recharts | Accessible components, subtle animation, charts |
| Forms | React Hook Form, Zod | Same validation style everywhere |
| Auth | Better Auth, MongoDB adapter, JWT plugin, admin plugin | Required; supports roles and Google |
| Backend | Node.js, Express, TypeScript, Mongoose | Required |
| Database | MongoDB Atlas | Hosted; supports transactions |
| Payment | Stripe Checkout (test mode) | Replaced SSLCommerz on 2026-12-18 because its site was down |
| AI | Google Gemini API, free tier | Chosen for this project |
| Images | imgbb (decided by the owner; the assignment suggests Cloudinary) | Profile photos are uploaded by a Next.js route using `IMGBB_API_KEY`. Cloudinary may replace it later |

## 2. System overview

```mermaid
flowchart LR
  U[Browser] --> N[Next.js app + Better Auth]
  U -->|Bearer JWT| E[Express API]
  N --> DB[(MongoDB)]
  E --> DB
  E --> S[Stripe]
  E --> G[Gemini API]
  E --> C[Cloudinary]
  N -.public keys.-> E
```

## 3. Responsibilities

**Next.js** renders pages, runs Better Auth (register, login, Google, sessions, JWT issue) and creates or disables Operator accounts.

**Express** owns all business data and rules: categories, areas, requests, fees, payments, recycling, notifications, statistics, uploads and AI.

## 4. Authentication flow

1. The user logs in through Better Auth on Next.js, which sets a session cookie.
2. The frontend asks Better Auth for a short-lived JWT (about 15 minutes) holding the user ID and role.
3. The frontend calls Express with `Authorization: Bearer <token>`.
4. Express verifies the signature with Better Auth's public keys (JWKS), and checks issuer, audience and expiry.
5. Express loads the user to confirm the account is still active, then checks role and ownership.

Step 5 means a deactivated Operator loses access at once, even with an unexpired token.

## 5. Account rules

- `role` cannot be sent by the client at registration; it defaults to CUSTOMER.
- The first Admin is created by a one-time script that reads credentials from environment variables.
- Operator creation, deactivation and deletion go through a Next.js server route that first checks for an Admin session.
- An Operator with any assigned request can only be deactivated.

## 6. Route protection

| Path | Allowed |
|---|---|
| `/dashboard/*` | Customer |
| `/operator/*` | Operator |
| `/admin/*` | Admin |

Visitors go to Sign in. A wrong role sees Access Denied. Next.js guards pages for user experience; **Express is the real security boundary**.

## 7. Folder structure

```
KipClin/
  docs/                  the project documents
  AGENTS.md              rules for AI coding agents
  README.md
  api/                   backend (Express API), has its own package.json
    .env                 secrets, never committed
    package.json         scripts and dependencies
    tsconfig.json        TypeScript settings
    src/app.ts           Express setup: middleware, routes, errors
    src/server.ts        entry point that starts the server
    src/config.ts        reads .env
    src/db.ts            MongoDB connection and indexes
    src/routes/          API routes, mounted at /api/v1
    src/modules/         one folder per feature: model, service, controller, route
    src/utils/           small shared helpers
  client/                frontend (Next.js), created later with its own package.json
```

## 8. API conventions

- Base path `/api/v1`, JSON bodies.
- Every response says whether it succeeded, with data or a readable error message.
- Lists accept `page`, `limit`, `search`, `sort` and filters.
- One central error handler; internal details are never sent to the client.

## 9. Security

CORS limited to the frontend URL (`CLIENT_URL`, already set up in `api/src/app.ts`), security headers, rate limits on AI and payment endpoints, server-side validation on every input, ownership checks on every record, secrets never committed.

## 10. Environment variables

| App | Names |
|---|---|
| client (`client/.env.local`) | `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`, `IMGBB_API_KEY`, `API_URL` (optional) |
| backend (`api/.env`) | `PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME` (default `kipclin`), `CLIENT_URL` (default `http://localhost:3000`), `SERVER_URL`, `AUTH_JWKS_URL`, `SSLCZ_STORE_ID`, `SSLCZ_STORE_PASSWORD`, `SSLCZ_IS_LIVE`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |

## 11. Deployment

Suggested: Vercel for the frontend, Render or Vercel for the backend, MongoDB Atlas for data. Payment is verified when the customer returns from Stripe, so no public URL is needed for it. (A Stripe webhook would need one; it is not built.)
