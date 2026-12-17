# 03. Database Design

Every collection has `createdAt` and `updatedAt`. Money is BDT with 2 decimals; weight is in kg.

## 1. Relationships

```mermaid
erDiagram
  USER ||--o{ REQUEST : "creates (customer)"
  USER ||--o{ REQUEST : "handles (operator)"
  AREA ||--o{ REQUEST : "located in"
  CATEGORY ||--o{ REQUEST_ITEM : "snapshot of"
  REQUEST ||--|{ REQUEST_ITEM : contains
  REQUEST ||--o{ PAYMENT : "paid by"
  RECYCLING_CENTER |o--o{ REQUEST_ITEM : processes
  USER ||--o{ NOTIFICATION : receives
```

`REQUEST_ITEM` is embedded inside the request document, not a separate collection.

## 2. users (managed by Better Auth)

| Field | Notes |
|---|---|
| name, email | email is unique |
| phone | required before a pickup request |
| image | optional |
| role | CUSTOMER, OPERATOR or ADMIN |
| banned | true means deactivated |

Better Auth also keeps its own session, account, verification and key collections. Passwords are stored there, hashed.

## 3. categories

| Field | Notes |
|---|---|
| name | required, unique |
| description | required |
| image | required |
| acceptedExamples | list of text |
| pricePerKg | greater than 0 |
| isActive | true or false |

## 4. areas

name, city, description, isActive. The pair name + city is unique.

## 5. recyclingCenters

name, address, contactNumber (optional), isActive.

## 6. requests

| Field | Notes |
|---|---|
| requestNumber | unique, for example `WC-20261217-0001` |
| customer | user ID, plus a name and phone snapshot |
| operator | user ID, empty until approval |
| area | area ID, plus a name and city snapshot |
| address, instructions | instructions optional |
| preferredDate, preferredSlot | chosen by Customer |
| scheduledDate, scheduledSlot | confirmed by Operator |
| items | list, see below |
| estimatedFee, finalFee | backend calculated |
| status | see [workflows](04-workflows.md) |
| paymentStatus | UNPAID, PENDING, PAID, FAILED |
| collectionDate, collectionNotes, proofImage | recorded at collection |
| rejectionReason | required when rejected |
| history | status, time, who changed it |

**items** (one per selected category): categoryId, categoryName, categoryImage, unitPrice, estimatedWeight, description, wasteImage, actualWeight, recyclableWeight, nonRecyclableWeight, recyclingCenter, processingNotes, processingStatus (PENDING or PROCESSED).

Snapshots keep old requests correct after a category, price or area changes.

## 7. payments

| Field | Notes |
|---|---|
| request, customer | IDs |
| transactionId | our ID, unique |
| validationId, bankTransactionId | from SSLCommerz |
| amount, currency | from the saved final fee |
| method | card or wallet type reported by the gateway |
| status | PENDING, PAID, FAILED, CANCELLED, DUPLICATE |
| paidAt | set only after verification |
| gatewayResponse | verification result, without sensitive card data |

## 8. notifications

user, type, title, message, request (optional), isRead.

## 9. Indexes

| Collection | Index | Purpose |
|---|---|---|
| requests | requestNumber (unique) | search |
| requests | customer + createdAt | customer list |
| requests | operator + status | operator list |
| requests | status + paymentStatus + createdAt | admin filters |
| payments | transactionId (unique) | no double processing |
| payments | request (unique only where status is PAID) | one successful payment per request |
| notifications | user + isRead + createdAt | inbox |

## 10. Delete rules

| Record | If used | If unused |
|---|---|---|
| Category | deactivate | delete |
| Area | deactivate | delete |
| Recycling center | deactivate | delete |
| Operator | deactivate | delete |
| Request with collection or payment | keep | not applicable |
