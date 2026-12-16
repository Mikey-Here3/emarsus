'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const AUDIT_ENTRIES = [
  {
    id: 'AUD-9012',
    timestamp: '2026-09-14 11:14:08 UTC',
    actor: 'admin@demo.kwartier.eu',
    role: 'SUPER_ADMIN',
    action: 'LISTING_APPROVED',
    target: 'Mokotów Metro Racławicka (LST-102)',
    reason: 'Verified photos, utilities itemized, private street address isolated.',
  },
  {
    id: 'AUD-9011',
    timestamp: '2026-09-14 09:42:19 UTC',
    actor: 'admin@demo.kwartier.eu',
    role: 'SUPER_ADMIN',
    action: 'LANDLORD_VERIFIED',
    target: 'Marek Zieliński (LND-044)',
    reason: 'Email, phone, and Warsaw property management declaration verified.',
  },
  {
    id: 'AUD-9010',
    timestamp: '2026-09-14 09:00:02 UTC',
    actor: 'system/expiry-worker',
    role: 'SYSTEM',
    action: 'HOLD_EXPIRY_SCAN',
    target: '0 expired holds released',
    reason: 'Scheduled concurrency sweep completed cleanly.',
  },
  {
    id: 'AUD-9009',
    timestamp: '2026-09-13 18:22:45 UTC',
    actor: 'landlord@demo.kwartier.eu',
    role: 'LANDLORD',
    action: 'HOLD_CREATED',
    target: 'Booking EH-DEMO-01 (48h hold)',
    reason: 'Landlord accepted student booking request.',
  },
  {
    id: 'AUD-9008',
    timestamp: '2026-09-13 16:05:11 UTC',
    actor: 'admin@demo.kwartier.eu',
    role: 'SUPER_ADMIN',
    action: 'SETTINGS_UPDATED',
    target: 'booking_hold_duration_hours = 48',
    reason: 'Confirmed MVP hold window configuration.',
  },
];

export default function AdminAuditLogsPage() {
  const [query, setQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIT_ENTRIES.filter((row) => {
      if (actionFilter !== 'ALL' && row.action !== actionFilter) return false;
      if (q && !`${row.actor} ${row.action} ${row.target} ${row.reason}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [query, actionFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Immutable Audit Logs
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Append-only operational trail recording actor, role, timestamp, target resource, and reason for every sensitive action.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search actor, resource, or reason..."
            className="h-10 w-full rounded-xl border border-outline bg-neutral pl-10 pr-3 text-[13px]"
          />
        </div>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="h-10 rounded-xl border border-outline bg-neutral px-3.5 text-[13px]"
        >
          <option value="ALL">All Actions</option>
          <option value="LISTING_APPROVED">LISTING_APPROVED</option>
          <option value="LANDLORD_VERIFIED">LANDLORD_VERIFIED</option>
          <option value="HOLD_CREATED">HOLD_CREATED</option>
          <option value="HOLD_EXPIRY_SCAN">HOLD_EXPIRY_SCAN</option>
          <option value="SETTINGS_UPDATED">SETTINGS_UPDATED</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-outline bg-neutral">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-outline bg-canvas text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3.5">Timestamp</th>
              <th className="px-5 py-3.5">Action</th>
              <th className="px-5 py-3.5">Actor</th>
              <th className="px-5 py-3.5">Target</th>
              <th className="px-5 py-3.5">Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3.5 font-mono text-[11px] text-muted whitespace-nowrap">
                  {r.timestamp}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant="info">{r.action}</Badge>
                </td>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-on-surface">{r.actor}</p>
                  <p className="text-[11px] text-muted">{r.role}</p>
                </td>
                <td className="px-5 py-3.5 font-medium text-on-surface">{r.target}</td>
                <td className="px-5 py-3.5 text-secondary">{r.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
