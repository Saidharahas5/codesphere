# CodeSphere Security Specification (Phase 0 TDD)

## Data Invariants
1. **Strict User Isolation (Multi-User Separation):** All student progress (`/users/{userId}/private/profile`, `/users/{userId}/progress/workspace`, `/users/{userId}/codingTracks/{trackId}`, `/users/{userId}/quizResults/{quizId}`, `/users/{userId}/interviews/{interviewId}`) is strictly owned by `request.auth.uid == userId` with `request.auth.token.email_verified == true`. User A completing projects or coding challenges in any language MUST NEVER affect or expose User B's documents.
2. **PII Isolation:** `email` and personal academic details live strictly inside `/users/{userId}/private/profile` with zero `list` access and owner-only `get`, `create`, `update`.
3. **Immutable Ownership & Timestamps:** `uid` and `createdAt` are immutable once written; `createdAt` and `updatedAt` must match `request.time`.
4. **Strict Payload Boundaries:** No ghost fields (`keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update), bounded string lengths, regex-guarded IDs (`^[a-zA-Z0-9_\\-]+$`), and bounded arrays with element-type verification.
5. **Default Deny Catch-All:** Any collection or path not explicitly matched is denied for all reads and writes.

## The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read:** Unauthenticated client calls `get(/users/userA/private/profile)`.
2. **Cross-User Workspace Read:** Verified `userB` calls `get(/users/userA/progress/workspace)`.
3. **Cross-User Project Completion Spoof:** Verified `userB` writes `{ uid: "userA", completedProjectIds: ["proj_py_1"] }` to `/users/userA/progress/workspace`.
4. **Identity Spoofing on Own Path:** Verified `userB` creates `/users/userB/progress/workspace` with `uid: "userA"`.
5. **Unverified Email Write:** Signed-in user with `email_verified: false` writes to `/users/userA/private/profile`.
6. **Shadow / Ghost Field Injection (Create):** Verified `userA` creates `/users/userA/private/profile` with extra ghost field `isAdmin: true`.
7. **Shadow / Ghost Field Injection (Update):** Verified `userA` updates `/users/userA/progress/workspace` modifying `uid` or adding `bypassGate: true`.
8. **Path Variable ID Poisoning:** Verified `userA` creates `/users/userA/codingTracks/bad..id$hack` failing `^[a-zA-Z0-9_\\-]+$`.
9. **Resource Exhaustion (1MB String Attack):** Verified `userA` sets `targetRole` to a 500-character string exceeding `size() <= 120`.
10. **Array Type / Bound Poisoning:** Verified `userA` writes `completedProjectIds: [12345]` (non-string element) or `> 200` items.
11. **Timestamp Forgery:** Verified `userA` supplies a custom client `createdAt` or `updatedAt` instead of `request.time`.
12. **Cross-User List Query Scraping:** Verified `userB` queries `list` on `/users/userA/quizResults`.
