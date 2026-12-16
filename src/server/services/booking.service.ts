import { randomBytes } from 'crypto';
import { prisma } from '@/lib/database/prisma';
import { toUtcDateOnly } from '@/lib/utilities/dates';
import { AppError } from '@/lib/validation/errors';
import {
  assertValidBookingTransition,
  INVENTORY_BLOCKING_STATUSES,
} from '@/modules/bookings/state-machine';
import { calculateBookingQuote } from '@/modules/pricing/calculator';
import type { AuthenticatedUser } from '@/lib/security/session';
import { assertResourceOwnership } from '@/server/policies/auth-policy';

const FALLBACK_HOLD_HOURS = 48;

async function getConfiguredHoldHours(): Promise<number> {
  const setting = await prisma.platformSetting.findUnique({
    where: { key: 'booking_hold_duration_hours' },
  });
  if (
    setting &&
    typeof setting.valueJson === 'object' &&
    setting.valueJson !== null &&
    'hours' in setting.valueJson
  ) {
    const hours = Number((setting.valueJson as { hours: unknown }).hours);
    if (Number.isFinite(hours) && hours > 0 && hours <= 336) {
      return hours;
    }
  }
  return FALLBACK_HOLD_HOURS;
}

function generateBookingCode(): string {
  return `EH-${randomBytes(4).toString('hex').toUpperCase()}`;
}

/**
 * Core server-side Booking Engine (Master Prompt Section 13 / SRS FR-027–FR-035).
 */
