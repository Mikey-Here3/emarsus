import type { MetadataRoute } from 'next';
import { PublicListingService } from '@/server/services/public-listing.service';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://erasmushousing.org';

  const staticRoutes = [
    '',
    '/accommodation',
    '/community',
    '/districts',
    '/student-housing',
    '/how-it-works',
    '/guarantee',
    '/landlords',
    '/resources',
    '/institutions',
    '/partners',
    '/careers',
    '/blog',
    '/about',
    '/help',
    '/faq',
    '/contact',
    '/sitemap-page',
    '/legal/terms',
    '/legal/privacy',
    '/legal/cookies',
    '/legal/cancellation',
    '/legal/landlord-terms',
    '/legal/verification',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const { items } = await PublicListingService.searchPublished({ page: 1, pageSize: 24 });
  const listingRoutes = items.map((item) => ({
    url: `${baseUrl}/accommodation/${item.slug}`,
    lastModified: item.publishedAt ? new Date(item.publishedAt) : new Date(),
  }));

  return [...staticRoutes, ...listingRoutes];
}
