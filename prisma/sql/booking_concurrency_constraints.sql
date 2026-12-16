-- Defense-in-depth PostgreSQL concurrency constraint for ErasmusHousing.org
-- Prevents overlapping RESERVED_PENDING_PAYMENT or CONFIRMED bookings on the same unit
-- using half-open [checkIn, checkOut) date ranges (AT-08 / AT-09 / NFR-006).
-- Apply after initial Prisma table creation migration.

CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "Booking"
  ADD CONSTRAINT "booking_check_out_after_check_in"
  CHECK ("checkOut" > "checkIn");

ALTER TABLE "AvailabilityBlock"
  ADD CONSTRAINT "availability_end_after_start"
  CHECK ("endDate" > "startDate");

ALTER TABLE "Booking"
  ADD CONSTRAINT "booking_no_overlapping_active_unit_hold_or_confirmed"
  EXCLUDE USING gist (
    "unitId" WITH =,
    daterange("checkIn", "checkOut", '[)') WITH &&
  )
  WHERE ("status" IN ('RESERVED_PENDING_PAYMENT', 'CONFIRMED'));
