import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function StudentBookingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[26px] font-semibold text-on-surface">My Bookings</h1>
        <p className="mt-1 text-[14px] text-secondary">
          View your active holds, confirmed Warsaw stays, and booking history.
        </p>
      </div>

      <div className="space-y-4">
        {[
          {
            id: 'EH-DEMO-01',
            title: 'Bright Student Studio near Metro Pole Mokotowskie',
            dates: '01 Oct 2026 → 31 Jan 2027',
            status: '48h Hold — Action Needed',
            variant: 'warning' as const,
            total: '18,220 PLN',
          },
          {
            id: 'EH-DEMO-03',
            title: 'Modern En-Suite Room in Wola Student Residence',
            dates: '01 Mar 2026 → 30 Jun 2026',
            status: 'Confirmed',
            variant: 'success' as const,
            total: '3,240 EUR',
          },
        ].map((b) => (
          <Card key={b.id} className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-tech text-[12px] text-muted">{b.id}</span>
                <Badge variant={b.variant}>{b.status}</Badge>
              </div>
              <h2 className="mt-2 text-[18px] font-semibold text-on-surface">{b.title}</h2>
              <p className="mt-1 text-[13px] text-secondary">{b.dates}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="tabular-nums text-[18px] font-semibold text-on-surface">
                {b.total}
              </span>
              <Link href={`/student/bookings/${b.id}`}>
                <Button size="sm" variant="secondary" className="rounded-full">
                  View booking
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
