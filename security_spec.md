# Firebase Security Specification - ZenLock

## Data Invariants
1. A user can only access their own profile, schedule, apps, and themes.
2. `userId` in any document must match the creator's UID.
3. Timestamps should be server-generated (`request.time`).
4. Strict Mode status is a boolean.
5. Schedule times must be strings in HH:mm format.

## The Dirty Dozen Payloads (Rejection Targets)
1. **Identity Spoofing**: Attempt to update another user's profile.
2. **Ghost Property Injection**: Attempt to add `isAdmin: true` to a profile.
3. **ID Poisoning**: Attempt to use a 1MB string as a document ID.
4. **Invalid Type**: Set `isStrictMode` to "yes" (string) instead of boolean.
5. **Orphaned Write**: Create a schedule item for a non-existent user.
6. **Self-Promotion**: User tries to change their `role` or metadata fields.
7. **Timestamp Bypassing**: Providing a client-side `updatedAt`.
8. **PII Leakage**: Trying to read someone else's email via list query.
9. **Negative Values**: Setting a negative `usedTime` or `timeLimit`.
10. **State Skipping**: Manually setting a streak to 9999.
11. **Shadow Collections**: Creating documents in a non-whitelisted collection.
12. **Bypass Query**: Fetching all schedules without a `where` clause on `userId`.

## Test Runner Plan
- Test `create` and `update` for each collection.
- Test `list` queries to ensure relational integrity.
- Verify `isOwner()` checks.
