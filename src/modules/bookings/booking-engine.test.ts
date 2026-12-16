import { describe, expect, it } from 'vitest';
import { countNights, intervalsOverlap } from '@/lib/utilities/dates';
import {
  assertValidBookingTransition,
  canTransitionBooking,
  isInventoryBlockingStatus,
} from '@/modules/bookings/state-machine';

describe('Date interval overlap rules [checkIn, checkOut) (AT-08)', () => {
  it('allows back-to-back check-out and check-in on the same day', () => {
    expect(intervalsOverlap('2026-10-01', '2026-10-15', '2026-10-15', '2026-11-01')).toBe(false);
    expect(intervalsOverlap('2026-10-15', '2026-11-01', '2026-10-01', '2026-10-15')).toBe(false);
  });

  it('detects partial, exact, and enclosing overlaps', () => {
    expect(intervalsOverlap('2026-10-01', '2026-10-15', '2026-10-14', '2026-10-20')).toBe(true);
    expect(intervalsOverlap('2026-10-01', '2026-10-15', '2026-10-01', '2026-10-15')).toBe(true);
    expect(intervalsOverlap('2026-10-01', '2026-10-30', '2026-10-10', '2026-10-12')).toBe(true);
  });

  it('counts nights accurately across Europe/Warsaw DST transition month', () => {
    // October 2026 contains Europe/Warsaw DST change on Oct 25
    expect(countNights('2026-10-20', '2026-10-30')).toBe(10);
  });

  it('rejects check-out equal to or before check-in', () => {
    expect(() => countNights('2026-10-15', '2026-10-15')).toThrow();
    expect(() => intervalsOverlap('2026-10-15', '2026-10-10', '2026-10-01', '2026-10-05')).toThrow();
  });
});

describe('Booking state machine (AT-10 / Section 13)', () => {
  it('does not block inventory for REQUESTED or PENDING_HOST', () => {
    expect(isInventoryBlockingStatus('REQUESTED')).toBe(false);
    expect(isInventoryBlockingStatus('PENDING_HOST')).toBe(false);
    expect(isInventoryBlockingStatus('RESERVED_PENDING_PAYMENT')).toBe(true);
    expect(isInventoryBlockingStatus('CONFIRMED')).toBe(true);
    expect(isInventoryBlockingStatus('EXPIRED')).toBe(false);
    expect(isInventoryBlockingStatus('CANCELLED')).toBe(false);
  });

  it('allows valid booking transitions', () => {
    expect(canTransitionBooking('REQUESTED', 'PENDING_HOST')).toBe(true);
    expect(canTransitionBooking('PENDING_HOST', 'RESERVED_PENDING_PAYMENT')).toBe(true);
    expect(canTransitionBooking('RESERVED_PENDING_PAYMENT', 'CONFIRMED')).toBe(true);
    expect(canTransitionBooking('RESERVED_PENDING_PAYMENT', 'EXPIRED')).toBe(true);
    expect(canTransitionBooking('CONFIRMED', 'COMPLETED')).toBe(true);
  });

  it('rejects invalid state transitions', () => {
    expect(() => assertValidBookingTransition('REQUESTED', 'CONFIRMED')).toThrow();
    expect(() => assertValidBookingTransition('EXPIRED', 'CONFIRMED')).toThrow();
    expect(() => assertValidBookingTransition('REJECTED', 'RESERVED_PENDING_PAYMENT')).toThrow();
    expect(() => assertValidBookingTransition('COMPLETED', 'CANCELLED')).toThrow();
  });
});
