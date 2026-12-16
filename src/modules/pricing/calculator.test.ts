import { describe, expect, it } from 'vitest';
import { calculateBookingQuote } from '@/modules/pricing/calculator';

describe('Pricing engine (Section 14 / SRS Section 9.4)', () => {
  it('calculates PER_NIGHT stays in EUR with gated platform fee at 0', () => {
    const quote = calculateBookingQuote({
      pricingModel: 'PER_NIGHT',
      currency: 'EUR',
      baseAmountMinor: 4500, // 45.00 EUR/night
      utilitiesMinor: 5000,
      mandatoryChargesMinor: 2500,
      depositMinor: 20000,
      checkIn: '2026-10-01',
      checkOut: '2026-10-11', // 10 nights
    });

    expect(quote.nights).toBe(10);
    expect(quote.baseRentMinor).toBe(45000);
    expect(quote.platformFeeMinor).toBe(0);
    expect(quote.calculationMeta.platformFeeGated).toBe(true);
    expect(quote.estimatedTotalMinor).toBe(45000 + 5000 + 2500 + 20000);
  });

  it('prorates PER_MONTH stays cleanly using 30-day partial-month strategy in PLN', () => {
    const quote = calculateBookingQuote({
      pricingModel: 'PER_MONTH',
      currency: 'PLN',
      baseAmountMinor: 300000, // 3,000.00 PLN/month
      utilitiesMinor: 30000, // 300.00 PLN/month
      mandatoryChargesMinor: 15000,
      depositMinor: 300000,
      checkIn: '2026-10-01',
      checkOut: '2026-11-15', // 45 nights = 1.5 months
      minStayDays: 30,
    });

    expect(quote.nights).toBe(45);
    expect(quote.baseRentMinor).toBe(450000);
    expect(quote.utilitiesMinor).toBe(45000);
    expect(quote.estimatedTotalMinor).toBe(450000 + 45000 + 15000 + 300000);
  });

  it('supports FIXED_STAY and enforces min/max stay limits', () => {
    const quote = calculateBookingQuote({
      pricingModel: 'FIXED_STAY',
      currency: 'EUR',
      baseAmountMinor: 220000,
      utilitiesMinor: 0,
      mandatoryChargesMinor: 10000,
      depositMinor: 50000,
      checkIn: '2026-10-01',
      checkOut: '2027-02-01',
      minStayDays: 90,
      maxStayDays: 180,
    });
    expect(quote.baseRentMinor).toBe(220000);
    expect(quote.estimatedTotalMinor).toBe(280000);

    expect(() =>
      calculateBookingQuote({
        pricingModel: 'PER_MONTH',
        currency: 'PLN',
        baseAmountMinor: 300000,
        utilitiesMinor: 0,
        mandatoryChargesMinor: 0,
        depositMinor: 0,
        checkIn: '2026-10-01',
        checkOut: '2026-10-15',
        minStayDays: 30,
      }),
    ).toThrow(/Minimum stay/);
  });
});
