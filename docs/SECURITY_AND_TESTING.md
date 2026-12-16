# Security, Privacy & Testing Matrix

## Security & Privacy Controls
- **Passwords & Sessions**: `crypto.scrypt` with 16-byte random salt + `timingSafeEqual`; 256-bit opaque DB sessions (`SHA-256` hashed) in `HttpOnly; SameSite=Lax; Secure` cookies; revocation on logout and password reset.
- **RBAC & Anti-IDOR**: Server-side `auth-policy.ts` enforces role boundaries (`STUDENT`, `LANDLORD`, `MODERATOR`, `SUPPORT`, `FINANCE`, `SUPER_ADMIN`), resource ownership, and anti-self-moderation. Public registration strictly rejects staff roles.
- **Privacy Redaction (`FR-009` / `NFR-020` / `NFR-021`)**: Public DTOs never include `streetAddressPrivate`, landlord `legalName`, `email`, or `phone`. Passport scans and PESEL are explicitly excluded from MVP.
- **Uploads & Rate Limits**: Randomized storage keys, MIME/size checks rejecting executables (`AT-05`), sliding-window rate limits on auth and contact routes, security headers in `next.config.ts`.

## Verification Coverage (`AT-01` – `AT-18`)
- `src/modules/bookings/booking-engine.test.ts` — Interval overlap `[checkIn, checkOut)` across DST (`AT-08`) & booking state machine (`AT-10`).
- `src/modules/pricing/calculator.test.ts` — `PER_NIGHT`, `PER_MONTH` 30-day proration, `FIXED_STAY`, min/max stay, `PLN`/`EUR`, gated fee (`FR-049`).
- `src/lib/security/security-and-rbac.test.ts` — Password hashing (`AT-01`/`AT-02`), public role-escalation block, ownership & staff RBAC (`AT-03`), upload validation (`AT-05`), rate limiting.
- `src/server/services/public-listing.service.test.ts` — District/city/currency/guest filtering & sorting (`AT-06`), public DTO PII redaction (`AT-07`/`AT-16`), unpublished slug `404`.
