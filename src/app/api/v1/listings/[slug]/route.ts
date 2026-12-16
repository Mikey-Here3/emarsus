import { NextResponse } from 'next/server';
import { AppError, toErrorResponse } from '@/lib/validation/errors';
import { PublicListingService } from '@/server/services/public-listing.service';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await context.params;
    const { listing, related } = await PublicListingService.getPublishedBySlug(slug);
    if (!listing) {
      throw new AppError('NOT_FOUND', 404, 'Published listing not found.');
    }
    return NextResponse.json({ listing, related });
  } catch (err) {
    return toErrorResponse(err);
  }
}
