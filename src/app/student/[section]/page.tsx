import Link from 'next/link';
import { ListingCard } from '@/components/marketplace/listing-card';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';

const TITLES: Record<string, { title: string; desc: string }> = {
  discover: {
    title: 'Discover Warsaw Stays',
    desc: 'Browse all moderated listings in Warsaw. Click any home to inspect details, save to your shortlist, or submit a booking request.',
  },
  notifications: {
    title: 'Notifications',
    desc: 'Booking request decisions, 48-hour hold reminders, and support updates.',
  },
  profile: {
    title: 'Student Profile',
    desc: 'Manage your university, Erasmus+ exchange dates, nationality, and contact details.',
  },
  settings: {
    title: 'Account Settings',
    desc: 'Manage password security, display currency (PLN/EUR), and notification preferences.',
  },
  support: {
    title: 'Student Support Cases',
    desc: 'Open and track support cases linked to your bookings.',
  },
};

export default async function StudentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const meta = TITLES[section] ?? {
    title: 'Student Portal',
    desc: 'Manage your student accommodation workspace.',
  };

  if (section === 'discover') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-semibold text-on-surface">{meta.title}</h1>
            <p className="mt-1 text-[14px] text-secondary">{meta.desc}</p>
          </div>
          <Link href="/accommodation/search">
            <Button className="rounded-full">Open Full Search &amp; Filters</Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_SEED_LISTINGS.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[26px] font-semibold text-on-surface">{meta.title}</h1>
        <p className="mt-1 text-[14px] text-secondary">{meta.desc}</p>
      </div>
      <Card className="p-6 space-y-4">
        <p className="text-[14px] text-secondary">
          This Student Portal view is active in UI preview mode and ready to connect to live
          PostgreSQL persistence in the database integration phase.
        </p>
        <Link href="/accommodation">
          <Button variant="secondary" className="rounded-full">
            Browse Warsaw Listings
          </Button>
        </Link>
      </Card>
    </div>
  );
}
