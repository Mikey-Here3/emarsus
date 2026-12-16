import type { Metadata } from 'next';
import { HeroSearchBar } from '@/components/marketplace/hero-search-bar';
import { SearchExperience } from '@/components/marketplace/search-experience';
import { Container } from '@/components/ui/card';
import { PublicListingService } from '@/server/services/public-listing.service';
import type { Currency, PropertyType } from '@prisma/client';

export const metadata: Metadata = {
  title: 'Search Results — Warsaw Student Accommodation',
  description: 'Filter and compare available verified student accommodation in Warsaw.',
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function first(val: string | string[] | undefined): string | undefined {
  return Array.isArray(val) ? val[0] : val;
}

export default async function AccommodationSearchPage({ searchParams }: PageProps) {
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
      <section className="border-b border-outline bg-info py-8">
        <Container>
          <h1 className="mb-5 text-center text-[26px] text-on-surface sm:text-[32px]">
            {params.district
              ? `Student places in ${params.district}, ${params.city}`
              : `Search student accommodation in ${params.city}, Poland`}
          </h1>
          <HeroSearchBar
            initialCity={params.city}
            initialDistrict={params.district}
            initialCheckIn={params.checkIn}
            initialCheckOut={params.checkOut}
            initialGuests={params.guests ?? 1}
            initialPropertyType={params.propertyType ?? ''}
            showLocationOptions
          />
        </Container>
      </section>

      <div className="py-10 sm:py-12">
        <Container>
          <SearchExperience basePath="/accommodation/search" params={params} result={result} />
        </Container>
      </div>
    </div>
  );
}
