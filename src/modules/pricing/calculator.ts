import { countNights } from '@/lib/utilities/dates';
import { AppError } from '@/lib/validation/errors';
import type { Currency, PricingModel } from '@prisma/client';

export interface PricingQuoteInput {
  pricingModel: PricingModel;
  currency: Currency;
  baseAmountMinor: number;
  utilitiesMinor: number;
  mandatoryChargesMinor: number;
  depositMinor: number;
  checkIn: Date | string;
  checkOut: Date | string;
  minStayDays?: number;
  maxStayDays?: number | null;
  /**
   * Platform fee remains gated at 0 until commercial commission policy (OD-05) is approved.
   */
  platformFeeMinor?: number;
}

export interface PricingQuoteResult {
  currency: Currency;
  pricingModel: PricingModel;
  nights: number;
  baseRentMinor: number;
  utilitiesMinor: number;
  mandatoryChargesMinor: number;
  depositMinor: number;
  platformFeeMinor: number;
  estimatedTotalMinor: number;
  calculationMeta: {
    partialMonthMethod: 'daily_proration_30';
    platformFeeGated: boolean;
    stayMonthsRatio?: number;
  };
}

/**
 * Authoritative server-side pricing calculator (Master Prompt Section 14 / SRS Section 9.4).
 * Uses integer minor units exclusively (grosze / eurocents) with half-up rounding.
 */
export function calculateBookingQuote(input: PricingQuoteInput): PricingQuoteResult {
  if (
    input.baseAmountMinor < 0 ||
    input.utilitiesMinor < 0 ||
    input.mandatoryChargesMinor < 0 ||
    input.depositMinor < 0
  ) {
    throw new AppError('VALIDATION_ERROR', 400, 'Pricing amounts cannot be negative.');
  }

  const nights = countNights(input.checkIn, input.checkOut);

  if (input.minStayDays && nights < input.minStayDays) {
    throw new AppError(
      'VALIDATION_ERROR',
      400,
      `Minimum stay for this unit is ${input.minStayDays} nights.`,
      { minStayDays: input.minStayDays, requestedNights: nights },
    );
  }

  if (input.maxStayDays && nights > input.maxStayDays) {
    throw new AppError(
      'VALIDATION_ERROR',
      400,
      `Maximum stay for this unit is ${input.maxStayDays} nights.`,
      { maxStayDays: input.maxStayDays, requestedNights: nights },
    );
  }

  let baseRentMinor = 0;
  let utilitiesMinor = input.utilitiesMinor;
  let stayMonthsRatio: number | undefined;

  if (input.pricingModel === 'PER_NIGHT') {
    baseRentMinor = input.baseAmountMinor * nights;
  } else if (input.pricingModel === 'PER_MONTH') {
    // Documented configurable strategy: 30-day pro-rata for partial months (OD-07)
    stayMonthsRatio = Number((nights / 30).toFixed(4));
    baseRentMinor = Math.round((input.baseAmountMinor * nights) / 30);
    utilitiesMinor = Math.round((input.utilitiesMinor * nights) / 30);
  } else {
    // FIXED_STAY
    baseRentMinor = input.baseAmountMinor;
  }

  // Platform fee gated at 0 unless explicitly approved & passed by commercial policy
  const platformFeeMinor = input.platformFeeMinor ?? 0;
  const estimatedTotalMinor =
    baseRentMinor + utilitiesMinor + input.mandatoryChargesMinor + input.depositMinor + platformFeeMinor;

  return {
    currency: input.currency,
    pricingModel: input.pricingModel,
    nights,
    baseRentMinor,
    utilitiesMinor,
    mandatoryChargesMinor: input.mandatoryChargesMinor,
    depositMinor: input.depositMinor,
    platformFeeMinor,
    estimatedTotalMinor,
    calculationMeta: {
      partialMonthMethod: 'daily_proration_30',
      platformFeeGated: platformFeeMinor === 0,
      ...(stayMonthsRatio !== undefined ? { stayMonthsRatio } : {}),
    },
  };
}
