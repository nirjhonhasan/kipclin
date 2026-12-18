# KipClin

**Smart Waste Collection & Recycling Platform**

Households and businesses request waste pickups; a waste company approves, collects, charges and recycles.

**Status:** the backend API is built in `api/` and saves data in MongoDB. Login, payment, uploads, AI and the frontend (`client/`, created with ShadCN) are not built yet.

## Roles

Customer, Operator, Admin.

## Stack

Next.js, Express, MongoDB, Better Auth, SSLCommerz, Google Gemini, Cloudinary, TypeScript.

## Documents

1. [Requirements](docs/01-requirements.md)
2. [Architecture](docs/02-architecture.md)
3. [Database design](docs/03-database-design.md)
4. [Workflows](docs/04-workflows.md)
5. [API design](docs/05-api-design.md)
6. [UI plan](docs/06-ui-plan.md)
7. [Development plan](docs/07-development-plan.md)

## Setup

Backend: create `api/.env` with `DB_USERNAME`, `DB_PASSWORD` and optionally `PORT`, `DB_NAME` and `CLIENT_URL`. Then run from the `api` folder:

```
cd api
npm install
npm run dev
```

All environment variable names are listed in [Architecture](docs/02-architecture.md#10-environment-variables).

## Live links

| Item | Link |
|---|---|
| Frontend | to be added |
| Backend | to be added |
| Repository | to be added |

Demo credentials will be added at submission.
