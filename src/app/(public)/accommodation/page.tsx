import type { Metadata } from 'next';
import { T } from '@/components/i18n/t';
import { SearchExperience } from '@/components/marketplace/search-experience';
import { Container } from '@/components/ui/card';
import { PublicListingService } from '@/server/services/public-listing.service';
import type { Currency, PropertyType } from '@prisma/client';

export const metadata: Metadata = {
  title: 'Explore Verified Homes in Poland',
  description:
    'Browse moderated student rooms, studios, apartments, and residences across Warsaw and Poland with transparent EUR and PLN pricing.',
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
    <div className="bg-[#FAF8F3]">
      <section className="border-b border-[#D4E2F4] bg-[#EBF2FB] py-10 sm:py-14">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
              ErasmusHousing · Poland
            </span>
            <h1 className="mt-3 font-heading text-[34px] font-bold leading-[1.08] text-[#172B4D] text-balance sm:text-[46px]">
              <T k="exploreVerifiedHomesIn" />
              <span className="ml-2 text-[#0A3A82]">{params.city}</span>
            </h1>
            <p className="mt-3 text-[15px] leading-[24px] text-[#3B4C66]">
              <T k="accommodationPageSub" />
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-12">
        <SearchExperience basePath="/accommodation" params={params} result={result} />
      </Container>
    </div>
  );
}
