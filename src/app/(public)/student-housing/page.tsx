import type { Metadata } from 'next';
import Link from 'next/link';
import { ListingCard } from '@/components/marketplace/listing-card';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';
import { CATEGORY_OPTIONS } from '@/modules/locations/catalog';
import { PublicListingService } from '@/server/services/public-listing.service';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Student Housing & Accommodations in Poland',
  description: 'Explore furnished student rooms, studios, apartments, and residences across Warsaw and Poland.',
};

export default async function StudentHousingPage() {
  const { items } = await PublicListingService.getFeaturedPublished(4);

  return (
    <div className="py-14 sm:py-20">
      <Container className="space-y-12">
        <div className="max-w-3xl">
          <h1 className="text-[36px] leading-tight text-on-surface sm:text-[46px]">
            Student housing &amp; accommodations in Poland
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            Whether you are arriving for an Erasmus+ semester, a full degree, or an internship in
            Warsaw, compare furnished places with clear study desks, Wi-Fi, bills, and house rules.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {CATEGORY_OPTIONS.map((c) => (
              <Link
                key={c.value}
                href={`/accommodation/search?city=Warsaw&propertyType=${c.value}`}
                className="rounded-full border border-outline bg-neutral px-4 py-2 text-[13px] font-medium text-on-surface hover:border-on-surface"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>

        <Card className="flex flex-wrap items-center justify-between gap-4 p-7">
          <div>
            <h2 className="font-sans text-[20px] font-medium text-on-surface">
              Ready to request your Warsaw stay?
            </h2>
            <p className="mt-1 text-[14px] text-secondary">
              Create a free Student account to shortlist places and track booking requests.
            </p>
          </div>
          <Link href="/register?role=student">
            <Button size="lg" className="rounded-full">
              Create Student Account
            </Button>
          </Link>
        </Card>
      </Container>
    </div>
  );
}
