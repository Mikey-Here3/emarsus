/**
 * Half-open date interval utilities: [checkIn, checkOut).
 * Overlap rule (SRS Section 9.1 / AT-08): A < D AND B > C.
 */

const MS_PER_DAY = 86_400_000;

export function toUtcDateOnly(input: Date | string): Date {
  const d = typeof input === 'string' ? new Date(input) : new Date(input.getTime());
  if (Number.isNaN(d.getTime())) {
    throw new Error('Invalid date provided');
  }
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

export function intervalsOverlap(
  aStart: Date | string,
  bEnd: Date | string,
  cStart: Date | string,
  dEnd: Date | string,
): boolean {
  const a = toUtcDateOnly(aStart).getTime();
  const b = toUtcDateOnly(bEnd).getTime();
  const c = toUtcDateOnly(cStart).getTime();
  const d = toUtcDateOnly(dEnd).getTime();

  if (b <= a || d <= c) {
    throw new Error('Interval end date must be strictly after start date');
  }

  return a < d && b > c;
}

export function countNights(checkIn: Date | string, checkOut: Date | string): number {
  const start = toUtcDateOnly(checkIn).getTime();
  const end = toUtcDateOnly(checkOut).getTime();
  if (end <= start) {
    throw new Error('Check-out date must be after check-in date');
  }
  return Math.round((end - start) / MS_PER_DAY);
}

export function formatWarsawDate(input: Date | string): string {
  const d = typeof input === 'string' ? new Date(input) : input;
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}
