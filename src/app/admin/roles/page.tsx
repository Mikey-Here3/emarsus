import { ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ROLES_MATRIX = [
  {
    role: 'SUPER_ADMIN',
    scope: 'Full Operations & Governance',
    permissions: 'Manage users, staff roles, platform settings, moderation, verification, and audit logs.',
  },
  {
    role: 'MODERATOR',
    scope: 'Trust & Listing Quality',
    permissions: 'Review landlord verification, approve/reject/request changes/suspend listings with audit reasons.',
  },
  {
    role: 'SUPPORT',
    scope: 'Student & Host Assistance',
    permissions: 'Inspect permitted account and booking timelines, manage support cases, record resolutions.',
  },
  {
    role: 'FINANCE',
    scope: 'Gated in MVP',
    permissions: 'Read-only financial records when enabled; live payouts & commissions remain locked OFF in MVP.',
  },
  {
    role: 'LANDLORD',
    scope: 'Own Properties & Units Only',
    permissions: 'Create/edit own properties, units, pricing, availability, and accept/reject incoming booking requests. Cannot self-publish.',
  },
  {
    role: 'STUDENT',
    scope: 'Own Profile & Bookings Only',
    permissions: 'Discover published stays, save shortlist, submit booking requests, confirm own 48h holds, open support tickets.',
  },
];

export default function AdminRolesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Roles &amp; Permissions Matrix (Server-Side RBAC)
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Enforced server-side via <code>src/server/policies/auth-policy.ts</code> and portal layout guards.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ROLES_MATRIX.map((r) => (
          <div key={r.role} className="rounded-2xl border border-outline bg-neutral p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-on-surface">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {r.role}
              </span>
              <Badge variant={r.role === 'FINANCE' ? 'warning' : 'info'}>{r.scope}</Badge>
            </div>
            <p className="text-[13px] leading-relaxed text-secondary">{r.permissions}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
