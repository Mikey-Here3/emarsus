'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type VerifState = 'PENDING_REVIEW' | 'VERIFIED' | 'CHANGES_REQUESTED';

export default function AdminLandlordsPage() {
  const [status, setStatus] = useState<VerifState>('PENDING_REVIEW');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Landlord Verification Queue
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          MVP verification reviews contact validity, Warsaw property authority, and non-sensitive business details. Passport scans and PESEL are strictly excluded.
        </p>
      </div>

      <div className="rounded-2xl border border-outline bg-neutral p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] text-muted">LND-091</span>
              {status === 'PENDING_REVIEW' && <Badge variant="warning">PENDING_REVIEW</Badge>}
              {status === 'VERIFIED' && <Badge variant="success">VERIFIED</Badge>}
              {status === 'CHANGES_REQUESTED' && <Badge variant="info">CHANGES_REQUESTED</Badge>}
            </div>
            <h2 className="mt-2 font-heading text-[20px] font-semibold text-on-surface">
              Tomasz Nowak — Żoliborz Student Apartments
            </h2>
            <p className="text-[13px] text-secondary">
              Contact verified via email & phone · 2 Warsaw properties declared · No sensitive ID scans stored.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStatus('VERIFIED')}
              className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-[12px] font-semibold text-white cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Approve Landlord
            </button>
            <button
              type="button"
              onClick={() => setStatus('CHANGES_REQUESTED')}
              className="inline-flex items-center gap-1.5 rounded-full border border-outline px-4 py-2 text-[12px] font-semibold text-on-surface cursor-pointer"
            >
              <XCircle className="h-3.5 w-3.5" />
              Request Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
