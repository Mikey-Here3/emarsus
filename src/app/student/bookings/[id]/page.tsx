'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function StudentBookingDetailPage() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-tech text-[12px] text-muted">EH-DEMO-01</span>
            <Badge variant={confirmed ? 'success' : 'warning'}>
              {confirmed ? 'CONFIRMED' : 'RESERVED_PENDING_PAYMENT'}
            </Badge>
          </div>
          <h1 className="mt-2 text-[26px] font-semibold text-on-surface">
            Bright Student Studio near Metro Pole Mokotowskie
          </h1>
        </div>
        <Link href="/student/bookings" className="text-[13px] font-medium text-secondary underline">
          Back to bookings
        </Link>
      </div>

      {confirmed ? (
        <Alert variant="success" title="Sandbox Payment Confirmed — Booking Locked">
          Your booking is now CONFIRMED. Exact Warsaw street address (ul. Rakowiecka 41/12, 02-521
          Warszawa) and host check-in instructions are now unlocked.
        </Alert>
      ) : (
        <Card className="border-primary/40 bg-info/45 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-[15px] font-semibold text-on-surface">
                  Sandbox Payment Demonstration (MVP Demo Only — No Real Charge)
                </p>
                <p className="mt-1 text-[13px] text-secondary">
                  Confirming within your 48h hold transitions this booking from temporary hold to
                  CONFIRMED.
                </p>
              </div>
            </div>
            <Button onClick={() => setConfirmed(true)} className="light-sweep rounded-full">
              Confirm Sandbox Payment
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-[17px] font-semibold text-on-surface">Immutable Price Snapshot</h2>
          <dl className="mt-4 space-y-2.5 text-[14px] tabular-nums">
            <div className="flex justify-between text-secondary">
              <dt>Base rent (122 nights, pro-rata)</dt>
              <dd className="font-medium text-on-surface">13,013 PLN</dd>
            </div>
            <div className="flex justify-between text-secondary">
              <dt>Estimated utilities</dt>
              <dd className="font-medium text-on-surface">1,830 PLN</dd>
            </div>
            <div className="flex justify-between text-secondary">
              <dt>Mandatory charges</dt>
              <dd className="font-medium text-on-surface">150 PLN</dd>
            </div>
            <div className="flex justify-between text-secondary">
              <dt>Refundable deposit</dt>
              <dd className="font-medium text-on-surface">3,200 PLN</dd>
            </div>
            <div className="flex justify-between border-t border-outline pt-3 text-[16px] font-semibold text-on-surface">
              <dt>Estimated Total</dt>
              <dd>18,193 PLN</dd>
            </div>
          </dl>
        </Card>

        <Card className="p-6">
          <h2 className="text-[17px] font-semibold text-on-surface">Booking Timeline</h2>
          <ul className="mt-4 space-y-3 text-[13px] text-secondary">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span>Student submitted booking request (no inventory block)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span>Landlord accepted request → 48h exclusive unit hold created</span>
            </li>
            {confirmed ? (
              <li className="flex items-center gap-2.5 font-medium text-on-surface">
                <ShieldCheck className="h-4 w-4 text-success" />
                <span>Sandbox payment confirmed → Booking CONFIRMED</span>
              </li>
            ) : null}
          </ul>
        </Card>
      </div>
    </div>
  );
}