export const BookingService = {
  /**
   * Student submits a booking request.
   * Does NOT block inventory; stores immutable BookingPriceSnapshot & append-only BookingEvent.
   */
  async createRequest(
    student: AuthenticatedUser,
    input: {
      listingId: string;
      unitId: string;
      checkIn: Date | string;
      checkOut: Date | string;
      guests: number;
      studentNote?: string;
    },
  ) {
    const checkIn = toUtcDateOnly(input.checkIn);
    const checkOut = toUtcDateOnly(input.checkOut);
    if (checkOut <= checkIn) {
      throw new AppError('VALIDATION_ERROR', 400, 'Check-out date must be after check-in date.');
    }

    const listing = await prisma.listing.findFirst({
      where: { id: input.listingId, status: 'PUBLISHED' },
      include: {
        property: { select: { landlordId: true } },
      },
    });

    if (!listing) {
      throw new AppError('NOT_FOUND', 404, 'Published listing not found.');
    }

    const unit = await prisma.unit.findFirst({
      where: { id: input.unitId, propertyId: listing.propertyId, isActive: true },
      include: {
        pricingRules: { where: { isActive: true }, orderBy: { createdAt: 'desc' }, take: 1 },
      },
    });

    if (!unit) {
      throw new AppError('NOT_FOUND', 404, 'Active unit not found for this listing.');
    }

    if (input.guests < 1 || input.guests > unit.maxGuests) {
      throw new AppError('VALIDATION_ERROR', 400, `Unit supports up to ${unit.maxGuests} guest(s).`);
    }

    const pricingRule = unit.pricingRules[0];
    if (!pricingRule) {
      throw new AppError('VALIDATION_ERROR', 400, 'Unit pricing is not currently configured.');
    }

    const quote = calculateBookingQuote({
      pricingModel: pricingRule.pricingModel,
      currency: pricingRule.currency,
      baseAmountMinor: pricingRule.baseAmountMinor,
      utilitiesMinor: pricingRule.utilitiesMinor,
      mandatoryChargesMinor: pricingRule.mandatoryChargesMinor,
      depositMinor: pricingRule.depositMinor,
      checkIn,
      checkOut,
      minStayDays: pricingRule.minStayDays,
      maxStayDays: pricingRule.maxStayDays,
    });

    // Check current availability on server (non-blocking request still rejects already-blocked dates)
    const [blockingBooking, manualBlock] = await Promise.all([
      prisma.booking.findFirst({
        where: {
          unitId: unit.id,
          status: { in: [...INVENTORY_BLOCKING_STATUSES] },
          checkIn: { lt: checkOut },
          checkOut: { gt: checkIn },
        },
        select: { id: true },
      }),
      prisma.availabilityBlock.findFirst({
        where: {
          unitId: unit.id,
          startDate: { lt: checkOut },
          endDate: { gt: checkIn },
        },
        select: { id: true },
      }),
    ]);

    if (blockingBooking || manualBlock) {
      throw new AppError('BOOKING_CONFLICT', 409, 'Selected dates are not available for this unit.');
    }

    return prisma.$transaction(async (tx) => {
      const booking = await tx.booking.create({
        data: {
          bookingCode: generateBookingCode(),
          unitId: unit.id,
          listingId: listing.id,
          studentId: student.id,
          landlordId: listing.property.landlordId,
          checkIn,
          checkOut,
          guests: input.guests,
          status: 'PENDING_HOST',
          studentNote: input.studentNote?.trim() || null,
          priceSnapshot: {
            create: {
              currency: quote.currency,
              pricingModel: quote.pricingModel,
              nights: quote.nights,
              baseRentMinor: quote.baseRentMinor,
              utilitiesMinor: quote.utilitiesMinor,
              mandatoryChargesMinor: quote.mandatoryChargesMinor,
              depositMinor: quote.depositMinor,
              platformFeeMinor: quote.platformFeeMinor,
              estimatedTotalMinor: quote.estimatedTotalMinor,
              calculationMeta: quote.calculationMeta,
            },
          },
          events: {
            create: [
              {
                actorId: student.id,
                fromStatus: null,
                toStatus: 'REQUESTED',
                reason: 'Student submitted booking request',
              },
              {
                actorId: student.id,
                fromStatus: 'REQUESTED',
                toStatus: 'PENDING_HOST',
                reason: 'Routed to landlord for review',
              },
            ],
          },
        },
        include: { priceSnapshot: true, events: true },
      });

      return booking;
    });
  },

  /**
   * Landlord accepts a booking request.
   * Serializes competing accepts via FOR UPDATE lock on the Unit row, re-checks overlaps,
   * and transitions to RESERVED_PENDING_PAYMENT with configurable holdExpiresAt.
   */
  async acceptByLandlord(landlord: AuthenticatedUser, bookingId: string, responseMessage?: string) {
    const holdHours = await getConfiguredHoldHours();

    return prisma.$transaction(async (tx) => {
      const existing = await tx.booking.findUnique({ where: { id: bookingId } });
      if (!existing) {
        throw new AppError('NOT_FOUND', 404, 'Booking request not found.');
      }

      assertResourceOwnership(landlord, existing.landlordId);
      assertValidBookingTransition(existing.status, 'RESERVED_PENDING_PAYMENT');

      // Row-level lock on Unit prevents concurrent overlapping holds (AT-09 / NFR-006)
      await tx.$queryRaw`SELECT id FROM "Unit" WHERE id = ${existing.unitId} FOR UPDATE`;

      const [overlappingBooking, overlappingBlock] = await Promise.all([
        tx.booking.findFirst({
          where: {
            id: { not: existing.id },
            unitId: existing.unitId,
            status: { in: [...INVENTORY_BLOCKING_STATUSES] },
            checkIn: { lt: existing.checkOut },
            checkOut: { gt: existing.checkIn },
          },
          select: { id: true },
        }),
        tx.availabilityBlock.findFirst({
          where: {
            unitId: existing.unitId,
            startDate: { lt: existing.checkOut },
            endDate: { gt: existing.checkIn },
          },
          select: { id: true },
        }),
      ]);

      if (overlappingBooking || overlappingBlock) {
        throw new AppError(
          'BOOKING_CONFLICT',
          409,
          'Cannot accept request because overlapping dates are already reserved or blocked.',
        );
      }

      const holdExpiresAt = new Date(Date.now() + holdHours * 3_600_000);

      const updated = await tx.booking.update({
        where: { id: existing.id },
        data: {
          status: 'RESERVED_PENDING_PAYMENT',
          holdExpiresAt,
          landlordResponse: responseMessage?.trim() || null,
          events: {
            create: {
              actorId: landlord.id,
              fromStatus: existing.status,
              toStatus: 'RESERVED_PENDING_PAYMENT',
              reason: `Landlord accepted request (${holdHours}h temporary hold)`,
              metadata: { holdExpiresAt: holdExpiresAt.toISOString(), holdHours },
            },
          },
        },
        include: { priceSnapshot: true, events: true },
      });

      return updated;
    });
  },

  /**
   * Scheduled background expiry job (AT-11 / FR-034 / NFR-008).
   * Transitions overdue RESERVED_PENDING_PAYMENT holds to EXPIRED and releases inventory.
   */
  async expireStaleHolds(now = new Date()): Promise<{ expiredCount: number; bookingIds: string[] }> {
    const stale = await prisma.booking.findMany({
      where: {
        status: 'RESERVED_PENDING_PAYMENT',
        holdExpiresAt: { lte: now },
      },
      select: { id: true },
    });

    const expiredIds: string[] = [];

    for (const item of stale) {
      await prisma.$transaction(async (tx) => {
        const current = await tx.booking.findUnique({ where: { id: item.id } });
        if (!current || current.status !== 'RESERVED_PENDING_PAYMENT') {
          return;
        }
        await tx.booking.update({
          where: { id: current.id },
          data: {
            status: 'EXPIRED',
            events: {
              create: {
                actorId: null,
                fromStatus: 'RESERVED_PENDING_PAYMENT',
                toStatus: 'EXPIRED',
                reason: 'Temporary reservation hold expired automatically',
              },
            },
          },
        });
        expiredIds.push(current.id);
      });
    }

    return { expiredCount: expiredIds.length, bookingIds: expiredIds };
  },
};
