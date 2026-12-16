'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, Plus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';
import {
  getDemoLandlordListings,
  subscribeDemoStore,
  type DemoLandlordListing,
} from '@/modules/portal/demo-portal-store';

export default function LandlordPropertiesPage() {
  const [customListings, setCustomListings] = useState<DemoLandlordListing[]>([]);
  const [inspecting, setInspecting] = useState<DemoLandlordListing | null>(null);

  useEffect(() => {
    const sync = () => setCustomListings(getDemoLandlordListings());
    sync();
    return subscribeDemoStore(sync);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">
            My Properties ({customListings.length + 3})
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Track newly submitted properties, Admin moderation decisions, and live published homes.
          </p>
        </div>
        <Link href="/landlord/properties/new">
          <Button className="rounded-full">
            <Plus className="h-4 w-4" />
            Publish New Property
          </Button>
        </Link>
      </div>

      {/* Newly Created / Submitted Properties */}
      {customListings.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-[13px] font-semibold uppercase tracking-wider text-muted">
            Your Recent Submissions &amp; Live Approvals
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {customListings.map((item) => (
              <div key={item.id} className="rounded-2xl border border-outline bg-neutral p-5">
                <div className="flex items-center justify-between gap-2">
                  {item.status === 'PUBLISHED' && <Badge variant="success">PUBLISHED</Badge>}
                  {item.status === 'SUBMITTED' && <Badge variant="warning">SUBMITTED — IN ADMIN QUEUE</Badge>}
                  {item.status === 'CHANGES_REQUESTED' && <Badge variant="info">CHANGES REQUESTED</Badge>}
                  {(item.status === 'REJECTED' || item.status === 'SUSPENDED') && (
                    <Badge variant="danger">{item.status}</Badge>
                  )}
                  <span className="font-mono text-[11px] text-muted">{item.id}</span>
                </div>
                <h3 className="mt-2 font-heading text-[18px] font-semibold text-on-surface">
                  {item.headline}
                </h3>
                <p className="mt-1 text-[13px] text-secondary">
                  {item.district}, Warsaw · {item.unitName} · {item.areaSqm} m² ·{' '}
                  {item.monthlyRentPln.toLocaleString('pl-PL')} PLN/mo
                </p>
                {item.moderationReason ? (
                  <p className="mt-2 rounded-xl bg-surface px-3 py-2 text-[12px] text-secondary">
                    <strong>Moderator note:</strong> {item.moderationReason}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setInspecting(item)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3.5 py-1.5 text-[12px] font-semibold text-on-surface hover:bg-surface cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Full Details
                  </button>
                  <Link
                    href="/landlord/requests"
                    className="inline-flex items-center rounded-full bg-canvas px-3.5 py-1.5 text-[12px] font-semibold text-secondary hover:text-on-surface"
                  >
                    View Student Requests
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Existing Published Portfolio */}
      <div className="space-y-3">
        <h2 className="text-[13px] font-semibold uppercase tracking-wider text-muted">
          Active Published Warsaw Portfolio
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {DEMO_SEED_LISTINGS.slice(0, 3).map((item) => (
            <div key={item.id} className="rounded-2xl border border-outline bg-neutral p-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="success">PUBLISHED</Badge>
                <span className="font-mono text-[11px] text-muted">{item.property.district}, Warsaw</span>
              </div>
              <h3 className="mt-2 font-heading text-[18px] font-semibold text-on-surface">
                {item.headline}
              </h3>
              <p className="mt-1 text-[13px] text-secondary">
                {item.property.propertyType.replaceAll('_', ' ')} · {item.units[0]?.sizeSqm ?? 18} m² ·{' '}
                {Math.round(item.startingPriceMinor / 100).toLocaleString('pl-PL')} {item.startingCurrency}/mo
              </p>
              <div className="mt-4 flex gap-3 text-[12px] font-semibold">
                <Link href={`/accommodation/${item.slug}`} className="text-primary hover:underline">
                  View Public Page
                </Link>
                <Link href="/landlord/requests" className="text-on-surface hover:underline">
                  Incoming Requests
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspect Modal */}
      {inspecting ? (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/50 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-outline bg-neutral p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] text-muted">{inspecting.id}</span>
                <h2 className="font-heading text-[22px] font-semibold text-on-surface">
                  {inspecting.headline}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setInspecting(null)}
                className="rounded-full p-1.5 text-secondary hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-[13px] text-secondary">{inspecting.summary}</p>
            <div className="grid gap-2.5 rounded-2xl bg-canvas p-4 text-[13px] sm:grid-cols-2">
              <p><span className="text-muted">Public District:</span> <strong>{inspecting.district}, Warsaw</strong></p>
              <p><span className="text-muted">Private Street:</span> <strong>{inspecting.privateStreetAddress}</strong></p>
              <p><span className="text-muted">Unit:</span> <strong>{inspecting.unitName} ({inspecting.areaSqm} m²)</strong></p>
              <p><span className="text-muted">Floor:</span> <strong>{inspecting.floorInfo}</strong></p>
              <p><span className="text-muted">Monthly Rent:</span> <strong>{inspecting.monthlyRentPln} PLN</strong></p>
              <p><span className="text-muted">Utilities &amp; Deposit:</span> <strong>{inspecting.utilitiesPln} / {inspecting.depositPln} PLN</strong></p>
              <p><span className="text-muted">Stay:</span> <strong>{inspecting.minMonths}–{inspecting.maxMonths} months</strong></p>
              <p><span className="text-muted">Check-in/out:</span> <strong>{inspecting.checkInTime}</strong></p>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-on-surface">Amenities &amp; Equipment</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {inspecting.amenities.map((a) => (
                  <span key={a} className="rounded-full border border-outline bg-canvas px-2.5 py-1 text-[11px]">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
