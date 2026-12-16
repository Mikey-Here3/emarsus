'use client';

import { useEffect, useState } from 'react';
import { Check, Edit3, Eye, ShieldOff, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  getDemoLandlordListings,
  subscribeDemoStore,
  updateDemoLandlordListingStatus,
  type DemoLandlordListing,
  type DemoListingModStatus,
} from '@/modules/portal/demo-portal-store';

export default function AdminModerationPage() {
  const [items, setItems] = useState<DemoLandlordListing[]>([]);
  const [reason, setReason] = useState(
    'Verified photos, transparent utilities, and compliant house rules.',
  );
  const [inspecting, setInspecting] = useState<DemoLandlordListing | null>(null);

  useEffect(() => {
    const sync = () => setItems(getDemoLandlordListings());
    sync();
    return subscribeDemoStore(sync);
  }, []);

  function updateStatus(id: string, status: DemoListingModStatus) {
    setItems(updateDemoLandlordListingStatus(id, status, reason));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Listing Moderation Queue ({items.length})
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Every property submitted from the Landlord Portal arrives here. Approving a listing immediately publishes it to Student Discover so students can apply directly to that landlord.
        </p>
      </div>

      <div className="rounded-2xl border border-outline bg-neutral p-5">
        <label className="block space-y-1.5">
          <span className="text-[12px] font-semibold text-on-surface">
            Moderation Decision Reason (Logged to Audit Trail &amp; Sent to Landlord)
          </span>
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-xl border border-outline bg-canvas px-4 py-2 text-[13px]"
          />
        </label>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-outline bg-neutral p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] text-muted">{item.id}</span>
                  {item.status === 'SUBMITTED' && <Badge variant="warning">SUBMITTED</Badge>}
                  {item.status === 'PUBLISHED' && <Badge variant="success">PUBLISHED</Badge>}
                  {item.status === 'CHANGES_REQUESTED' && (
                    <Badge variant="info">CHANGES_REQUESTED</Badge>
                  )}
                  {item.status === 'REJECTED' && <Badge variant="danger">REJECTED</Badge>}
                  {item.status === 'SUSPENDED' && <Badge variant="danger">SUSPENDED</Badge>}
                </div>
                <h2 className="mt-2 font-heading text-[20px] font-semibold text-on-surface">
                  {item.headline}
                </h2>
                <p className="text-[13px] text-secondary">
                  Host: {item.landlordName} ({item.landlordEmail}) · {item.district}, Warsaw ·{' '}
                  {item.monthlyRentPln.toLocaleString('pl-PL')} PLN/mo
                </p>
                <p className="mt-1 text-[12px] text-muted">
                  Unit: {item.unitName} ({item.areaSqm} m²) · Private Street:{' '}
                  <span className="font-mono">{item.privateStreetAddress}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setInspecting(item)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3.5 py-2 text-[12px] font-semibold text-on-surface hover:bg-surface cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Inspect
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(item.id, 'PUBLISHED')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-[12px] font-semibold text-white cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve &amp; Publish
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(item.id, 'CHANGES_REQUESTED')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3.5 py-2 text-[12px] font-semibold text-on-surface cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Request Changes
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(item.id, 'REJECTED')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3.5 py-2 text-[12px] font-semibold text-error cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(item.id, 'SUSPENDED')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3.5 py-2 text-[12px] font-semibold text-secondary cursor-pointer"
                >
                  <ShieldOff className="h-3.5 w-3.5" />
                  Suspend
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Admin Full Inspection Modal */}
      {inspecting ? (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/50 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-outline bg-neutral p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge variant="info">Moderator Full Review</Badge>
                <h2 className="mt-2 font-heading text-[22px] font-semibold text-on-surface">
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
            <div className="grid gap-2 rounded-2xl bg-canvas p-4 text-[13px] sm:grid-cols-2">
              <p><span className="text-muted">Landlord:</span> <strong>{inspecting.landlordName}</strong></p>
              <p><span className="text-muted">Private Street:</span> <strong>{inspecting.privateStreetAddress}</strong></p>
              <p><span className="text-muted">Unit &amp; Area:</span> <strong>{inspecting.unitName} ({inspecting.areaSqm} m²)</strong></p>
              <p><span className="text-muted">Rent + Bills:</span> <strong>{inspecting.monthlyRentPln} + {inspecting.utilitiesPln} PLN</strong></p>
              <p><span className="text-muted">Deposit:</span> <strong>{inspecting.depositPln} PLN</strong></p>
              <p><span className="text-muted">Stay Range:</span> <strong>{inspecting.minMonths}–{inspecting.maxMonths} months</strong></p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {inspecting.amenities.map((a) => (
                <span key={a} className="rounded-full border border-outline bg-canvas px-2.5 py-1 text-[11px]">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
