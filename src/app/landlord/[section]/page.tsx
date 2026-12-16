import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';

const SECTIONS: Record<string, { title: string; subtitle: string }> = {
  onboarding: {
    title: 'Landlord Onboarding',
    subtitle: 'Complete your provider contact details, Warsaw district coverage, and host profile.',
  },
  verification: {
    title: 'Provider Verification',
    subtitle: 'Review your non-sensitive verification status and moderator notes.',
  },
  properties: {
    title: 'My Properties',
    subtitle: 'Each property can contain one or more separately bookable student units.',
  },
  units: {
    title: 'Bookable Units',
    subtitle: 'Availability and booking locks are enforced at the individual unit level.',
  },
  listings: {
    title: 'Listings & Moderation Status',
    subtitle: 'Track draft, submitted, in-review, published, and suspended listings.',
  },
  availability: {
    title: 'Unit Availability Blocks',
    subtitle: 'Block manual maintenance dates or view active 48-hour reservation holds.',
  },
  pricing: {
    title: 'Pricing & Utility Rules',
    subtitle: 'Configure PLN / EUR rent, utilities, deposits, and minimum stay rules.',
  },
  bookings: {
    title: 'Confirmed & Past Bookings',
    subtitle: 'All confirmed stays include an immutable booking price snapshot.',
  },
  calendar: {
    title: 'Unit Occupancy Calendar',
    subtitle: 'Half-open [check-in, check-out) interval overview across your Warsaw units.',
  },
  notifications: {
    title: 'Notifications',
    subtitle: 'Booking requests, hold expirations, and moderation updates.',
  },
  profile: {
    title: 'Landlord Public Profile',
    subtitle: 'Visible to students on approved listings (private address and phone remain hidden).',
  },
  settings: {
    title: 'Account Settings',
    subtitle: 'Email alerts, preferred response language, and session security.',
  },
  support: {
    title: 'Landlord Support',
    subtitle: 'Open a support case with Kwartier Warsaw operations.',
  },
};

export default async function LandlordSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const meta = SECTIONS[section];
  if (!meta) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">{meta.title}</h1>
          <p className="mt-1 text-[14px] text-secondary">{meta.subtitle}</p>
        </div>
        {(section === 'properties' || section === 'listings' || section === 'units') && (
          <Link
            href="/landlord/properties/new"
            className="rounded-full bg-obsidian px-4 py-2 text-[13px] font-semibold text-white"
          >
            + Publish Property
          </Link>
        )}
      </div>

      {section === 'properties' || section === 'listings' || section === 'units' ? (
        <div className="grid gap-4 md:grid-cols-2">
          {DEMO_SEED_LISTINGS.slice(0, 4).map((item) => (
            <div key={item.id} className="rounded-2xl border border-outline bg-neutral p-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="success">PUBLISHED</Badge>
                <span className="font-mono text-[11px] text-muted">{item.property.district}, Warsaw</span>
              </div>
              <h2 className="mt-2 font-heading text-[18px] font-semibold text-on-surface">
                {item.headline}
              </h2>
              <p className="mt-1 text-[13px] text-secondary">
                {item.property.propertyType.replaceAll('_', ' ')} · {item.units[0]?.sizeSqm ?? 18} m² · {Math.round(item.startingPriceMinor / 100).toLocaleString('pl-PL')} {item.startingCurrency}/mo
              </p>
              <div className="mt-4 flex gap-3 text-[12px] font-semibold">
                <Link href={`/accommodation/${item.slug}`} className="text-primary hover:underline">
                  View Public Page
                </Link>
                <Link href="/landlord/availability" className="text-on-surface hover:underline">
                  Manage Availability
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-outline bg-neutral p-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold text-on-surface">
              Warsaw Host Workspace — Preview Ready
            </p>
            <Badge variant="info">UI Preview Mode</Badge>
          </div>
          <p className="text-[13px] text-secondary">
            This section is routed, role-protected by server-side session checks, and ready to bind to PostgreSQL + Prisma once the database connection is enabled.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-outline bg-canvas p-4">
              <p className="text-[11px] uppercase tracking-wider text-muted">Host Status</p>
              <p className="mt-1 text-[15px] font-semibold text-on-surface">Verified Landlord</p>
            </div>
            <div className="rounded-xl border border-outline bg-canvas p-4">
              <p className="text-[11px] uppercase tracking-wider text-muted">Active Market</p>
              <p className="mt-1 text-[15px] font-semibold text-on-surface">Warsaw, Poland</p>
            </div>
            <div className="rounded-xl border border-outline bg-canvas p-4">
              <p className="text-[11px] uppercase tracking-wider text-muted">Hold Window</p>
              <p className="mt-1 text-[15px] font-semibold text-on-surface">48 Hours (Configurable)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
