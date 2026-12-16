# Requirements Baseline & Traceability (`EH-SRS-001` v1.0)

**Authority:** Master Development Prompt + `ErasmusHousing_Software_Requirements_Specification_SRS_v1.0.docx` (`EH-SRS-001`, 10 Dec 2026) + Product Owner approvals.

## Recorded Stack Resolution
- **SRS v1.0** referenced the legacy *StudentNest* stack (Laravel + React/Vite) as a draft pending licence audit (`OD-01`).
- **Approved Direction:** Clean-room **Next.js App Router + React + TypeScript + Tailwind CSS + PostgreSQL + Prisma ORM** with zero StudentNest code reuse, fulfilling 100% of `EH-SRS-001` MVP functional (`FR-001`–`FR-041`, `FR-049`, `FR-055`), UI (`UIR-01`–`UIR-12`), non-functional (`NFR-001`–`NFR-030`), and acceptance test (`AT-01`–`AT-18`) requirements.

## Approved MVP Scope
- **Geography:** Poland-first (Warsaw live MVP; Kraków, Wrocław, Gdańsk, Poznań & Europe structured for city-by-city expansion).
- **Roles:** Visitor, Student, Landlord, Moderator, Support, Finance (gated), Super Admin. (Agency portal deferred to Phase 3.)
- **Booking Engine:** Request does **not** block inventory → Landlord accept atomically locks unit (`RESERVED_PENDING_PAYMENT`) with configurable `booking_hold_duration_hours` → Sandbox payment confirmation (`CONFIRMED`) or automatic expiry (`EXPIRED`). Interval convention: `[checkIn, checkOut)`, overlap `A < D AND B > C`.
- **Currencies & Languages:** `PLN` & `EUR`; English-only MVP (i18n-ready).
- **Payments & Privacy Gates:** Sandbox payment demo only (no live payments, payouts, or deposit custody); **no passport scans or PESEL** collected in MVP (`NFR-021`); Student–Landlord messaging (`FR-038`) deferred from MVP.
