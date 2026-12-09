# CareerToday Firestore Security Specification

## 1. Data Invariants
1. **Public Catalog vs. Admin Authorship**: `jobs` and `news` are publicly readable (`get` and `list`), while `create`, `update`, and `delete` require a verified CareerToday administrator (`isAdmin()`) whose `authorUid == request.auth.uid` on create and remains immutable on update.
2. **Admin Registry Isolation**: `admins` contains email addresses (PII) and authorization records. Only verified admins may `get`, `list`, `create`, or `delete` admin entries. Bootstrapped super-admin (`careertoday.com@gmail.com` with `email_verified == true`) is guaranteed access even before any `/admins` doc exists.
3. **Intake PII Isolation (`jobOrders`, `cvSubmissions`)**: Visitors can submit (`create`) recruitment consultation orders or candidate CVs with `status == "new"` and server-enforced `createdAt == request.time`, `updatedAt == request.time`. Reading, listing, updating status, or deleting intake records is strictly restricted to verified admins (`isAdmin()`).
4. **Strict Payload Boundaries & Temporal Integrity**: All document IDs match `^[a-zA-Z0-9_\\-]+$` (max 128 chars). Every string field has explicit `.size()` bounds, enums are allowlisted, unknown shadow keys are rejected via `hasOnly()`, `createdAt` is immutable on update, and `updatedAt == request.time`.
5. **Terminal State Locking**: Intake records (`jobOrders` with `status == 'closed'`, `cvSubmissions` with `status == 'archived'`) lock against non-admin modification (and admins retain explicit override capability).

## 2. The "Dirty Dozen" Attack Payloads
1. **Shadow Field Injection on Job Create**: `{ ...validJob, isVerified: true }` -> Rejected by `data.keys().hasOnly(...)`.
2. **Unverified Email Spoofing as Admin**: `request.auth.token.email == "careertoday.com@gmail.com"` with `email_verified == false` -> Rejected by `request.auth.token.email_verified == true`.
3. **Identity Spoofing on Job Create**: `authorUid: "someone-else"` != `request.auth.uid` -> Rejected by `data.authorUid == request.auth.uid`.
4. **Backdated Timestamp Attack**: `createdAt: "2020-01-01T00:00:00Z"` -> Rejected by `incoming().createdAt == request.time`.
5. **Oversized Description DoS**: `desc` length > 15,000 chars -> Rejected by `data.desc.size() <= 15000`.
6. **Document ID Poisoning**: `/jobs/very_long_id_over_128_chars...` or `/jobs/bad$id` -> Rejected by `isValidId(jobId)`.
7. **PII Leak Attempt on `cvSubmissions` List**: Anonymous or non-admin user querying `/cvSubmissions` -> Rejected by `allow list: if isAdmin()`.
8. **PII Leak Attempt on `jobOrders` Get**: Non-admin user reading `/jobOrders/{id}` -> Rejected by `allow get: if isAdmin()`.
9. **Intake Status Bypass on Create**: Visitor creating `/jobOrders/{id}` with `status: "closed"` -> Rejected by `incoming().status == 'new'`.
10. **Self-Promotion to Admin**: Non-admin user creating `/admins/{id}` with their own email -> Rejected by `allow create: if isAdmin()`.
11. **Immutable `createdAt` Mutation on Update**: Admin updating `/jobs/{id}` while altering `createdAt` -> Rejected by `incoming().createdAt == existing().createdAt`.
12. **Type Poisoning on Update**: Admin updating `/jobs/{id}` with `isHot: "yes"` (string instead of bool) -> Rejected by `isValidJob(incoming())`.
