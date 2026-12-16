'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatMoney } from '@/lib/utilities/currency';
import {
  getDemoRequests,
  subscribeDemoStore,
  updateDemoRequestStatus,
  type DemoBookingRequest,
} from '@/modules/portal/demo-portal-store';

export default function StudentRequestsPage() {
  const [requests, setRequests] = useState<DemoBookingRequest[]>([]);

  useEffect(() => {
    const sync = () => {
      setRequests(
        getDemoRequests().filter((r) => r.studentEmail === 'student@demo.kwartier.eu'),
      );
    };
    sync();
    return subscribeDemoStore(sync);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-semibold text-on-surface">
            Booking Requests ({requests.length})
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Requests you submit on the public marketplace appear here immediately and sync with the Landlord Portal.
          </p>
        </div>
        <Link href="/accommodation/search">
          <Button size="sm" className="rounded-full">
            Explore & Apply
          </Button>
        </Link>
      </div>

      {requests.length === 0 ? (
        <Card className="p-8 text-center space-y-3">
          <p className="text-[15px] font-semibold text-on-surface">No booking requests yet</p>
          <p className="text-[13px] text-secondary">
            Browse verified rooms and studios in Warsaw and submit a free booking request.
          </p>
          <Link href="/accommodation" className="inline-block">
            <Button className="rounded-full">Explore Warsaw</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <Card key={req.id} className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] text-muted">{req.id}</span>
                  {req.status === 'PENDING_HOST' && <Badge variant="info">Awaiting Landlord</Badge>}
                  {req.status === 'RESERVED_PENDING_PAYMENT' && (
                    <Badge variant="warning">48h Exclusive Hold — Ready to Confirm</Badge>
                  )}
                  {req.status === 'CONFIRMED' && <Badge variant="success">Confirmed</Badge>}
                  {req.status === 'REJECTED' && <Badge variant="danger">Rejected by Host</Badge>}
                  {req.status === 'CANCELLED' && <Badge variant="neutral">Cancelled</Badge>}
                </div>
                <h2 className="mt-2 text-[18px] font-semibold text-on-surface">
                  <Link href={`/accommodation/${req.slug}`} className="hover:underline">
                    {req.listingHeadline}
                  </Link>
                </h2>
                <p className="mt-1 text-[13px] text-secondary">
                  {req.unitName} · {req.district} · {req.checkIn} → {req.checkOut} · {req.guests}{' '}
                  {req.guests === 1 ? 'guest' : 'guests'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right tabular-nums">
                  <p className="text-[12px] text-muted">Estimated total</p>
                  <p className="text-[18px] font-semibold text-on-surface">
                    {formatMoney(req.estimatedTotalMinor, req.currency)}
                  </p>
                </div>
                {req.status === 'PENDING_HOST' ? (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => updateDemoRequestStatus(req.id, 'CANCELLED')}
                    className="rounded-full"
                  >
                    Cancel Request
                  </Button>
                ) : null}
                <Link href="/student/bookings/EH-DEMO-01">
                  <Button size="sm" className="rounded-full">
                    Open detail
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
