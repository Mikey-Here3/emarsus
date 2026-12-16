import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { toErrorResponse } from '@/lib/validation/errors';
import { PublicListingService } from '@/server/services/public-listing.service';

const searchQuerySchema = z.object({
  city: z.string().trim().max(80).optional(),
  district: z.string().trim().max(80).optional(),
  q: z.string().trim().max(120).optional(),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  guests: z.coerce.number().int().min(1).max(12).optional(),
  propertyType: z
    .enum(['PRIVATE_ROOM', 'SHARED_ROOM', 'STUDIO', 'APARTMENT', 'STUDENT_RESIDENCE'])
    .optional(),
  amenity: z.string().trim().max(50).optional(),
  verifiedOnly: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  currency: z.enum(['PLN', 'EUR']).optional(),
  sort: z.enum(['recommended', 'price_asc', 'price_desc', 'newest']).optional(),
  page: z.coerce.number().int().min(1).max(100).optional(),
  pageSize: z.coerce.number().int().min(1).max(24).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const raw = Object.fromEntries(request.nextUrl.searchParams.entries());
    const parsed = searchQuerySchema.parse(raw);
    const result = await PublicListingService.searchPublished(parsed);
    return NextResponse.json(result);
  } catch (err) {
    return toErrorResponse(err);
  }
}
