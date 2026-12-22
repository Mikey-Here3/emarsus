# Kwartier (`kwartier.eu`)

A two-sided student living marketplace connecting international and exchange students in **Poland (Warsaw-first MVP, scalable across Poland & Europe)** with verified landlords and moderated student residences.

## Three Core Roles
1. **Student (`/student`)** — Search & filter by city, district, dates, and category; inspect transparent PLN & EUR pricing; shortlist stays; submit free booking requests; confirm accepted holds via sandbox demo.
2. **Landlord (`/landlord`)** — Complete manual Warsaw verification; create properties and separately bookable units; manage unit-level availability & pricing; submit listings for moderation; accept or decline requests.
3. **Admin & Operations (`/admin`)** — Role-separated staff portals (`MODERATOR`, `SUPPORT`, `FINANCE` [gated], `SUPER_ADMIN`) for provider verification, listing moderation, booking oversight, support cases, platform settings, and immutable audit logs.

## Technology Stack
- **Frontend & Backend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v400 
- **Design System:** Spotahome Light (`#fb6e44`, `#dfeefa`, `#ffffff`, `#f5f5f5`, `#0d0d0d`, `#d9d9d9`, light display + Poppins)
- **Motion:** GSAP (`ScrollTrigger`) + Framer Motion cubic-spline transitions (`prefers-reduced-motion` compliant)
- **Database & ORM:** PostgreSQL + Prisma ORM (with `FOR UPDATE` locking + PostgreSQL `EXCLUDE USING gist` concurrency protection)
- **Testing:** Vitest, Testing Library, Playwright

## Local Development 
```bash
pnpm install
cp .env.example .env
pnpm db:generate
pnpm dev
```

## Verification Commands
```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Documentation (`docs/`)
- [REQUIREMENTS_AND_TRACEABILITY.md](docs/REQUIREMENTS_AND_TRACEABILITY.md)
- [ARCHITECTURE_AND_DATABASE.md](docs/ARCHITECTURE_AND_DATABASE.md)
- [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- [SECURITY_AND_TESTING.md](docs/SECURITY_AND_TESTING.md)
- [IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md)
