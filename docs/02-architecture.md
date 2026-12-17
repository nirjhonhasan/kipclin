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
| Payment | SSLCommerz (sandbox) | Chosen for this project |
| AI | Google Gemini API, free tier | Chosen for this project |
| Images | Cloudinary | Suggested by the assignment |

## 2. System overview

```mermaid
flowchart LR
  U[Browser] --> N[Next.js app + Better Auth]
  U -->|Bearer JWT| E[Express API]
  N --> DB[(MongoDB)]
  E --> DB
  E --> S[SSLCommerz]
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

Visitors go to Login. A wrong role sees Access Denied. Next.js guards pages for user experience; **Express is the real security boundary**.

## 7. Folder structure

```
KipClin/             backend (Express API)
  src/app.ts         Express setup: middleware, routes, errors
  src/server.ts      entry point that starts the server
  src/routes/        API routes, mounted at /api/v1
  src/modules/       one folder per feature: model, service, controller, route
  docs/
  package.json       scripts and dependencies
  tsconfig.json      TypeScript settings
  README.md
```

The Next.js frontend will be a separate project folder with its own `package.json`.

## 8. API conventions

- Base path `/api/v1`, JSON bodies.
- Every response says whether it succeeded, with data or a readable error message.
- Lists accept `page`, `limit`, `search`, `sort` and filters.
- One central error handler; internal details are never sent to the client.

## 9. Security

CORS limited to the frontend URL, security headers, rate limits on AI and payment endpoints, server-side validation on every input, ownership checks on every record, secrets never committed.

## 10. Environment variables

| App | Names |
|---|---|
| frontend | `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_API_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` |
| backend | `PORT`, `MONGODB_URI`, `CLIENT_URL`, `SERVER_URL`, `AUTH_JWKS_URL`, `SSLCZ_STORE_ID`, `SSLCZ_STORE_PASSWORD`, `SSLCZ_IS_LIVE`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |

## 11. Deployment

Suggested: Vercel for the frontend, Render or Vercel for the backend, MongoDB Atlas for data. The server needs a public URL so SSLCommerz can reach it.
