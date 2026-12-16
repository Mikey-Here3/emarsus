'use client';

import { useEffect, useState } from 'react';
import { Check, Clock, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/utilities/currency';
import {
  getDemoRequests,
  subscribeDemoStore,
  updateDemoRequestStatus,
  type DemoBookingRequest,
  type DemoRequestStatus,
} from '@/modules/portal/demo-portal-store';

export default function LandlordRequestsPage() {
  const [requests, setRequests] = useState<DemoBookingRequest[]>([]);

  useEffect(() => {
    const sync = () => setRequests(getDemoRequests());
    sync();
    return subscribeDemoStore(sync);
  }, []);

  function decide(id: string, nextStatus: DemoRequestStatus) {
    setRequests(updateDemoRequestStatus(id, nextStatus));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Student Booking Requests ({requests.length})
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Pending requests do not block your unit calendar. Accepting a request creates a configurable 48-hour temporary reservation hold and updates the Student Portal immediately.
        </p>
      </div>

      <div className="space-y-4">
        {requests.map((req) => (
          <div key={req.id} className="rounded-2xl border border-outline bg-neutral p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] text-muted">{req.id}</span>
                  {req.status === 'PENDING_HOST' && <Badge variant="warning">PENDING_HOST</Badge>}
                  {req.status === 'RESERVED_PENDING_PAYMENT' && (
                    <Badge variant="info">RESERVED_PENDING_PAYMENT (48h Hold Active)</Badge>
                  )}
                  {req.status === 'CONFIRMED' && <Badge variant="success">CONFIRMED</Badge>}
                  {req.status === 'REJECTED' && <Badge variant="danger">REJECTED</Badge>}
                  {req.status === 'CANCELLED' && <Badge variant="neutral">CANCELLED BY STUDENT</Badge>}
                </div>
                <h2 className="mt-2 font-heading text-[20px] font-semibold text-on-surface">
                  {req.studentName}
                </h2>
                <p className="text-[13px] text-secondary">{req.university}</p>
                <p className="mt-2 text-[14px] font-medium text-on-surface">
                  {req.listingHeadline} — {req.unitName}
                </p>
                <p className="mt-0.5 text-[13px] text-muted">
                  {req.checkIn} → {req.checkOut} · {req.guests}{' '}
                  {req.guests === 1 ? 'guest' : 'guests'} ·{' '}
                  {formatMoney(req.estimatedTotalMinor, req.currency)}
                </p>
                <p className="mt-3 rounded-xl bg-canvas p-3 text-[13px] text-secondary">
                  “{req.note}”
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {req.status === 'PENDING_HOST' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => decide(req.id, 'RESERVED_PENDING_PAYMENT')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-[13px] font-semibold text-white hover:bg-obsidian/90 cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                      Accept &amp; Start 48h Hold
                    </button>
                    <button
                      type="button"
                      onClick={() => decide(req.id, 'REJECTED')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-outline px-4 py-2 text-[13px] font-semibold text-error hover:bg-red-50 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                      Reject
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => decide(req.id, 'PENDING_HOST')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline px-4 py-2 text-[12px] font-medium text-secondary hover:text-on-surface cursor-pointer"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Reset Preview State
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
