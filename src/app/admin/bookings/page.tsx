'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/utilities/currency';
import {
  getDemoRequests,
  subscribeDemoStore,
  type DemoBookingRequest,
} from '@/modules/portal/demo-portal-store';

export default function AdminBookingsPage() {
  const [requests, setRequests] = useState<DemoBookingRequest[]>([]);

  useEffect(() => {
    const sync = () => setRequests(getDemoRequests());
    sync();
    return subscribeDemoStore(sync);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Booking Operations ({requests.length})
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Live marketplace monitor across student booking requests, active 48-hour exclusive holds, and confirmations.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-outline bg-neutral">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-outline bg-canvas text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3.5">Ref</th>
              <th className="px-5 py-3.5">Student</th>
              <th className="px-5 py-3.5">Listing &amp; Host</th>
              <th className="px-5 py-3.5">Dates</th>
              <th className="px-5 py-3.5">Total</th>
              <th className="px-5 py-3.5">State</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {requests.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3.5 font-mono text-[12px] text-muted">{r.id}</td>
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-on-surface">{r.studentName}</p>
                  <p className="text-[11px] text-muted">{r.studentEmail}</p>
                </td>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-on-surface">{r.listingHeadline}</p>
                  <p className="text-[11px] text-muted">Host: {r.landlordName} · {r.district}</p>
                </td>
                <td className="px-5 py-3.5 font-mono text-[11px] text-secondary whitespace-nowrap">
                  {r.checkIn} → {r.checkOut}
                </td>
                <td className="px-5 py-3.5 font-mono font-semibold text-on-surface whitespace-nowrap">
                  {formatMoney(r.estimatedTotalMinor, r.currency)}
                </td>
                <td className="px-5 py-3.5">
                  {r.status === 'PENDING_HOST' && <Badge variant="info">PENDING_HOST</Badge>}
                  {r.status === 'RESERVED_PENDING_PAYMENT' && <Badge variant="warning">48H HOLD</Badge>}
                  {r.status === 'CONFIRMED' && <Badge variant="success">CONFIRMED</Badge>}
                  {r.status === 'REJECTED' && <Badge variant="danger">REJECTED</Badge>}
                  {r.status === 'CANCELLED' && <Badge variant="neutral">CANCELLED</Badge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
