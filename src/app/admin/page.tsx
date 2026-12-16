import Link from 'next/link';
import {
  AlertTriangle,
  Building2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  LifeBuoy,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboardPage() {
  const kpis = [
    { label: 'Total Users', value: '148', sub: '112 students · 32 landlords · 4 staff', icon: Users },
    { label: 'Verified Landlords', value: '29', sub: '1 pending verification review', icon: ShieldCheck },
    { label: 'Properties & Units', value: '34 / 78', sub: 'Warsaw MVP inventory', icon: Building2 },
    { label: 'Published Listings', value: '6', sub: '2 awaiting moderation approval', icon: FileCheck2 },
    { label: 'Pending Moderation', value: '2', sub: 'SLA target: < 24 hours', icon: ClipboardCheck },
    { label: 'Active 48h Holds', value: '1', sub: 'Auto-expiry worker armed', icon: Clock },
    { label: 'Open Support Cases', value: '1', sub: '0 escalated disputes', icon: LifeBuoy },
    { label: 'Live Payments', value: 'OFF', sub: 'Sandbox Demo only (MVP gate)', icon: AlertTriangle },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[32px] font-semibold tracking-tight text-on-surface">
            Operations Dashboard
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Warsaw marketplace health, listing moderation queue, landlord verification, and audit controls.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/moderation"
            className="rounded-full bg-obsidian px-4 py-2 text-[13px] font-semibold text-white"
          >
            Open Moderation Queue (2)
          </Link>
          <Link
            href="/admin/settings"
            className="rounded-full border border-outline bg-neutral px-4 py-2 text-[13px] font-semibold text-on-surface"
          >
            Platform Settings
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl border border-outline bg-neutral p-5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-secondary">{kpi.label}</span>
                <Icon className="h-4 w-4 text-muted" />
              </div>
              <p className="mt-3 font-heading text-[30px] font-semibold text-on-surface">{kpi.value}</p>
              <p className="mt-1 text-[12px] text-muted">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Operational Alerts & Recent Audit */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-outline bg-neutral p-6 lg:col-span-6">
          <h2 className="font-heading text-[20px] font-semibold text-on-surface">
            Operational Queues Requiring Action
          </h2>
          <div className="mt-4 space-y-3">
            <Link
              href="/admin/moderation"
              className="flex items-center justify-between rounded-xl border border-outline bg-canvas p-4 hover:border-obsidian/40"
            >
              <div>
                <p className="text-[14px] font-semibold text-on-surface">Listing Moderation Queue</p>
                <p className="text-[12px] text-secondary">2 Warsaw submissions awaiting review</p>
              </div>
              <Badge variant="warning">2 pending</Badge>
            </Link>
            <Link
              href="/admin/landlords"
              className="flex items-center justify-between rounded-xl border border-outline bg-canvas p-4 hover:border-obsidian/40"
            >
              <div>
                <p className="text-[14px] font-semibold text-on-surface">Landlord Verification</p>
                <p className="text-[12px] text-secondary">1 new Warsaw host awaiting verification</p>
              </div>
              <Badge variant="info">1 pending</Badge>
            </Link>
            <Link
              href="/admin/reports"
              className="flex items-center justify-between rounded-xl border border-outline bg-canvas p-4 hover:border-obsidian/40"
            >
              <div>
                <p className="text-[14px] font-semibold text-on-surface">Finance & Payouts Module</p>
                <p className="text-[12px] text-secondary">Gated until commercial & legal approval</p>
              </div>
              <Badge variant="neutral">Gated</Badge>
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-outline bg-neutral p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">
              Recent Audit Log
            </h2>
            <Link href="/admin/audit-logs" className="text-[13px] font-medium text-primary hover:underline">
              Full log
            </Link>
          </div>
          <div className="mt-4 space-y-3 text-[13px]">
            {[
              { actor: 'admin@demo.kwartier.eu', action: 'LISTING_APPROVED', target: 'Mokotów Metro Racławicka', time: 'Today, 11:14' },
              { actor: 'admin@demo.kwartier.eu', action: 'LANDLORD_VERIFIED', target: 'Marek Zieliński', time: 'Today, 09:42' },
              { actor: 'system/cron', action: 'HOLD_EXPIRY_SCAN', target: '0 expired holds released', time: 'Today, 09:00' },
            ].map((row, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-xl border border-outline bg-canvas px-4 py-3">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-obsidian">{row.action}</span>
                  <p className="text-[12px] text-secondary">
                    {row.target} · by {row.actor}
                  </p>
                </div>
                <span className="text-[11px] text-muted">{row.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
