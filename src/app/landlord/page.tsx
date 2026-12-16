import Link from 'next/link';
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  DoorOpen,
  FileCheck2,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';

export default function LandlordOverviewPage() {
  const myListings = DEMO_SEED_LISTINGS.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[32px] font-semibold tracking-tight text-on-surface">
            Landlord Overview
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Manage your Warsaw properties, separately bookable units, availability, and student requests.
          </p>
        </div>
        <Link
          href="/landlord/properties/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-obsidian px-5 text-[13px] font-semibold text-white transition-colors hover:bg-obsidian/90"
        >
          <Plus className="h-4 w-4" />
          Publish New Property
        </Link>
      </div>

      {/* Verification Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <p className="text-[14px] font-semibold text-emerald-950">
              Verified Warsaw Landlord — Account Active
            </p>
            <p className="mt-0.5 text-[13px] text-emerald-800">
              Your contact details, property ownership declaration, and host profile are verified. New listings still pass Kwartier moderation before going live.
            </p>
          </div>
        </div>
        <Link
          href="/landlord/verification"
          className="rounded-full border border-emerald-300 bg-white px-4 py-2 text-[12px] font-semibold text-emerald-900 hover:bg-emerald-50"
        >
          View verification
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Properties', value: '3', sub: 'Warsaw (Śródmieście, Mokotów, Wola)', icon: Building2 },
          { label: 'Bookable Units', value: '7', sub: '5 occupied · 2 available', icon: DoorOpen },
          { label: 'Published Listings', value: '3', sub: '1 draft pending submission', icon: FileCheck2 },
          { label: 'Pending Requests', value: '2', sub: 'Avg response time: 4h', icon: CalendarClock },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl border border-outline bg-neutral p-5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-secondary">{kpi.label}</span>
                <Icon className="h-4 w-4 text-muted" />
              </div>
              <p className="mt-3 font-heading text-[32px] font-semibold text-on-surface">{kpi.value}</p>
              <p className="mt-1 text-[12px] text-muted">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Two Column Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Pending Requests */}
        <section className="rounded-2xl border border-outline bg-neutral p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">
              Incoming Booking Requests
            </h2>
            <Link href="/landlord/requests" className="text-[13px] font-medium text-primary hover:underline">
              Review all (2)
            </Link>
          </div>
          <div className="mt-4 divide-y divide-outline">
            {[
              {
                id: 'REQ-4812',
                student: 'Anna Kowalska (University of Warsaw)',
                unit: 'Sunlit Private Room — Mokotów Metro Racławicka',
                dates: 'Oct 1, 2026 → Feb 28, 2027 (5 months)',
                total: '11,250 PLN',
                status: 'PENDING_HOST',
              },
              {
                id: 'REQ-4819',
                student: 'Lucas Meyer (Warsaw University of Technology)',
                unit: 'Quiet Corner Studio — Śródmieście Południowe',
                dates: 'Oct 1, 2026 → Jun 30, 2027 (9 months)',
                total: '31,950 PLN',
                status: 'PENDING_HOST',
              },
            ].map((req) => (
              <div key={req.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-muted">{req.id}</span>
                    <Badge variant="warning">Awaiting your decision</Badge>
                  </div>
                  <p className="mt-1 text-[14px] font-semibold text-on-surface">{req.student}</p>
                  <p className="text-[13px] text-secondary">{req.unit}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{req.dates}</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-[16px] font-semibold text-on-surface">{req.total}</p>
                  <Link
                    href="/landlord/requests"
                    className="mt-2 inline-flex rounded-full bg-obsidian px-4 py-1.5 text-[12px] font-medium text-white hover:bg-obsidian/90"
                  >
                    Accept / Reject
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Active Listings */}
        <section className="rounded-2xl border border-outline bg-neutral p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">
              Your Published Listings
            </h2>
            <Link href="/landlord/listings" className="text-[13px] font-medium text-primary hover:underline">
              Manage
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {myListings.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-outline bg-canvas/60 p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-on-surface">{item.headline}</p>
                  <p className="text-[12px] text-muted">
                    {item.property.district} · {Math.round(item.startingPriceMinor / 100).toLocaleString('pl-PL')} {item.startingCurrency}/mo
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Published
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
