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
  APPROVED --> CANCELLED : Customer or Admin
  SCHEDULED --> CANCELLED : Customer or Admin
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
| Cancel | Customer or Admin | CANCELLED | the other parties |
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

## 4. SSLCommerz flow

```mermaid
sequenceDiagram
  participant C as Customer
  participant E as Express
  participant S as SSLCommerz
  C->>E: Pay Now (request ID only)
  E->>E: Check owner, status, not already paid
  E->>S: Create session (amount from database)
  S-->>E: Gateway page address
  E-->>C: Redirect to gateway
  C->>S: Pays
  S->>E: Success, fail or cancel callback, plus IPN
  E->>S: Validation API check
  S-->>E: Verified details
  E->>E: Match transaction, amount and currency
  E->>E: Mark PAID once
  E-->>C: Redirect to result page
```

Rules:

1. The browser never sends the amount.
2. A callback alone proves nothing; only the validation API result does.
3. Success callback and IPN may both arrive. The update applies only if the payment is not already processed.
4. A fail or cancel message never overwrites a PAID payment.
5. If a second session for the same request also succeeds, it is stored as DUPLICATE for a manual refund.
6. A verified payment for a PENDING record is accepted even if a fail or cancel message came first.
7. IPN cannot reach `localhost`. Test it on the deployed server or through a tunnel.

## 5. Recycling

1. Operator opens a PAID request from their own list.
2. For each category: recyclable kg, non-recyclable kg, center (optional), notes.
3. Backend checks that the two weights add up to the actual weight, and marks the item PROCESSED.
4. When every item is PROCESSED, the Operator can mark the request COMPLETED.

## 6. AI assistant

1. Customer sends a message with recent chat history.
2. Express adds a system instruction and the list of active categories.
3. Gemini replies; errors and rate limits become a friendly "try again shortly" message.

The instruction limits the assistant to waste and recycling topics and the platform's process. It tells the assistant it has no access to records, payments or statistics. No personal data is added to the prompt, and the screen asks users not to type any.
