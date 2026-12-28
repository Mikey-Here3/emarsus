import type { Metadata } from 'next';
import { T } from '@/components/i18n/t';
import { SearchExperience } from '@/components/marketplace/search-experience';
import { InteractiveCanvasGrid } from '@/components/motion/interactive-canvas-grid';
import { Container } from '@/components/ui/card';
import { PublicListingService } from '@/server/services/public-listing.service';
import type { Currency, PropertyType } from '@prisma/client';

export const metadata: Metadata = {
  title: 'Explore Verified Homes in Poland',
  description:
    'Browse moderated student rooms, studios, apartments, and residences across Warsaw and Poland with transparent PLN and EUR pricing.',
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function first(val: string | string[] | undefined): string | undefined {
  return Array.isArray(val) ? val[0] : val;
}

export default async function AccommodationDiscoveryPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const params = {
    city: first(sp.city) ?? 'Warsaw',
    district: first(sp.district),
    q: first(sp.q),
    checkIn: first(sp.checkIn),
    checkOut: first(sp.checkOut),
    guests: first(sp.guests) ? Number(first(sp.guests)) : undefined,
    propertyType: first(sp.propertyType) as PropertyType | undefined,
    amenity: first(sp.amenity),
    verifiedOnly: first(sp.verifiedOnly) === 'true' ? true : undefined,
    minPrice: first(sp.minPrice) ? Number(first(sp.minPrice)) : undefined,
    maxPrice: first(sp.maxPrice) ? Number(first(sp.maxPrice)) : undefined,
    currency: first(sp.currency) as Currency | undefined,
    sort: (first(sp.sort) as 'recommended' | 'price_asc' | 'price_desc' | 'newest') ?? 'recommended',
    page: first(sp.page) ? Number(first(sp.page)) : 1,
    pageSize: 8,
  };

  const result = await PublicListingService.searchPublished(params);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-outline bg-neutral py-10 sm:py-14">
        <InteractiveCanvasGrid />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[50px]">
              <T k="exploreVerifiedHomesIn" />
              <span className="ml-2 font-editorial font-normal italic text-primary">{params.city}</span>
            </h1>
            <p className="mt-3 text-[15px] leading-[24px] text-secondary">
              <T k="accommodationPageSub" />
            </p>
          </div>
        </Container>
      </section>

      <div className="py-10 sm:py-12">
        <Container>
          <SearchExperience basePath="/accommodation" params={params} result={result} />
        </Container>
      </div>
    </div>
  );
}
