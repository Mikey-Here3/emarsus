'use client';

import { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function LandlordPricingPage() {
  const [unit, setUnit] = useState('Room A — Mokotów Metro Racławicka');
  const [currency, setCurrency] = useState<'PLN' | 'EUR'>('PLN');
  const [monthlyRent, setMonthlyRent] = useState(2250);
  const [utilities, setUtilities] = useState(320);
  const [deposit, setDeposit] = useState(2250);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Pricing, Bills &amp; Deposit Rules
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Configure transparent monthly rent, utilities, and deposit per unit in PLN or EUR.
        </p>
      </div>

      <Card className="p-6 sm:p-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Select Unit</span>
            <select
              value={unit}
              onChange={(e) => {
                setUnit(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            >
              <option>Room A — Mokotów Metro Racławicka</option>
              <option>Studio Unit 01 — Pole Mokotowskie</option>
              <option>Studio 12B — Śródmieście Południowe</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Currency</span>
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value as 'PLN' | 'EUR');
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            >
              <option value="PLN">PLN</option>
              <option value="EUR">EUR</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Monthly Rent ({currency})</span>
            <input
              type="number"
              value={monthlyRent}
              onChange={(e) => {
                setMonthlyRent(Number(e.target.value) || 0);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Monthly Utilities ({currency})</span>
            <input
              type="number"
              value={utilities}
              onChange={(e) => {
                setUtilities(Number(e.target.value) || 0);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-[13px] font-medium text-on-surface">Security Deposit ({currency})</span>
            <input
              type="number"
              value={deposit}
              onChange={(e) => {
                setDeposit(Number(e.target.value) || 0);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
        </div>

        <div className="rounded-2xl bg-surface p-4 text-[13px] flex flex-wrap items-center justify-between gap-2">
          <span className="text-secondary">Student Monthly Total (Rent + Utilities)</span>
          <strong className="font-heading text-[20px] text-on-surface">
            {(monthlyRent + utilities).toLocaleString('pl-PL')} {currency} / mo
          </strong>
        </div>

        <p className="flex items-start gap-2 text-[12px] text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          Updating unit pricing applies only to future booking requests. Existing confirmed bookings preserve their immutable price snapshot.
        </p>

        <div className="flex items-center gap-3">
          <Button onClick={() => setSaved(true)} className="rounded-full">
            Update Unit Pricing
          </Button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Pricing updated for {unit}
            </span>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
