# System Architecture, Database & API (`/api/v1`)

## Modular Monolith Structure (`src/`)
- `src/app/(public)/` — Public Marketplace (`/`, `/accommodation`, `/accommodation/search`, `/accommodation/[slug]`, `/how-it-works`, `/landlords`, `/about`, `/help`, `/faq`, `/contact`, `/legal/[policy]`).
- `src/app/(auth)/` — Authentication (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`).
- `src/app/student/`, `src/app/landlord/`, `src/app/admin/` — Role-gated portals (Phases 2.3–2.5).
- `src/app/api/v1/` — Versioned JSON REST API (`health`, `listings`, `listings/[slug]`, `pricing/quote`, `contact`, `auth/*`, plus portal endpoints in Phases 2.3–2.5).
- `src/modules/` — Pure domain logic & schemas (`locations`, `listings`, `bookings`, `pricing`, `auth`).
- `src/server/` — Transactional services & policies (`public-listing.service.ts`, `booking.service.ts`, `audit.service.ts`, `auth-policy.ts`).
- `src/lib/` — Prisma client, `scrypt` password hashing, DB-backed `HttpOnly` sessions, rate limiter, upload validation, `EmailLog` adapter, date/currency helpers, structured JSON logger.

## Database & Concurrency (`prisma/schema.prisma`)
23 normalized PostgreSQL models covering Users, Sessions, VerificationTokens, Student/Landlord Profiles, VerificationRecords, Properties (`streetAddressPrivate` isolated from `publicAreaSummary`, `timezone = 'Europe/Warsaw'`), Units (`inventoryCode`), Listings (`PUBLISHED` gate), ListingImages (`moderationStatus`), Amenities, AvailabilityBlocks, PricingRules (minor units), Bookings, BookingPriceSnapshots (immutable), BookingEvents (append-only), Payments (sandbox), SavedListings, ModerationReviews, Notifications, SupportCases, ContactInquiries, AuditLogs, EmailLogs, and PlatformSettings (`booking_hold_duration_hours`).

Double-booking prevention combines row-level `SELECT ... FOR UPDATE` unit locks inside Prisma transactions with a defense-in-depth PostgreSQL `EXCLUDE USING gist` constraint (`prisma/sql/booking_concurrency_constraints.sql`).
