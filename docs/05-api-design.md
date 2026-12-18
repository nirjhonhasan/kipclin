# 05. API Design

Base path: `/api/v1`. Roles: **P** public, **C** Customer, **O** Operator, **A** Admin, **Any** logged in. See [architecture](02-architecture.md) for conventions.

## 1. Accounts

Register, login, Google, logout and token are provided by Better Auth under `/api/auth` on Next.js. These extra Next.js routes manage Operators:

| Method | Path | Role | Purpose |
|---|---|---|---|
| POST | `/api/admin/operators` | A | create with temporary password |
| PATCH | `/api/admin/operators/:id` | A | update, activate, deactivate |
| DELETE | `/api/admin/operators/:id` | A | delete if unused |

## 2. Express endpoints

### Profile and public data

| Method | Path | Role | Input or notes |
|---|---|---|---|
| GET, PATCH | `/me` | Any | name, phone, image |
| GET | `/categories` | P | active only |
| GET | `/categories/:id` | P | active only |
| GET | `/areas` | P | active only |

### Customer

| Method | Path | Input or notes |
|---|---|---|
| GET | `/customer/stats` | own numbers |
| POST | `/customer/requests` | items (category, weight, description, image), area, address, date, slot, instructions |
| GET | `/customer/requests` | search, status, sort, page |
| GET | `/customer/requests/:id` | own only |
| PATCH | `/customer/requests/:id/cancel` | only while REQUESTED |
| POST | `/customer/requests/:id/pay` | no amount accepted; returns the Stripe client secret for the embedded checkout, or `paid: true` if an earlier session was already paid |
| POST | `/customer/payments/verify` | body: `sessionId`; Express reads the session from Stripe, then marks PAID once |
| GET | `/customer/payments` | own only |
| GET | `/customer/payments/:id` | own only |

### Operator

| Method | Path | Input or notes |
|---|---|---|
| GET | `/operator/stats` | cards and chart data |
| GET | `/operator/requests` | assigned only |
| GET | `/operator/requests/:id` | assigned only |
| PATCH | `/operator/requests/:id/schedule` | date, slot |
| PATCH | `/operator/requests/:id/collect` | actual weight per item, proof, notes |
| PATCH | `/operator/requests/:id/items/:itemId/recycling` | weights, center, notes |
| PATCH | `/operator/requests/:id/complete` | all items processed |
| PATCH | `/operator/requests/:id/cancel` | only while APPROVED or SCHEDULED |
| GET | `/operator/recycling-centers` | active only |

### Admin

| Method | Path | Notes |
|---|---|---|
| GET | `/admin/stats` | all aggregations |
| GET, POST | `/admin/categories` | list, create |
| GET, PATCH, DELETE | `/admin/categories/:id` | delete rules apply |
| GET, POST | `/admin/areas` | list, create |
| PATCH, DELETE | `/admin/areas/:id` | delete rules apply |
| GET, POST | `/admin/recycling-centers` | list, create |
| PATCH, DELETE | `/admin/recycling-centers/:id` | delete rules apply |
| GET | `/admin/operators` | list |
| GET | `/admin/operators/:id` | details, requests, statistics |
| GET | `/admin/requests` | number, customer name, status, payment status |
| GET | `/admin/requests/:id` | details |
| PATCH | `/admin/requests/:id/approve` | operator ID |
| PATCH | `/admin/requests/:id/reassign` | operator ID |
| PATCH | `/admin/requests/:id/reject` | reason |
| PATCH | `/admin/requests/:id/cancel` | before collection |

### Payment callbacks, notifications, uploads, AI

| Method | Path | Role | Notes |
|---|---|---|---|
| GET | `/notifications` | Any | own only |
| PATCH | `/notifications/:id/read` | Any | own only |
| PATCH | `/notifications/read-all` | Any | own only |
| POST | `/uploads` | Any | JPEG, PNG or WebP, up to 2 MB |
| POST | `/ai/chat` | C | `message` (max 1000 characters) and `interactionId` of the last answer (empty for a new chat); answers `{reply, interactionId}`; 10 messages per minute for each user (429); Gemini errors answer 503 |

## 3. Error codes

| Code | Meaning |
|---|---|
| 400 | invalid input |
| 401 | missing or invalid token |
| 403 | wrong role or deactivated |
| 404 | not found, including another user's record |
| 409 | conflict, such as a disallowed status change or duplicate payment |
| 429 | too many requests |
| 500 | unexpected error |
| 502 | Stripe, Gemini or Cloudinary failed |
