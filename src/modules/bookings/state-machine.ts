import { AppError } from '@/lib/validation/errors';
import type { BookingStatus } from '@prisma/client';

/**
 * Explicit booking state machine (Master Prompt Section 13 / SRS Section 9.2 / AT-10).
 * Only transitions listed here are permitted.
 */
export const ALLOWED_BOOKING_TRANSITIONS: Record<BookingStatus, readonly BookingStatus[]> = {
  REQUESTED: ['PENDING_HOST', 'CANCELLED'],
  PENDING_HOST: ['RESERVED_PENDING_PAYMENT', 'REJECTED', 'CANCELLED', 'EXPIRED'],
  RESERVED_PENDING_PAYMENT: ['CONFIRMED', 'CANCELLED', 'EXPIRED'],
  CONFIRMED: ['COMPLETED', 'CANCELLED'],
  REJECTED: [],
  CANCELLED: [],
  EXPIRED: [],
  COMPLETED: [],
};

/**
 * States that actively block unit inventory (SRS Section 9.3 / Master Prompt Section 13).
 * REQUESTED and PENDING_HOST deliberately do NOT block availability.
 */
export const INVENTORY_BLOCKING_STATUSES: readonly BookingStatus[] = [
  'RESERVED_PENDING_PAYMENT',
  'CONFIRMED',
];

export function canTransitionBooking(from: BookingStatus, to: BookingStatus): boolean {
  return ALLOWED_BOOKING_TRANSITIONS[from].includes(to);
}

export function assertValidBookingTransition(from: BookingStatus, to: BookingStatus): void {
  if (!canTransitionBooking(from, to)) {
    throw new AppError(
      'INVALID_STATE_TRANSITION',
      409,
      `Booking cannot transition from ${from} to ${to}.`,
      { from, to },
    );
  }
}

export function isInventoryBlockingStatus(status: BookingStatus): boolean {
  return INVENTORY_BLOCKING_STATUSES.includes(status);
}
