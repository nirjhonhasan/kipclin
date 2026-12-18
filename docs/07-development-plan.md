# 07. Development Plan

Build in this order. Finish and test each phase before starting the next. IDs refer to [requirements](01-requirements.md).

| Phase | Work | Done when |
|---|---|---|
| 0. Setup | Git, GitHub repository, backend and frontend projects, database, accounts for Google, Cloudinary, Stripe test account and Gemini | both apps run locally; no secrets in Git |
| 1. Authentication | AUTH-01 to 06, Admin setup script, role guards | each role reaches only its own area |
| 2. Admin data | ADM-02 to 05, image upload | Admin can manage categories, operators, areas, centers |
| 3. Public site | PUB-01 to 08 | pages show live category data on all screen sizes |
| 4. Requests | CUS-02 to 05, ADM-06 and 07, notifications | a request goes from REQUESTED to APPROVED or REJECTED |
| 5. Collection | OPR-02 to 04, final fee | a request reaches AWAITING_PAYMENT with the correct amount |
| 6. Payment | CUS-06 and 07, PAY-01 to 03 | sandbox success, fail, cancel and repeat callbacks behave correctly |
| 7. Recycling | OPR-05 and 06 | a request reaches COMPLETED |
| 8. Dashboards | CUS-01, OPR-01, ADM-01, CHL-03 | numbers match database records |
| 9. AI assistant | AI-01 and 02 | answers, loading and errors work |
| 10. Polish | GEN-04 and 05, search and pagination review | no broken layouts |
| 11. Deploy | hosting, production settings, demo accounts | live URLs pass the full workflow |

Deploy a basic version at the end of phase 1, so hosting and login problems show up early.

## Working habits

- One feature per branch, with small commits and clear messages.
- Update these documents first when a decision changes.
- Never commit `.env` files.

## Must-pass tests

1. A Customer cannot open Admin or Operator pages or APIs.
2. A Customer cannot read another Customer's request or payment.
3. An Operator cannot change another Operator's request.
4. Registration cannot create an Admin or Operator.
5. A price change does not alter existing requests.
6. Disallowed status changes are refused.
7. A forged success callback does not mark anything PAID.
8. A repeated callback does not create a second payment.
9. Recycling weights that do not add up are refused.
10. A deactivated Operator is blocked at once.
