import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { AppError, toErrorResponse } from '@/lib/validation/errors';
import { calculateBookingQuote } from '@/modules/pricing/calculator';
import { PublicListingService } from '@/server/services/public-listing.service';

const quoteSchema = z.object({
  slug: z.string().min(1),
  unitId: z.string().min(1),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format'),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format'),
  guests: z.coerce.number().int().min(1).max(12),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = quoteSchema.parse(body);

    const { listing } = await PublicListingService.getPublishedBySlug(parsed.slug);
    if (!listing) {
      throw new AppError('NOT_FOUND', 404, 'Published listing not found.');
    }

    const unit = listing.units.find((u) => u.id === parsed.unitId);
    if (!unit) {
      throw new AppError('NOT_FOUND', 404, 'Selected unit was not found.');
    }

    if (parsed.guests > unit.maxGuests) {
      throw new AppError(
        'VALIDATION_ERROR',
        400,
        `This unit accommodates up to ${unit.maxGuests} guest(s).`,
      );
    }

    const quote = calculateBookingQuote({
      pricingModel: unit.pricing.pricingModel,
      currency: unit.pricing.currency,
      baseAmountMinor: unit.pricing.baseAmountMinor,
      utilitiesMinor: unit.pricing.utilitiesMinor,
      mandatoryChargesMinor: unit.pricing.mandatoryChargesMinor,
      depositMinor: unit.pricing.depositMinor,
      checkIn: parsed.checkIn,
      checkOut: parsed.checkOut,
      minStayDays: unit.pricing.minStayDays,
      maxStayDays: unit.pricing.maxStayDays,
    });

    return NextResponse.json({ quote });
  } catch (err) {
    return toErrorResponse(err);
  }
}
