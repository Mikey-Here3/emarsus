import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const CHECKS = [
  { label: 'Verified Email & Polish Contact Phone', status: 'Approved', date: '2026-09-10' },
  { label: 'Warsaw Property Management Declaration', status: 'Approved', date: '2026-09-11' },
  { label: 'Non-Sensitive Host Profile & Response SLA', status: 'Approved', date: '2026-09-11' },
  { label: 'MVP Privacy Boundary (No Passport / PESEL Stored)', status: 'Compliant', date: 'Active' },
];

export default function LandlordVerificationPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">
            Provider Verification Status
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Your landlord verification record and Kwartier moderation audit history.
          </p>
        </div>
        <Badge variant="success">Verified Warsaw Host</Badge>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <p className="text-[14px] font-semibold text-emerald-950">
              Marek Zieliński — Verification Approved
            </p>
            <p className="mt-0.5 text-[13px] text-emerald-800">
              Your listings display the “Verified Landlord” badge once individually approved by Kwartier moderators.
            </p>
          </div>
        </div>

        <div className="divide-y divide-outline">
          {CHECKS.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-4 py-3.5 text-[13px]">
              <span className="inline-flex items-center gap-2 font-medium text-on-surface">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {item.label}
              </span>
              <span className="font-mono text-[11px] text-muted">{item.date}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
