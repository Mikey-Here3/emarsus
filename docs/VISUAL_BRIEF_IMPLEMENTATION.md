# ErasmusHousing.org — Developer Visual Brief Implementation & Verification Document

**Source Authority:** `ErasmusHousing_Developer_Visual_Brief.pdf` (8 pages)  
**Brand Identity:** **ERASMUS HOUSING** (`ErasmusHousing.org` — *"Live the Erasmus dream."*)  
**Core Positioning:** Both a **student accommodation discovery platform** and a **student community**, balancing European institutional clarity with a welcoming, accessible, student-friendly atmosphere.

---

## 1. Global Visual Direction & Colour System

| Token | Hex | Role |
| :--- | :--- | :--- |
| **European Blue** | `#003399` | Brand header bar, key navigation, institutional anchors |
| **European Yellow** | `#FFCC00` | Sparingly used brand accent rule and subtle highlights |
| **Warm Ivory** | `#F6F4EC` | Page canvas & Trust and Benefits section background |
| **Friendly Green** | `#286C59` | Primary CTA buttons (`Find my home`, `Create a student post`), trust accents |
| **Deep Navy** | `#172B4D` | Primary headings and dark, high-contrast body text on light surfaces |
| **Card Surface** | `#FFFFFF` | Clean rounded cards with restrained borders and soft shadows |

### UI & Component Rules
- Clean modern sans-serif typography (`Manrope` / `Inter`) with clear hierarchy and dark readable text on light backgrounds.
- Small, consistent outline icons (`lucide-react`) — no mixed icon styles or oversized decorative graphics.
- Rounded cards, restrained shadows, generous whitespace, and mobile-first stacking with comfortable tap targets.
- Avoid luxury-real-estate styling and excessive decoration.

---

## 2. Agreed Homepage Architecture (Strict 6-Section Scope)

The homepage follows the exact agreed order and **ends strictly after Section 6 (Trust and Benefits)**. No Popular Cities section or extra homepage sections are included.

| Section | Title / Component | Implementation File |
| :--- | :--- | :--- |
| **01** | **Brand Header** (`#003399` strip separate from hero, `#FFCC00` bottom accent, `Find a Home · Community · Help`) | `src/components/layout/public-header.tsx` |
| **02** | **Hero Section** (Student photo with integrated `HOLA! / BONJOUR! / CIAO!` speech bubbles, exact headlines, dynamic Move-in Month search bar, `Find my home` CTA, first-screen Community invitation) | `src/components/marketplace/erasmus-hero.tsx` |
| **03** | **Featured Listings** (`Find a place to call home` / `Featured student accommodation`, 3-column desktop / 2-column tablet / 1-column mobile, `View details` on every card, sample data clearly labelled) | `src/app/(public)/page.tsx` + `src/components/marketplace/listing-card.tsx` |
| **04** | **Student Community** (`Your Erasmus community` / `Looking for a buddy? Post here.`, activity feed with avatar, title, category/city, time, excerpt, `View post →`, `Create a student post`, `Explore the community`, sample posts clearly labelled) | `src/components/marketplace/community-preview.tsx` + `src/app/(public)/community/page.tsx` |
| **05** | **How ErasmusHousing Works** (`From ‘Where to?’ to ‘I'm home!’`, 3 equal photo columns: `01 · THE EXCITEMENT`, `02 · THE HOME`, `03 · THE MEMORIES`, closing line *"Your adventure deserves a happy beginning."*) | `src/app/(public)/page.tsx` |
| **06** | **Trust and Benefits (Final Section)** (`Your Erasmus journey, supported at every step.`, Warm Ivory `#F6F4EC`, 2×2 grid: Personal assistance, Safer accommodation choices, Transparent pricing, 100% online discovery + *"Your confidence matters"* banner) | `src/app/(public)/page.tsx` |

---

## 3. Persistent Site-Wide Shortcuts

Mounted across all public pages via `src/components/layout/persistent-shortcuts.tsx`:
1. **Find me a home** — Opens a compact enquiry panel requesting **monthly budget** and **email**, submitting to `POST /api/v1/enquiry` with Zod validation and confirmation feedback.
2. **Meet your Erasmus people** — Compact shortcut linking directly to `/community`.
- Positioned bottom-right on desktop; compact and non-blocking on mobile so key controls are never covered.

---

## 4. Trust & Accuracy Compliance

- **Verification Badges:** Shown only when `provider.verified === true` on a listing.
- **No Fabricated Claims:** No invented student reviews, testimonials, unverified property-check promises, live card-payment claims, or official Erasmus+/ESN affiliation.
- **Sample Data Labelling:** Development fallback listings and sample community posts are explicitly labelled as **Sample data (development preview)** whenever live database inventory is not yet connected.
- **Dynamic Move-In Months:** Hero search dynamically computes the current month and the next 11 months at runtime so past months are never hard-coded.

---

## 5. Developer Handoff Verification Checklist

| Area | Requirement | Verification Status |
| :--- | :--- | :--- |
| **Layout** | Responsive desktop, tablet, and mobile layouts; clear spacing and readable contrast | Verified |
| **Navigation** | `Community` visible in main navigation and reachable from the first screen | Verified |
| **Hero** | Search fields work; move-in month is current/dynamic rather than hard-coded | Verified |
| **Listings** | Listing cards bind to `PublicListingService`; sample fallback clearly labelled | Verified |
| **Community** | Feed, post creation, and post detail/connect actions work on `/` and `/community` | Verified |
| **Persistent Shortcuts** | Budget + email enquiry submits to `POST /api/v1/enquiry`; community shortcut opens `/community` | Verified |
| **Trust Claims** | Verification and platform copy accurately reflect actual processes | Verified |
| **Scope** | Homepage ends strictly after Section 6 (Trust and Benefits) | Verified |
