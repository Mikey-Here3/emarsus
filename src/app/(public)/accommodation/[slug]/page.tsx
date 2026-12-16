import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ListingCard } from '@/components/marketplace/listing-card';
import { PropertyDetailClient } from '@/components/marketplace/property-detail-client';
import { Container } from '@/components/ui/card';
import { getCurrentSessionUser } from '@/lib/security/session';
import { PublicListingService } from '@/server/services/public-listing.service';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { listing } = await PublicListingService.getPublishedBySlug(slug);
  if (!listing) {
    return { title: 'Listing Not Found' };
  }
  return {
    title: `${listing.headline} — ${listing.property.district}, Warsaw`,
    description: listing.summary,
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [{ listing, related }, sessionUser] = await Promise.all([
    PublicListingService.getPublishedBySlug(slug),
    getCurrentSessionUser(),
  ]);

  if (!listing) {
    notFound();
  }

  const currentUser = sessionUser
    ? {
        id: sessionUser.id,
        fullName: sessionUser.fullName,
        email: sessionUser.email,
        role: sessionUser.role,
      }
    : null;

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[13px] text-secondary">
          <Link href="/" className="hover:text-on-surface">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/accommodation" className="hover:text-on-surface">
            Warsaw
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href={`/accommodation/search?district=${encodeURIComponent(listing.property.district)}`}
            className="hover:text-on-surface"
          >
            {listing.property.district}
          </Link>
        </nav>

        <PropertyDetailClient listing={listing} currentUser={currentUser} />

        {related.length > 0 ? (
          <section className="mt-16 border-t border-outline pt-12">
            <h2 className="text-[28px] text-on-surface">More verified places in Warsaw</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
