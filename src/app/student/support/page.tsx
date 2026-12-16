'use client';

import { useState } from 'react';
import { CheckCircle2, LifeBuoy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SupportCase {
  id: string;
  subject: string;
  bookingRef: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

export default function StudentSupportPage() {
  const [cases, setCases] = useState<SupportCase[]>([
    {
      id: 'SUP-1042',
      subject: 'Question about check-in key handover after 19:00',
      bookingRef: 'EH-DEMO-01',
      status: 'OPEN',
      createdAt: 'Today, 10:20',
    },
  ]);
  const [subject, setSubject] = useState('');
  const [bookingRef, setBookingRef] = useState('EH-DEMO-01');
  const [details, setDetails] = useState('');
  const [createdBanner, setCreatedBanner] = useState(false);

  function submitCase(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim()) return;
    setCases((prev) => [
      {
        id: `SUP-${Math.floor(1100 + Math.random() * 800)}`,
        subject: subject.trim(),
        bookingRef: bookingRef.trim() || 'General',
        status: 'OPEN',
        createdAt: 'Just now',
      },
      ...prev,
    ]);
    setSubject('');
    setDetails('');
    setCreatedBanner(true);
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Student Support Center
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Open a case linked to your booking or arrival in Warsaw. Our local operations team tracks every ticket.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-6">
          <h2 className="font-heading text-[18px] font-semibold text-on-surface">
            Open a Support Case
          </h2>
          <form onSubmit={submitCase} className="mt-4 space-y-4">
            <label className="block space-y-1">
              <span className="text-[12px] font-medium text-secondary">Subject</span>
              <input
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setCreatedBanner(false);
                }}
                placeholder="e.g. Confirming move-in time or utilities"
                className="w-full rounded-xl border border-outline bg-canvas px-3.5 py-2.5 text-[13px]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[12px] font-medium text-secondary">Related Booking / Request ID</span>
              <input
                value={bookingRef}
                onChange={(e) => setBookingRef(e.target.value)}
                className="w-full rounded-xl border border-outline bg-canvas px-3.5 py-2.5 text-[13px]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[12px] font-medium text-secondary">Details</span>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe how our Warsaw team can help..."
                className="w-full rounded-xl border border-outline bg-canvas p-3 text-[13px]"
              />
            </label>
            <Button type="submit" className="rounded-full">
              <LifeBuoy className="h-4 w-4" />
              Submit Support Case
            </Button>
            {createdBanner ? (
              <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Case logged with Kwartier Warsaw Support.
              </p>
            ) : null}
          </form>
        </Card>

        <Card className="p-6 lg:col-span-6">
          <h2 className="font-heading text-[18px] font-semibold text-on-surface">
            Your Support Cases ({cases.length})
          </h2>
          <div className="mt-4 space-y-3">
            {cases.map((c) => (
              <div key={c.id} className="rounded-xl border border-outline bg-canvas p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-muted">
                    {c.id} · {c.bookingRef}
                  </span>
                  <Badge variant={c.status === 'OPEN' ? 'warning' : 'success'}>{c.status}</Badge>
                </div>
                <p className="mt-1.5 text-[14px] font-semibold text-on-surface">{c.subject}</p>
                <p className="mt-1 text-[11px] text-muted">Opened {c.createdAt}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
