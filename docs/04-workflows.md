# 04. Workflows

## 1. Request status

```mermaid
stateDiagram-v2
  [*] --> REQUESTED
  REQUESTED --> APPROVED : Admin approves and assigns
  REQUESTED --> REJECTED : Admin rejects
  APPROVED --> REJECTED : Admin rejects
  SCHEDULED --> REJECTED : Admin rejects
  APPROVED --> SCHEDULED : Operator confirms
  SCHEDULED --> APPROVED : Admin reassigns
  REQUESTED --> CANCELLED : Customer or Admin
  APPROVED --> CANCELLED : Operator or Admin
  SCHEDULED --> CANCELLED : Operator or Admin
  SCHEDULED --> COLLECTED : Operator records weights
  COLLECTED --> AWAITING_PAYMENT : System calculates fee
  AWAITING_PAYMENT --> PAID : Payment verified
  PAID --> COMPLETED : Operator completes
```

Any change not shown here is refused by the backend. COLLECTED and AWAITING_PAYMENT happen in one operation, and both are written to the history.

## 2. Who does what

| Step | Actor | Result | Notify |
|---|---|---|---|
| Submit | Customer | REQUESTED, UNPAID, prices saved | Admin |
| Approve and assign | Admin | APPROVED | Customer, Operator |
| Reject (with reason) | Admin | REJECTED | Customer, assigned Operator |
| Cancel while REQUESTED | Customer or Admin | CANCELLED | Admin (if the Customer cancels), Customer (if the Admin cancels) |
| Cancel while APPROVED or SCHEDULED | assigned Operator or Admin | CANCELLED | Customer, Admin (if the Operator cancels), assigned Operator (if the Admin cancels) |
| Schedule | Operator | SCHEDULED | Customer |
| Record collection | Operator | COLLECTED, then AWAITING_PAYMENT | Customer |
| Pay | Customer | PAID | Customer |
| Record recycling | Operator | items PROCESSED | none |
| Complete | Operator | COMPLETED | Customer, Admin |

## 3. Payment status

```mermaid
stateDiagram-v2
  [*] --> UNPAID
  UNPAID --> PENDING : session created
  PENDING --> PAID : verified
  PENDING --> FAILED : gateway failure
  PENDING --> UNPAID : customer cancels
  FAILED --> PENDING : retry
  FAILED --> PAID : late verification
  UNPAID --> PAID : verified after cancel message
```

## 4. Stripe flow

```mermaid
sequenceDiagram
  participant C as Customer
  participant E as Express
  participant S as Stripe
  C->>E: Pay Now (request ID only)
  E->>E: Check owner, status, not already paid
  E->>S: Create embedded Checkout Session (amount from database, BDT)
  S-->>E: client secret
  E-->>C: Our page /dashboard/payments/checkout/ID with the Stripe card form inside
  C->>S: Pays (test card)
  S-->>C: Back to /dashboard/payments/result?session_id=...
  C->>E: Verify (session ID only)
  E->>S: Get the session (secret key)
  S-->>E: payment_status, amount, request ID
  E->>E: Match owner, request and amount
  E->>E: Mark PAID once
  E-->>C: Result page
```

Rules:

1. The browser never sends the amount.
2. Coming back to our site proves nothing; only the session that Express reads from Stripe with the secret key does.
3. The update applies only if the payment is still PENDING, so verifying twice changes nothing.
4. A cancelled or failed payment record never overwrites a PAID payment, and a verified paid session is accepted even if the record was CANCELLED or FAILED before.
5. If a second session for the same request also gets paid, it is stored as DUPLICATE for a manual refund.
6. If the customer pays but never returns to the site, the next Pay click first checks the old PENDING sessions with Stripe. A paid one is accepted and no new session is made.
7. Starting a new payment marks older PENDING payments of that request as CANCELLED.
8. The card form is Stripe's embedded checkout inside our own page (publishable key `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, safe for the browser). Leaving the page without paying does nothing; the customer can come back and pay again.
9. Test card: 4242 4242 4242 4242, any future date, any CVC. Stripe needs at least 50 US cents (D8). A Stripe webhook is not built.

## 5. Recycling

1. Operator opens a PAID request from their own list.
2. For each category: recyclable kg, non-recyclable kg, center (optional), notes.
3. Backend checks that the two weights add up to the actual weight, and marks the item PROCESSED.
4. When every item is PROCESSED, the Operator can mark the request COMPLETED.

## 6. AI assistant

1. Customer sends a message with the id of the last answer. Gemini keeps the chat on its side (Interactions API, `ai.interactions.create` with `previous_interaction_id`).
2. Express adds a system instruction and the list of active categories.
3. Gemini replies; errors and rate limits become a friendly "try again shortly" message.
4. The model is `GEMINI_AI_MODEL` in `api/.env` (free tier: `gemini-3.5-flash-lite`). The key `GEMINI_API_KEY` stays on the server.

The instruction limits the assistant to waste and recycling topics and the platform's process. It tells the assistant it has no access to records, payments or statistics. No personal data is added to the prompt, and the screen asks users not to type any.
