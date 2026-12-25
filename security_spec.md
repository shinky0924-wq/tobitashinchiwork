# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants

1. **Default Deny**: All unmatched paths in Firestore are explicitly denied (`allow read, write: if false`).
2. **PII Isolation (`consultations`)**: Consultation documents contain applicant PII (`name`, `age`, `contact`, `message`). Only verified administrators (`isAdmin()`) may `get`, `list`, `update`, or `delete` consultation documents.
3. **Consultation Integrity**:
   - Creating a consultation requires a verified authenticated user, a valid document ID (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), strict key allowlisting (`name`, `age`, `contact`, `message`, `createdAt`, `status`, `source`), bounded string lengths, initial `status == 'unread'`, `source == 'website'`, and server timestamp `createdAt == request.time`.
   - Updating a consultation requires `isAdmin()`, strict validation (`isValidConsultation`), immutable `createdAt` and `source`, and explicit action-based `affectedKeys().hasOnly(['status'])`.
4. **CMS Public Read / Admin Write (`cms/blog` and `cms/site`)**:
   - Only the exact public document IDs `blog` and `site` may be fetched (`get`) publicly. Collection `list` on `/cms` is denied.
   - Writing (`create`, `update`, `delete`) to `/cms/blog` or `/cms/site` requires `isAdmin()`, strict key validation, and bounded payload types (`articles` list `<= 300`, `content` map).
5. **Trusted Admin Registry (`admins/{adminId}`)**:
   - Only verified admins (bootstrapped admin `shinky0924@gmail.com` with `email_verified == true` or existing `/admins/{uid}` document) can read or write `/admins/{adminId}`.
   - Self-assignment of admin roles by non-admins is strictly forbidden.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Shadow Field Injection on Consultation Create**:
   ```json
   { "name": "Hanako", "age": "22", "contact": "line123", "message": "Hello", "createdAt": "<serverTime>", "status": "unread", "source": "website", "isAdmin": true }
   ```
   Expected: `PERMISSION_DENIED` (blocked by `hasOnly`).

2. **Initial Status Tampering on Consultation Create**:
   ```json
   { "name": "Hanako", "age": "22", "contact": "line123", "message": "Hello", "createdAt": "<serverTime>", "status": "contacted", "source": "website" }
   ```
   Expected: `PERMISSION_DENIED` (create requires `status == 'unread'`).

3. **Client-Forged Timestamp on Consultation Create**:
   ```json
   { "name": "Hanako", "age": "22", "contact": "line123", "message": "Hello", "createdAt": "2020-01-01T00:00:00Z", "status": "unread", "source": "website" }
   ```
   Expected: `PERMISSION_DENIED` (must equal `request.time`).

4. **Oversized String DoW Attack on Consultation Create**:
   ```json
   { "name": "A".repeat(200), "age": "22", "contact": "line123", "message": "Hello", "createdAt": "<serverTime>", "status": "unread", "source": "website" }
   ```
   Expected: `PERMISSION_DENIED` (`name.size() <= 100`).

5. **ID Poisoning Attack**:
   Writing to `/consultations/${"a".repeat(200)}` or `/consultations/bad$id`
   Expected: `PERMISSION_DENIED` (`isValidId`).

6. **Unverified Email Admin Spoof**:
   User with `email: "shinky0924@gmail.com"` and `email_verified: false` reading `/consultations`
   Expected: `PERMISSION_DENIED` (`email_verified == true` enforced).

7. **Non-Admin PII Scrape (`get` & `list`)**:
   Authenticated non-admin calling `getDocs(collection(db, 'consultations'))`
   Expected: `PERMISSION_DENIED`.

8. **Self-Assigned Admin Escalation**:
   Non-admin creating `/admins/<theirUid>` with `{ "email": "attacker@example.com", "role": "admin", "createdAt": "<serverTime>" }`
   Expected: `PERMISSION_DENIED`.

9. **Non-Admin CMS Defacement**:
   Non-admin writing to `/cms/site` or `/cms/blog`
   Expected: `PERMISSION_DENIED`.

10. **CMS Arbitrary Document Injection**:
    Admin or user attempting to write `/cms/maliciousDoc`
    Expected: `PERMISSION_DENIED` (only `blog` and `site` match).

11. **Consultation Value Poisoning on Update**:
    Admin updating consultation `status` to `"invalid_status"` or `12345`
    Expected: `PERMISSION_DENIED` (`isValidConsultation` blocks invalid status/types).

12. **Consultation Immutable Field Mutation on Update**:
    Admin attempting to mutate `createdAt` or `source` during update
    Expected: `PERMISSION_DENIED` (`affectedKeys().hasOnly(['status'])` and immutability check).
