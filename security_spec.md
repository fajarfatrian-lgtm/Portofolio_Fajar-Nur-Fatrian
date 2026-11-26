# Firestore Security Specification

## 1. Data Invariants
1. Public portfolio content (`/portfolio/main` and its subcollections `experiences`, `skillCategories`, `educations`, `certifications`) is publicly readable so recruiters and visitors can browse the portfolio without signing in, while writes are strictly limited to verified admins (`fnurfatrian@gmail.com` or `nurfatrianfajar@gmail.com`).
2. Subcollections under `/portfolio/{portfolioId}` require the parent `/portfolio/{portfolioId}` document to exist (`exists(...)`) and `portfolioId == 'main'`.
3. `inquiries/{inquiryId}` contains PII (`senderEmail`, `senderName`, `organization`, `message`) and MUST NOT allow blanket reads or unauthenticated writes. Only verified signed-in users (`request.auth.token.email_verified == true`) can create an inquiry with `senderUid == request.auth.uid`, `status == 'new'`, and `createdAt == request.time`. Only the sender (`existing().senderUid == request.auth.uid`) or a verified admin can read/list inquiries.
4. All IDs must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` characters. All strings and arrays have strict `.size()` bounds. `createdAt` is immutable on updates and `updatedAt == request.time`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated write to `/portfolio/main` -> `PERMISSION_DENIED`
2. Authenticated non-admin write to `/portfolio/main` -> `PERMISSION_DENIED`
3. Unverified email admin spoof (`email_verified: false`) -> `PERMISSION_DENIED`
4. Shadow field injection (`isVerified: true`) on `/portfolio/main` -> `PERMISSION_DENIED`
5. Oversized string (`> 1000` chars) in `tagline` -> `PERMISSION_DENIED`
6. Invalid document ID (`../etc/passwd`) -> `PERMISSION_DENIED`
7. Client-forged `createdAt` timestamp on inquiry creation -> `PERMISSION_DENIED`
8. Identity spoofing (`senderUid != request.auth.uid`) on inquiry creation -> `PERMISSION_DENIED`
9. Non-sender authenticated user reading another user's inquiry -> `PERMISSION_DENIED`
10. Unbounded `list` query on `/inquiries` by non-admin without `senderUid` filter -> `PERMISSION_DENIED`
11. Inquiry created with pre-approved `status: 'reviewed'` -> `PERMISSION_DENIED`
12. Subcollection write under nonexistent `/portfolio/orphan/experiences/exp1` -> `PERMISSION_DENIED`
