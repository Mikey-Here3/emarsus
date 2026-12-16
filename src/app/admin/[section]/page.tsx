import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';

const ADMIN_SECTIONS: Record<string, { title: string; subtitle: string; badge?: string }> = {
  users: {
    title: 'User Management',
    subtitle: 'Inspect registered students, landlords, and internal staff accounts.',
  },
  properties: {
    title: 'All Properties',
    subtitle: 'Cross-marketplace property directory across Warsaw districts.',
  },
  listings: {
    title: 'All Listings',
    subtitle: 'Full lifecycle view across DRAFT, SUBMITTED, PUBLISHED, REJECTED, and SUSPENDED.',
  },
  bookings: {
    title: 'Booking Operations',
    subtitle: 'Monitor requests, active 48h holds, confirmed bookings, and expirations.',
  },
  support: {
    title: 'Support Cases',
    subtitle: 'Track student and landlord operational tickets and resolutions.',
  },
  reports: {
    title: 'Reports & Finance',
    subtitle: 'Operational analytics. Commercial finance and payout ledgers remain gated in MVP.',
    badge: 'Finance Gated',
  },
  'audit-logs': {
    title: 'Immutable Audit Logs',
    subtitle: 'Append-only record of sensitive moderation, verification, and administrative actions.',
  },
  roles: {
    title: 'Roles & Permissions Matrix',
    subtitle: 'Server-side RBAC boundaries for SUPER_ADMIN, MODERATOR, SUPPORT, and FINANCE.',
  },
};

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const meta = ADMIN_SECTIONS[section];
  if (!meta) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">{meta.title}</h1>
          <p className="mt-1 text-[14px] text-secondary">{meta.subtitle}</p>
        </div>
        {meta.badge ? <Badge variant="warning">{meta.badge}</Badge> : null}
      </div>

      {section === 'listings' || section === 'properties' ? (
        <div className="overflow-x-auto rounded-2xl border border-outline bg-neutral">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-outline bg-canvas text-[11px] uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3.5">Listing</th>
                <th className="px-5 py-3.5">District</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Rent (PLN)</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {DEMO_SEED_LISTINGS.map((item) => (
                <tr key={item.id}>
                  <td className="px-5 py-3.5 font-medium text-on-surface">{item.headline}</td>
                  <td className="px-5 py-3.5 text-secondary">{item.property.district}</td>
                  <td className="px-5 py-3.5 text-secondary">{item.property.propertyType.replaceAll('_', ' ')}</td>
                  <td className="px-5 py-3.5 font-mono">
                    {Math.round(item.startingPriceMinor / 100).toLocaleString('pl-PL')} {item.startingCurrency}
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant="success">PUBLISHED</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-2xl border border-outline bg-neutral p-6 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold text-on-surface">
              Server-Side Role Guard Active (SUPER_ADMIN)
            </p>
            <Badge variant="info">UI Preview Mode</Badge>
          </div>
          <p className="text-[13px] text-secondary">
            This operations view is protected by server-side RBAC in <code>src/app/admin/layout.tsx</code> and ready to bind directly to PostgreSQL tables once <code>DATABASE_URL</code> is configured.
          </p>
        </div>
      )}
    </div>
  );
}
