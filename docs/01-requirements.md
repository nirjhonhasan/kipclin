# 01. Requirements

**Project:** KipClin, a Smart Waste Collection & Recycling Platform
**Source:** [Assignment-10_CAT_0014.pdf](Assignment-10_CAT_0014.pdf). If this document and the PDF disagree, the PDF wins, except for the decisions listed in section 8.

## 1. Purpose

Households and businesses request waste collection online. A waste management company approves, collects, charges, sorts and recycles that waste.

## 2. Users

| Role | How the account is created | Main job |
|---|---|---|
| Customer | Public registration (email or Google) | Request pickups, pay, track history |
| Operator | Created by Admin only | Schedule, collect and process assigned requests |
| Admin | Secure one-time setup | Manage the whole platform |

## 3. Functional requirements

### Public website (PUB)

- [ ] PUB-01 Responsive navbar that changes with login state; Dashboard link goes to the role's dashboard
- [ ] PUB-02 Footer with logo, description, quick links, category links, contact details, social links, privacy policy, terms, copyright
- [ ] PUB-03 Home: hero, active categories, why choose us, how it works, recycling awareness, two extra sections
- [ ] PUB-04 Home extra sections: service areas, and frequently asked questions
- [ ] PUB-05 `/services` built from waste categories
- [ ] PUB-06 `/waste-categories` with details, accepted examples and price per kg
- [ ] PUB-07 About Us page
- [ ] PUB-08 Privacy Policy and Terms pages

### Authentication (AUTH)

- [ ] AUTH-01 Register with full name, email, password, phone
- [ ] AUTH-02 Log in with email and password, or Google
- [ ] AUTH-03 Public registration creates Customers only; nobody can change their own role
- [ ] AUTH-04 Admin created by a one-time setup script
- [ ] AUTH-05 Dashboards and private APIs protected by role
- [ ] AUTH-06 Express verifies a Bearer JWT on every protected request

### Customer (CUS)

- [ ] CUS-01 Overview cards, recent requests, status overview (own records only)
- [ ] CUS-02 Multi-step pickup request: categories, estimated weight (at least 5 kg in total, D12), pickup details, review, submit
- [ ] CUS-03 Request list with search, status filter, date sort
- [ ] CUS-04 Request details with status timeline and recycling summary
- [ ] CUS-05 Cancel only while REQUESTED (before the Admin approves). After approval the Customer cannot cancel
- [ ] CUS-06 Pay the final fee, retry after failure or cancel
- [ ] CUS-07 Payment history with details
- [ ] CUS-08 View and update profile (email cannot change)

### Operator (OPR)

- [ ] OPR-01 Overview cards and charts
- [ ] OPR-02 List of own assigned requests only
- [ ] OPR-03 Confirm pickup date and time slot
- [ ] OPR-04 Record actual weights, proof image and notes
- [ ] OPR-05 Record recyclable and non-recyclable weight per category
- [ ] OPR-06 Mark a request COMPLETED when every category is processed
- [ ] OPR-07 Cancel an assigned request while APPROVED or SCHEDULED (before collection)

### Admin (ADM)

- [ ] ADM-01 Overview cards and charts
- [ ] ADM-02 Category management
- [ ] ADM-03 Operator management (add a new operator, or make an existing customer an operator)
- [ ] ADM-04 Service area management
- [ ] ADM-05 Recycling center management
- [ ] ADM-06 Request list with search and filters
- [ ] ADM-07 Approve and assign, reject with reason, reassign, cancel

### Payment, AI and shared (PAY, AI, GEN)

- [ ] PAY-01 Stripe Checkout sessions created by Express (SSLCommerz was replaced, see D11)
- [ ] PAY-02 Server-side verification before anything becomes PAID
- [ ] PAY-03 No duplicate successful payment or transaction processing
- [x] AI-01 Gemini recycling assistant through an Express endpoint
- [x] AI-02 Chat screen with loading and error states
- [ ] GEN-01 In-app notifications
- [ ] GEN-02 Image upload with type and size checks
- [ ] GEN-03 Validation on both frontend and backend
- [x] GEN-04 Loading states, and 404, 500, unauthorized and access denied pages
- [ ] GEN-05 Works on mobile, tablet and desktop

### Challenges (CHL)

- [ ] CHL-01 Advanced search, sort, filter and pagination for Admin and Operator
- [ ] CHL-02 JWT verification, role middleware and resource ownership checks
- [ ] CHL-03 Aggregations: waste by category, recyclable totals, monthly collection, monthly revenue, area-wise, center performance, status distribution
- [ ] CHL-04 Extra payment and recycling validation

## 4. Business rules

1. Estimated fee = sum of (estimated kg × unit price saved on the request).
2. Final fee = sum of (actual kg × the same saved price). Only the backend calculates it.
3. Later price changes never affect existing requests.
4. Recyclable kg + non-recyclable kg = actual kg.
5. Only active categories, areas, operators and recycling centers can be newly selected.
6. Records that are in use are deactivated, not deleted.
7. Requests with collection or payment records are never deleted.
8. Request status and payment status are separate fields.
9. The AI never invents records, payments or statistics.

## 5. Quality requirements

- Secrets live only in environment variables.
- Passwords are hashed (handled by Better Auth).
- Tables are paginated.
- Destructive actions ask for confirmation.

## 6. Out of scope

Real-time WebSocket notifications, batch management, automated transport, recycling center integrations, email changes, AI image features.

## 7. Submission

Live frontend URL, live backend URL, GitHub repository URL, and demo credentials for Admin, Operator and Customer.

## 8. Decisions that fill gaps in the PDF

These are our own choices, approved on 2026-12-17. To change one, update it here first.

| # | Gap | Decision |
|---|---|---|
| D1 | No page to manage recycling centers | Add `/admin/recycling-centers` |
| D2 | Category form has no accepted examples | Add an "accepted examples" field |
| D3 | No payment status for a cancelled payment | Payment record is CANCELLED; the request returns to UNPAID |
| D4 | Google sign-up gives no phone number | Ask for it before the first pickup request |
| D5 | Time slots not defined | 09:00–12:00, 12:00–15:00, 15:00–18:00 |
| D6 | Currency not stated | BDT, rounded to 2 decimals |
| D7 | Reassignment after scheduling | Status returns to APPROVED and the schedule is cleared |
| D8 | Final fee below the gateway minimum | Stripe needs at least 50 US cents, about BDT 63. A total of 0 cannot be submitted; a total below BDT 70 is charged as BDT 70 (changed on 2026-12-18, it was BDT 10 for SSLCommerz) |
| D9 | Language and UI library | TypeScript and ShadCN UI |
| D10 | PDF does not say who may cancel after approval | Customer can cancel only while REQUESTED. After approval only the assigned Operator or the Admin can cancel, until the waste is collected (decided 2026-12-18) |
| D11 | SSLCommerz site is down | Payment uses Stripe Checkout (test mode), embedded in our own checkout page, instead. Same rules: Express creates the session from the saved fee, and a payment becomes PAID only after Express asks Stripe for the session and sees it paid (decided 2026-12-18) |
| D12 | Small requests cannot be paid by card | A request needs at least 5 kg in total (estimated weight of all its categories). The check is on the backend and in the form (decided 2026-12-18) |
| D13 | Price per kg must keep a request payable | A category price must be at least BDT 15 per kg, so 5 kg is at least BDT 75, above the BDT 70 card minimum of D8. Backend and admin form both check it (decided 2026-12-18) |
